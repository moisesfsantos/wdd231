// scripts/dados.js
export async function buscarItens() {
  try {
    const resposta = await fetch("./data/itens.json");
    if (!resposta.ok) {
      throw new Error(`Falha ao carregar dados (${resposta.status})`);
    }
    const dados = await resposta.json();
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    console.error("Erro na busca de dados:", erro);
    return [];
  }
}