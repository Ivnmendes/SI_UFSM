// Exercício 4 — Planta da Sala
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const planta = document.getElementById("planta");
const botaoReguei = document.getElementById("reguei");
const botaoFoco = document.getElementById("foco");
const botaoTrocar = document.getElementById("trocar");

// 1: botão "Reguei!"
function regar() {
  titulo.textContent = "Bom trabalho!";
}
botaoReguei.addEventListener("click", regar);

// 2: clique no parágrafo
function deixarCinza() {
  texto.style.color = "gray";
}
texto.addEventListener("click", deixarCinza);

// 3: "Modo foco" esconde o h1 (classe oculto) e aumenta a fonte do parágrafo
function modoFoco() {
  titulo.classList.add("oculto");
  texto.style.fontSize = "24px";
}
botaoFoco.addEventListener("click", modoFoco);

// 4: troca a imagem
function verDepoisDeRegar() {
  planta.src = "img/planta2.png";
  planta.setAttribute("alt", "Planta viçosa");
  console.log("Imagem alterada");
}
botaoTrocar.addEventListener("click", verDepoisDeRegar);
