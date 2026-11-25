// Exercício 2 — Mural de Notícias
// 1: título do mural pelo id
const titulo = document.getElementById("titulo-mural");
titulo.textContent = "Mural de Notícias da Escola";

// 2: primeira notícia pela classe (querySelector devolve o primeiro)
const primeiraNoticia = document.querySelector(".noticia");
primeiraNoticia.textContent = "Feira de Ciências acontece na sexta-feira, às 14h.";

// 3 e 4: innerHTML interpreta a tag; textContent mostra a tag como texto
const manchete = document.getElementById("manchete");
const textoManchete = "Inscrições abertas para a <strong>Gincana</strong> da escola";

manchete.textContent = textoManchete;   // aparece "<strong>" escrito na tela
console.log("textContent:", manchete.textContent);

manchete.innerHTML = textoManchete;     // "Gincana" aparece em negrito
console.log("innerHTML:", manchete.innerHTML);

// Desafio: ler o texto de um elemento sem alterá-lo
console.log(titulo.textContent);
