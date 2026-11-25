// Exercício 3 — Pôster do Cinema
// 1: estilos pelo style (propriedades com hífen viram camelCase)
const titulo = document.getElementById("titulo");
titulo.style.textAlign = "center";
titulo.style.fontSize = "40px";
titulo.style.fontFamily = "Georgia, serif";

// 2: trocar a imagem e o alt
const poster = document.getElementById("poster");
poster.src = "img/poster2.png";
poster.setAttribute("alt", "Pôster: estreia");

// 3: classe destaque na sessão de hoje (a primeira .sessao)
const sessaoHoje = document.querySelector(".sessao");
sessaoHoje.classList.add("destaque");

// 4: ingressos à venda
const aviso = document.getElementById("aviso");
aviso.classList.remove("esgotado");
aviso.textContent = "Ingressos à venda";

// Desafio: cor de fundo da página inteira
document.body.style.backgroundColor = "#1f2a44";
