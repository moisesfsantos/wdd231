import { itensInteresse } from "../data/itens-interesse.mjs";

const chaveVisita = "camara_sobre_ultima_visita";
const elementoVisita = document.querySelector("#aviso-visita");
const gradeItens = document.querySelector("#grade-itens");
const modal = document.querySelector("#modal-sobre");
const modalTitulo = document.querySelector("#modal-sobre-titulo");
const modalEndereco = document.querySelector("#modal-sobre-endereco");
const modalDescricao = document.querySelector("#modal-sobre-descricao");
const botaoFechar = document.querySelector("#fechar-modal-sobre");

function atualizarMensagemVisita() {
  if (!elementoVisita) return;

  const agora = Date.now();
  const ultimaVisita = localStorage.getItem(chaveVisita);

  if (!ultimaVisita) {
    elementoVisita.textContent = "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
  } else {
    const milissegundosPorDia = 1000 * 60 * 60 * 24;
    const diferencaMs = agora - Number(ultimaVisita);

    if (diferencaMs < milissegundosPorDia) {
      elementoVisita.textContent = "Já voltou? Que legal!";
    } else {
      const dias = Math.floor(diferencaMs / milissegundosPorDia);
      const unidade = dias === 1 ? "dia" : "dias";
      elementoVisita.textContent = `Seu último acesso foi há ${dias} ${unidade}.`;
    }
  }

  localStorage.setItem(chaveVisita, String(agora));
}

function abrirModal(item) {
  if (!modal) return;
  modalTitulo.textContent = item.nome;
  modalEndereco.textContent = item.endereco;
  modalDescricao.textContent = item.descricao;
  modal.showModal();
}

function criarCartoes(itens) {
  if (!gradeItens) return;
  gradeItens.innerHTML = "";

  itens.forEach((item, indice) => {
    const cartao = document.createElement("article");
    cartao.className = "cartao-sobre";

    const titulo = document.createElement("h2");
    titulo.textContent = item.nome;

    const figura = document.createElement("figure");
    const img = document.createElement("img");
    img.src = item.imagem;
    img.alt = item.alt;
    img.width = 300;
    img.height = 200;
    if (indice >= 2) {
      img.loading = "lazy";
    }
    figura.appendChild(img);

    const endereco = document.createElement("address");
    endereco.textContent = item.endereco;

    const descricao = document.createElement("p");
    descricao.textContent = item.descricao;

    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Saiba mais";
    botao.addEventListener("click", () => abrirModal(item));

    cartao.append(titulo, figura, endereco, descricao, botao);
    gradeItens.appendChild(cartao);
  });
}

botaoFechar?.addEventListener("click", () => modal.close());

atualizarMensagemVisita();
criarCartoes(itensInteresse);