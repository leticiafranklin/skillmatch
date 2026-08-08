export function renderizarCards(listaResultados, container) {
  container.innerHTML = "";

  listaResultados.forEach(item => {
    const card = document.createElement("article");
    card.classList.add("card-vaga");

    const classeCss = item.classificacao === "Alta" ? "class-alta" 
      : item.classificacao === "Média" ? "class-media" : "class-baixa";

    card.innerHTML = `
      <h3>${item.vaga.obterRotuloFormatado()}</h3>
      <p><strong>Modalidade:</strong> ${item.vaga.modalidade}</p>
      <p><strong>Salário:</strong> R$ ${item.vaga.salario.toFixed(2)}</p>
      <p><strong>Compatibilidade:</strong> ${item.percentual}%</p>
      <p><span class="tag-classificacao ${classeCss}">Classificação: ${item.classificacao}</span></p>
      <div>
        <p><strong>Habilidades Atendidas:</strong> ${item.encontradas.join(", ") || "Nenhuma"}</p>
        <p><strong>Habilidades Faltantes:</strong> ${item.faltantes.join(", ") || "Nenhuma"}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

export function renderizarRecomendacao(melhorResultado, container) {
  if (!melhorResultado) {
    container.innerHTML = "<p>Nenhuma recomendação disponível.</p>";
    return;
  }

  const { vaga, percentual, faltantes } = melhorResultado;
  const sugestaoEstudo = faltantes.length > 0
    ? `Foque seus estudos nas habilidades: <strong>${faltantes.join(", ")}</strong>.`
    : "Você atende a todos os requisitos desta vaga!";

  container.innerHTML = `
    <h3>Vaga Mais Compatível: ${vaga.cargo} na ${vaga.empresa}</h3>
    <p>Sua compatibilidade é de <strong>${percentual}%</strong>.</p>
    <p>💡 <strong>Recomendação de Estudo:</strong> ${sugestaoEstudo}</p>
  `;
}

export function exibirStatus(mensagem, elemento) {
  elemento.textContent = mensagem;
}