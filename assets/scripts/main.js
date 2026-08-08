import { carregarVagas, obterPerfilLocalStorage, salvarPerfilLocalStorage } from "./dados.js";
import { analisarCompatibilidades, criarContadorAnalises } from "./motor.js";
import { renderizarCards, renderizarRecomendacao, exibirStatus } from "./ui.js";

const incrementarAnalise = criarContadorAnalises();
let catalogoVagas = [];

const formPerfil = document.getElementById("form-perfil");
const statusContainer = document.getElementById("status-mensagem");
const secaoResultados = document.getElementById("secao-resultados");
const containerVagas = document.getElementById("container-vagas");
const containerRecomendacao = document.getElementById("container-recomendacao");
const contadorElemento = document.getElementById("contador-sessoes");

document.addEventListener("DOMContentLoaded", async () => {
  catalogoVagas = await carregarVagas((estado, msg) => {
    exibirStatus(msg, statusContainer);
  });

  const perfilSalvo = obterPerfilLocalStorage();
  if (perfilSalvo) {
    document.getElementById("nome").value = perfilSalvo.nome;
    document.getElementById("area").value = perfilSalvo.area;
    document.getElementById("experiencia").value = perfilSalvo.experienciaMeses;
    document.getElementById("habilidades").value = perfilSalvo.habilidades.join(", ");
  }
});

formPerfil.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const area = document.getElementById("area").value.trim();
  const experienciaMeses = parseInt(document.getElementById("experiencia").value, 10);
  const habilidadesTexto = document.getElementById("habilidades").value.trim();

  if (!nome || !area || isNaN(experienciaMeses) || !habilidadesTexto) {
    exibirStatus("Por favor, preencha todos os campos do formulário.", statusContainer);
    return;
  }

  const habilidades = habilidadesTexto.split(",").map(h => h.trim()).filter(h => h.length > 0);
  const candidato = { nome, area, experienciaMeses, habilidades };

  salvarPerfilLocalStorage(candidato);

  const { resultados, melhorResultado } = analisarCompatibilidades(candidato, catalogoVagas);

  const totalAnalises = incrementarAnalise();
  contadorElemento.textContent = `Análises realizadas nesta sessão: ${totalAnalises}`;

  secaoResultados.classList.remove("oculto");
  renderizarCards(resultados, containerVagas);
  renderizarRecomendacao(melhorResultado, containerRecomendacao);
});