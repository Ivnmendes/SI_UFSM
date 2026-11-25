// Exercício 1 — Conversor de Temperatura
const campo = document.getElementById("celsius");
const botao = document.getElementById("converter");
const resultado = document.getElementById("resultado");

// 1: função com return
function paraFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

// 2: converter o valor do campo
function converter() {
  resultado.classList.remove("quente", "frio");

  if (campo.value === "") {
    resultado.textContent = "Digite uma temperatura";
  } else {
    // Desafio: o value é texto; Number() devolve número
    console.log("antes:", typeof campo.value);
    const celsius = Number(campo.value);
    console.log("depois:", typeof celsius);

    const fahrenheit = paraFahrenheit(celsius);
    resultado.textContent = `${celsius} °C = ${fahrenheit} °F`;

    if (celsius > 30) {
      resultado.classList.add("quente");
    } else if (celsius < 15) {
      resultado.classList.add("frio");
    }
  }
}

// 3: ligar ao clique
botao.addEventListener("click", converter);
