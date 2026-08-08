export function criarContadorAnalises() {
  let contador = 0;
  return function incrementaEObtem() {
    contador++;
    return contador;
  };
}

export class Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade) {
    this.id = id;
    this.empresa = empresa;
    this.cargo = cargo;
    this.requisitos = requisitos;
    this.salario = salario;
    this.modalidade = modalidade;
  }

  calcularCompatibilidade(habilidadesCandidato) {
    const requisitosAtendidos = this.requisitos.filter(req =>
      habilidadesCandidato.some(hab => hab.toLowerCase() === req.toLowerCase())
    );

    const percentual = Math.round((requisitosAtendidos.length / this.requisitos.length) * 100);

    const habilidadesFaltantes = this.requisitos.filter(
      req => !habilidadesCandidato.some(hab => hab.toLowerCase() === req.toLowerCase())
    );

    return {
      percentual,
      encontradas: requisitosAtendidos,
      faltantes: habilidadesFaltantes
    };
  }
}

export class VagaFrontEnd extends Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade, senioridade) {
    super(id, empresa, cargo, requisitos, salario, modalidade);
    this.senioridade = senioridade;
  }

  obterRotuloFormatado() {
    return `${this.cargo} (${this.senioridade}) - ${this.empresa}`;
  }
}

export function classificarCompatibilidade(percentual) {
  if (percentual >= 80) return "Alta";
  if (percentual >= 50) return "Média";
  return "Baixa";
}

export function analisarCompatibilidades(candidato, listaVagas, callbackStatus) {
  if (typeof callbackStatus === "function") {
    callbackStatus("Analisando vagas com o motor SkillMatch...");
  }

  const resultados = listaVagas.map(vaga => {
    const analise = vaga.calcularCompatibilidade(candidato.habilidades);
    const classificacao = classificarCompatibilidade(analise.percentual);

    return {
      vaga,
      percentual: analise.percentual,
      classificacao,
      encontradas: analise.encontradas,
      faltantes: analise.faltantes
    };
  });

  const melhorResultado = resultados.reduce((melhor, atual) => {
    if (!melhor || atual.percentual > melhor.percentual) return atual;
    if (atual.percentual === melhor.percentual) {
      return candidato.experienciaMeses > 12 ? atual : melhor;
    }
    return melhor;
  }, null);

  return { resultados, melhorResultado };
}