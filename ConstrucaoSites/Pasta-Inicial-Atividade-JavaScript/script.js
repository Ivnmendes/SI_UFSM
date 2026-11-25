console.log("Script da Passo Leve carregado!");

// ---------- Elementos (Etapa 1) ----------
const fotoPrincipal = document.getElementById("foto-principal");
const btnAzul = document.getElementById("btn-azul");
const btnVerde = document.getElementById("btn-verde");
const btnCoral = document.getElementById("btn-coral");
const corEscolhida = document.getElementById("cor-escolhida");
const btnDetalhes = document.getElementById("btn-detalhes");
const detalhes = document.getElementById("detalhes");
const btnFavorito = document.getElementById("btn-favorito");
const btnCarrinho = document.getElementById("btn-carrinho");

// ---------- Etapa 2: trocar a cor ----------
function escolherAzul() {
  fotoPrincipal.setAttribute("src", "img/tenis-azul.svg");
  corEscolhida.textContent = "Cor escolhida: Azul";
}

function escolherVerde() {
  fotoPrincipal.setAttribute("src", "img/tenis-verde.svg");
  corEscolhida.textContent = "Cor escolhida: Verde";
}

function escolherCoral() {
  fotoPrincipal.setAttribute("src", "img/tenis-coral.svg");
  corEscolhida.textContent = "Cor escolhida: Coral";
}

btnAzul.addEventListener("click", escolherAzul);
btnVerde.addEventListener("click", escolherVerde);
btnCoral.addEventListener("click", escolherCoral);

// ---------- Etapa 3: ver detalhes ----------
function mostrarDetalhes() {
  detalhes.innerHTML = `
    <ul>
      <li>Cabedal em malha respirável</li>
      <li>Solado de borracha leve e flexível</li>
      <li>Palmilha anatômica removível</li>
      <li>Peso aproximado de 250 g por pé</li>
    </ul>
  `;
}

btnDetalhes.addEventListener("click", mostrarDetalhes);

// ---------- Etapa 4: favoritar e carrinho ----------
function alternarFavorito() {
  btnFavorito.classList.toggle("favorito");
}

function adicionarAoCarrinho() {
  btnCarrinho.textContent = "Adicionado ao carrinho ✓";
  btnCarrinho.style.backgroundColor = "#3E8E6A";
}

btnFavorito.addEventListener("click", alternarFavorito);
btnCarrinho.addEventListener("click", adicionarAoCarrinho);

// ---------- Etapa 5: destaque com o mouse ----------
function destacarFoto() {
  fotoPrincipal.classList.add("destaque");
}

function tirarDestaqueFoto() {
  fotoPrincipal.classList.remove("destaque");
}

fotoPrincipal.addEventListener("mouseover", destacarFoto);
fotoPrincipal.addEventListener("mouseout", tirarDestaqueFoto);

// ---------- Desafio: tamanho ----------
const tamanhoEscolhido = document.getElementById("tamanho-escolhido");
const tam38 = document.getElementById("tam-38");
const tam40 = document.getElementById("tam-40");
const tam42 = document.getElementById("tam-42");

function escolherTamanho(numero) {
  tamanhoEscolhido.textContent = `Tamanho escolhido: ${numero}`;
}

function escolher38() { escolherTamanho(38); }
function escolher40() { escolherTamanho(40); }
function escolher42() { escolherTamanho(42); }

tam38.addEventListener("click", escolher38);
tam40.addEventListener("click", escolher40);
tam42.addEventListener("click", escolher42);

// ---------- Desafio: modo escuro (querySelector) ----------
const btnTema = document.querySelector("#btn-tema");

function alternarTema() {
  document.body.classList.toggle("escuro");
}

btnTema.addEventListener("click", alternarTema);

// ---------- Desafio: miniaturas (reaproveitam as funções da Etapa 2) ----------
const miniAzul = document.getElementById("mini-azul");
const miniVerde = document.getElementById("mini-verde");
const miniCoral = document.getElementById("mini-coral");

miniAzul.addEventListener("mouseover", escolherAzul);
miniVerde.addEventListener("mouseover", escolherVerde);
miniCoral.addEventListener("mouseover", escolherCoral);
