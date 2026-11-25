// Exercício 3 — Cardápio da Lanchonete
const itens = document.querySelectorAll(".item");
const total = document.getElementById("total");

const botaoDestacar = document.getElementById("destacar");
const botaoBordas = document.getElementById("bordas");
const botaoPromocoes = document.getElementById("promocoes");
const botaoLimpar = document.getElementById("limpar");

// 1: fundo em todos os itens (for clássico)
function destacarTudo() {
  for (let i = 0; i < itens.length; i++) {
    itens[i].style.backgroundColor = "#fff3bf";
  }
}

// 2: borda em todos os parágrafos (for...of)
function colocarBordas() {
  const paragrafos = document.querySelectorAll("p");
  for (const paragrafo of paragrafos) {
    paragrafo.style.border = "2px dashed #e8590c";
  }
}

// 3: classe oferta só nos itens em promoção
function mostrarPromocoes() {
  const promocoes = document.querySelectorAll(".promocao");
  for (const item of promocoes) {
    item.classList.add("oferta");
  }
}

// Desafio: desfazer tudo
function limpar() {
  for (const item of itens) {
    item.style.backgroundColor = "";
    item.classList.remove("oferta");
  }
  for (const paragrafo of document.querySelectorAll("p")) {
    paragrafo.style.border = "";
  }
}

botaoDestacar.addEventListener("click", destacarTudo);
botaoBordas.addEventListener("click", colocarBordas);
botaoPromocoes.addEventListener("click", mostrarPromocoes);
botaoLimpar.addEventListener("click", limpar);

// 4: quantidade de itens
total.textContent = `${itens.length} itens no cardápio`;
