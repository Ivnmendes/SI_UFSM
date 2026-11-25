// Exercício 5 — Galeria de Viagens
const principal = document.getElementById("principal");
const legenda = document.getElementById("legenda");
const miniPraia = document.getElementById("mini-praia");
const miniSerra = document.getElementById("mini-serra");

function mostrarPraia() {
  principal.src = "img/praia.png";
  principal.setAttribute("alt", "Praia");
  legenda.textContent = "Praia";
  // Desafio: destacar a miniatura exibida
  miniPraia.classList.add("ativa");
  miniSerra.classList.remove("ativa");
}

function mostrarSerra() {
  principal.src = "img/montanha.png";
  principal.setAttribute("alt", "Serra");
  legenda.textContent = "Serra";
  miniSerra.classList.add("ativa");
  miniPraia.classList.remove("ativa");
}

miniPraia.addEventListener("click", mostrarPraia);
miniSerra.addEventListener("click", mostrarSerra);

// A página abre mostrando a praia
miniPraia.classList.add("ativa");
