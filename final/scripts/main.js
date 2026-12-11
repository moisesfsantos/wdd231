// scripts/main.js
import { buscarItens } from "./dados.js";
import {
  configurarMenu,
  atualizarVisita,
  configurarModal,
  renderizarItens,
  configurarFiltro,
  renderizarResumoFormulario,
  atualizarAnoRodape
} from "./ui.js";

configurarMenu();
configurarModal();
atualizarVisita();
atualizarAnoRodape();

const pagina = document.body.dataset.pagina;

if (pagina === "acao") {
  renderizarResumoFormulario();
} else {
  const itens = await buscarItens();
  if (document.querySelector("#filtro-categoria")) {
    configurarFiltro(itens);
  } else {
    renderizarItens(itens);
    const contador = document.querySelector("#contador-itens");
    if (contador) {
      contador.textContent = `Total de itens disponíveis: ${itens.length}`;
    }
  }
}