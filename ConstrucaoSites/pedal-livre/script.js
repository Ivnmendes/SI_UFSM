// Pedal Livre — interatividade

// ---------- Elementos ----------
const botaoNoturno = document.getElementById("modo-noturno");

const fotoPrincipal = document.getElementById("foto-principal");
const nomeDestaque = document.getElementById("nome-destaque");
const descricaoDestaque = document.getElementById("descricao-destaque");
const mini1 = document.getElementById("mini-1");
const mini2 = document.getElementById("mini-2");
const mini3 = document.getElementById("mini-3");
const miniaturas = document.querySelectorAll(".miniatura");

const botaoEspeciais = document.getElementById("ver-especiais");
const botaoLimpar = document.getElementById("limpar-destaque");

const formReserva = document.getElementById("form-reserva");
const campoNome = document.getElementById("nome");
const campoModelo = document.getElementById("modelo");
const campoHoras = document.getElementById("horas");
const mensagem = document.getElementById("mensagem");
const contagem = document.getElementById("contagem");
const listaReservas = document.getElementById("lista-reservas");
const botaoCancelar = document.getElementById("cancelar-todas");

// ---------- Etapa 6: Vitrine ----------
function mostrarDestaque(caminho, nome, descricao) {
  fotoPrincipal.src = caminho;
  fotoPrincipal.setAttribute("alt", nome);
  nomeDestaque.textContent = nome;
  descricaoDestaque.textContent = descricao;
}

function marcarAtiva(posicao) {
  for (let i = 0; i < miniaturas.length; i++) {
    miniaturas[i].classList.remove("ativa");
  }
  miniaturas[posicao].classList.add("ativa");
}

function mostrarUrbana() {
  mostrarDestaque(
    "img/urbana.png",
    "Urbana",
    "Leve e confortável, ideal para passear pela cidade e pelas ciclovias."
  );
  marcarAtiva(0);
}

function mostrarMontanha() {
  mostrarDestaque(
    "img/montanha.png",
    "Montanha",
    "Pneus largos e muitas marchas para encarar trilhas e ladeiras."
  );
  marcarAtiva(1);
}

function mostrarEletrica() {
  mostrarDestaque(
    "img/eletrica.png",
    "Elétrica",
    "Motor de assistência para pedalar longe sem cansar."
  );
  marcarAtiva(2);
}

mini1.addEventListener("click", mostrarUrbana);
mini2.addEventListener("click", mostrarMontanha);
mini3.addEventListener("click", mostrarEletrica);

// ---------- Etapa 7: Destaque dos modelos ----------
function destacarEspeciais() {
  const especiais = document.querySelectorAll(".especial");
  for (let i = 0; i < especiais.length; i++) {
    especiais[i].classList.add("em-destaque");
  }
}

function limparDestaque() {
  const cartoes = document.querySelectorAll(".modelo");
  for (const cartao of cartoes) {
    cartao.classList.remove("em-destaque");
  }
}

botaoEspeciais.addEventListener("click", destacarEspeciais);
botaoLimpar.addEventListener("click", limparDestaque);

// ---------- Etapa 8: Reserva ----------
function calcularValor(modelo, horas) {
  let precoPorHora;
  if (modelo === "Urbana") {
    precoPorHora = 10;
  } else if (modelo === "Montanha") {
    precoPorHora = 15;
  } else {
    precoPorHora = 25;
  }
  return precoPorHora * horas;
}

function reservar(evento) {
  evento.preventDefault();

  const nome = campoNome.value.trim();
  const modelo = campoModelo.value;
  const horas = Number(campoHoras.value);

  mensagem.classList.remove("ok", "erro");

  if (nome === "") {
    mensagem.textContent = "Preencha o seu nome";
    mensagem.classList.add("erro");
  } else if (horas < 1 || horas > 8) {
    mensagem.textContent = "Escolha de 1 a 8 horas";
    mensagem.classList.add("erro");
  } else {
    const valor = calcularValor(modelo, horas);
    mensagem.textContent = `Reserva confirmada: ${nome}, ${modelo}, ${horas}h — R$ ${valor}`;
    mensagem.classList.add("ok");
    adicionarReserva(nome, modelo, horas, valor);
    campoNome.value = "";
    campoHoras.value = "";
  }
}

formReserva.addEventListener("submit", reservar);

// ---------- Etapa 9: Minhas reservas ----------
function atualizarContagem() {
  const total = document.querySelectorAll("#lista-reservas li").length;
  contagem.textContent = total === 1 ? "1 reserva" : `${total} reservas`;
}

function adicionarReserva(nome, modelo, horas, valor) {
  const item = document.createElement("li");
  item.textContent = `${nome} — ${modelo} — ${horas}h — R$ ${valor}`;
  listaReservas.append(item);
  atualizarContagem();
}

function cancelarTodas() {
  const itens = document.querySelectorAll("#lista-reservas li");
  for (let i = 0; i < itens.length; i++) {
    itens[i].remove();
  }
  atualizarContagem();
}

botaoCancelar.addEventListener("click", cancelarTodas);

// ---------- Etapa 10: Modo noturno ----------
function alternarNoturno() {
  document.body.classList.toggle("noturno");
}

botaoNoturno.addEventListener("click", alternarNoturno);
