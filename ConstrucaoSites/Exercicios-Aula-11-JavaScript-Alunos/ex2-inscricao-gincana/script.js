// Exercício 2 — Inscrição na Gincana
const formulario = document.getElementById("inscricao");
const campoNome = document.getElementById("nome");
const campoIdade = document.getElementById("idade");
const campoEquipe = document.getElementById("equipe");
const mensagem = document.getElementById("mensagem");

function inscrever(evento) {
  evento.preventDefault(); // não recarrega a página

  const nome = campoNome.value;
  const idade = Number(campoIdade.value);
  const equipe = campoEquipe.value;

  mensagem.classList.remove("erro", "ok");

  if (nome === "") {
    mensagem.textContent = "Preencha o nome";
    mensagem.classList.add("erro");
  } else if (idade < 14 || idade > 18) {
    mensagem.textContent = "A gincana é para quem tem de 14 a 18 anos";
    mensagem.classList.add("erro");
  } else {
    mensagem.textContent = `Inscrição confirmada: ${nome}, equipe ${equipe}!`;
    mensagem.classList.add("ok");
    // Desafio: limpar os campos
    campoNome.value = "";
    campoIdade.value = "";
  }
}

formulario.addEventListener("submit", inscrever);
