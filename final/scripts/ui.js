// scripts/ui.js
const CHAVE_FILTRO = "portal_filtro_destaque";
const CHAVE_VISITA = "portal_ultima_visita";

export function configurarMenu() {
  const botao = document.querySelector("#menu-btn");
  const nav = document.querySelector("#menu-nav");
  if (!botao || !nav) return;

  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
  });
}

export function atualizarVisita() {
  const aviso = document.querySelector("#aviso-visita");
  if (!aviso) return;

  const ultima = localStorage.getItem(CHAVE_VISITA);
  aviso.textContent = ultima
    ? "Bem-vindo de volta! Sua preferência e histórico local estão ativos."
    : "Primeira visita registrada neste navegador.";
  localStorage.setItem(CHAVE_VISITA, String(Date.now()));
}

export function configurarModal() {
  const modal = document.querySelector("#modal-detalhes");
  const fechar = document.querySelector("#fechar-modal");
  if (!modal || !fechar) return;

  fechar.addEventListener("click", () => modal.close());
}

export function abrirModalItem(item) {
  const modal = document.querySelector("#modal-detalhes");
  if (!modal) return;

  document.querySelector("#modal-titulo").textContent = item.nome;
  document.querySelector("#modal-categoria").textContent = item.categoria;
  document.querySelector("#modal-destaque").textContent = item.destaque;
  document.querySelector("#modal-descricao").textContent = item.detalhes;
  modal.showModal();
}

export function renderizarItens(itens, seletor = "#grade-itens") {
  const container = document.querySelector(seletor);
  if (!container) return;

  if (!itens.length) {
    container.innerHTML = "<p>Nenhum item disponível no momento.</p>";
    return;
  }

  const cartoesHtml = itens.map((item) => `
    <article class="cartao">
      <h3>${item.nome}</h3>
      <p><strong>Categoria:</strong> ${item.categoria}</p>
      <p><strong>Prioridade:</strong> ${item.destaque}</p>
      <p>${item.resumo}</p>
      <button type="button" class="botao" data-id="${item.id}">Saiba mais</button>
    </article>
  `).join("");

  container.innerHTML = cartoesHtml;

  container.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const encontrado = itens.find((i) => i.id === btn.dataset.id);
      if (encontrado) abrirModalItem(encontrado);
    });
  });
}

export function configurarFiltro(itensCompletos) {
  const select = document.querySelector("#filtro-categoria");
  if (!select) return;

  const salvo = localStorage.getItem(CHAVE_FILTRO) || "todas";
  select.value = salvo;

  const aplicar = () => {
    const valor = select.value;
    localStorage.setItem(CHAVE_FILTRO, valor);
    const filtrados = valor === "todas"
      ? itensCompletos
      : itensCompletos.filter((item) => item.destaque === valor);
    renderizarItens(filtrados);
  };

  select.addEventListener("change", aplicar);
  aplicar();
}

export function renderizarResumoFormulario() {
  const alvo = document.querySelector("#resumo-envio");
  if (!alvo) return;

  const params = new URLSearchParams(window.location.search);
  const nome = params.get("nome") || "Não informado";
  const email = params.get("email") || "Não informado";
  const assunto = params.get("assunto") || "Não informado";
  const mensagem = params.get("mensagem") || "Não informado";

  alvo.innerHTML = `
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>E-mail:</strong> ${email}</p>
    <p><strong>Assunto:</strong> ${assunto}</p>
    <p><strong>Mensagem:</strong> ${mensagem}</p>
  `;
}

export function atualizarAnoRodape() {
  const span = document.querySelector("#ano-atual");
  if (span) span.textContent = String(new Date().getFullYear());
}