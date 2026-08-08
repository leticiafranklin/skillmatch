import { VagaFrontEnd } from "./motor.js";

const CHAVE_LOCAL_STORAGE = "skillmatch_perfil_candidato";

export async function carregarVagas(notificarEstado) {
  try {
    notificarEstado("carregando", "Carregando catálogo de vagas...");

    const resposta = await fetch("./assets/dados/vagas.json");

    if (!resposta.ok) {
      throw new Error(`Erro de rede ao carregar vagas: HTTP status ${resposta.status}`);
    }

    const dados = await resposta.json();

    if (!dados || dados.length === 0) {
      notificarEstado("vazio", "Nenhuma vaga encontrada no sistema.");
      return [];
    }

    const vagasInstanciadas = dados.map(
      v => new VagaFrontEnd(v.id, v.empresa, v.cargo, v.requisitos, v.salario, v.modalidade, v.senioridade)
    );

    notificarEstado("sucesso", "Vagas carregadas com sucesso!");
    return vagasInstanciadas;

  } catch (erro) {
    notificarEstado("erro", `Falha ao carregar as vagas: ${erro.message}`);
    return [];
  }
}

export function salvarPerfilLocalStorage(perfil) {
  localStorage.setItem(CHAVE_LOCAL_STORAGE, JSON.stringify(perfil));
}

export function obterPerfilLocalStorage() {
  const dados = localStorage.getItem(CHAVE_LOCAL_STORAGE);
  if (!dados) return null;

  try {
    return JSON.parse(dados);
  } catch (e) {
    console.error("Erro ao converter JSON do localStorage", e);
    return null;
  }
}