// Exercício 4 — Galeria de Viagens 2.0
const principal = document.getElementById("principal");
const legenda = document.getElementById("legenda");
const miniaturas = document.querySelectorAll(".miniatura");
const surpresa = document.getElementById("surpresa");

// 1: uma função só, com parâmetros
function mostrar(caminho, nome) {
  principal.src = caminho;
  principal.setAttribute("alt", nome);
  legenda.textContent = nome;
}

// 2: teste (comentado depois de conferir)
// mostrar("img/cidade.png", "Cidade");

// 3: só a miniatura da posição recebe a classe ativa
function marcarAtiva(posicao) {
  for (let i = 0; i < miniaturas.length; i++) {
    miniaturas[i].classList.remove("ativa");
  }
  miniaturas[posicao].classList.add("ativa");
}

// 4: uma função curta para cada miniatura
function mostrarPraia() {
  mostrar("img/praia.png", "Praia");
  marcarAtiva(0);
}

function mostrarSerra() {
  mostrar("img/montanha.png", "Serra");
  marcarAtiva(1);
}

function mostrarCidade() {
  mostrar("img/cidade.png", "Cidade");
  marcarAtiva(2);
}

function mostrarCampo() {
  mostrar("img/campo.png", "Campo");
  marcarAtiva(3);
}

document.getElementById("mini-praia").addEventListener("click", mostrarPraia);
document.getElementById("mini-serra").addEventListener("click", mostrarSerra);
document.getElementById("mini-cidade").addEventListener("click", mostrarCidade);
document.getElementById("mini-campo").addEventListener("click", mostrarCampo);

// Desafio: miniatura sorteada
function mostrarSurpresa() {
  const n = Math.floor(Math.random() * miniaturas.length);
  mostrar(miniaturas[n].src, miniaturas[n].alt);
  marcarAtiva(n);
}

surpresa.addEventListener("click", mostrarSurpresa);
