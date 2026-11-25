// Exercício 5 — Lista de Compras
const formulario = document.getElementById("formulario");
const campoProduto = document.getElementById("produto");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("lista");
const contagem = document.getElementById("contagem");
const botaoLimpar = document.getElementById("limpar");

const LIMITE = 10;

function atualizarContagem() {
  const total = document.querySelectorAll("#lista li").length;
  contagem.textContent = total === 1 ? "1 item na lista" : `${total} itens na lista`;
}

function adicionar(evento) {
  evento.preventDefault();
  aviso.textContent = "";

  const produto = campoProduto.value.trim();
  const total = document.querySelectorAll("#lista li").length;

  if (produto === "") {
    aviso.textContent = "Digite o nome de um produto";
  } else if (total >= LIMITE) {
    // Desafio: lista cheia
    aviso.textContent = "Lista cheia";
  } else {
    const item = document.createElement("li");   // criar
    item.textContent = produto;                  // preencher
    lista.append(item);                          // colocar na página
    campoProduto.value = "";
    atualizarContagem();
  }
}

function limparLista() {
  const itens = document.querySelectorAll("#lista li");
  for (let i = 0; i < itens.length; i++) {
    itens[i].remove();
  }
  aviso.textContent = "";
  atualizarContagem();
}

formulario.addEventListener("submit", adicionar);
botaoLimpar.addEventListener("click", limparLista);
