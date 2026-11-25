# JavaScript e DOM: resumo das Aulas 9 e 11

Material de estudo para a Avaliação 2 (Construção de Páginas Web, Turma 2026/2). Cada tópico tem a explicação, um exemplo e a indicação de onde ele aparece nos exercícios e nas atividades.

## Sumário

1. [HTML DOM](#1-html-dom)
2. [Colocando JavaScript na página](#2-colocando-javascript-na-página)
3. [Variáveis e constantes](#3-variáveis-e-constantes)
4. [Tipos de dados e operadores](#4-tipos-de-dados-e-operadores)
5. [Selecionando elementos](#5-selecionando-elementos)
6. [Alterando o conteúdo](#6-alterando-o-conteúdo)
7. [Atributos e imagens](#7-atributos-e-imagens)
8. [Estilos: style e classList](#8-estilos-style-e-classlist)
9. [Funções, parâmetros e return](#9-funções-parâmetros-e-return)
10. [Eventos](#10-eventos)
11. [Decisões: if / else if / else](#11-decisões-if--else-if--else)
12. [Lendo o que o usuário digita](#12-lendo-o-que-o-usuário-digita)
13. [Formulários e o evento submit](#13-formulários-e-o-evento-submit)
14. [Vários elementos: querySelectorAll e laços](#14-vários-elementos-queryselectorall-e-laços)
15. [Criar e remover elementos](#15-criar-e-remover-elementos)
16. [Receitas prontas (padrões que se repetem)](#16-receitas-prontas-padrões-que-se-repetem)
17. [Erros comuns](#17-erros-comuns)
18. [Código antigo × jeito atual](#18-código-antigo--jeito-atual)
19. [Mapa: onde cada conteúdo foi usado](#19-mapa-onde-cada-conteúdo-foi-usado)

---

## 1. HTML DOM

**DOM** (Document Object Model) é a representação da página como uma **árvore de objetos**. Ao abrir o HTML, o navegador transforma cada tag em um objeto. O JavaScript usa esses objetos para ler e alterar a página enquanto ela está aberta.

```
document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1#exemplo
        ├── nav#menu
        └── p.descricao
```

- A raiz é o `document`. É o ponto de partida para achar qualquer elemento.
- Cada elemento tem um pai e pode ter filhos.
- Um elemento tem três partes que o JavaScript consegue mexer:

```html
<a href="https://www.ufsm.br">Acessar a página da UFSM</a>
```

| Parte | No exemplo | Como alterar |
|---|---|---|
| Elemento | a tag `<a>` | criar e remover (seção 15) |
| Atributo | `href` (também `id`, `class`, `src`...) | `src`, `setAttribute` (seção 7) |
| Texto | "Acessar a página da UFSM" | `textContent`, `innerHTML` (seção 6) |

O que o JavaScript pode fazer com o DOM: alterar conteúdo, atributos e estilos, reagir a eventos (clique, tecla, mouse) e adicionar ou remover elementos.

---

## 2. Colocando JavaScript na página

**JS interno**: o código fica dentro de uma tag `<script>` no próprio HTML.

```html
<head>
  <script>
    console.log("Olá do script interno!");
  </script>
</head>
```

**JS externo (recomendado)**: o código fica num arquivo `.js`, como o CSS externo. O HTML fica limpo e o mesmo script serve para várias páginas.

```html
<head>
  <link rel="stylesheet" href="estilos.css">
  <script src="script.js" defer></script>
</head>
```

O atributo **`defer`** faz o navegador esperar o HTML carregar antes de rodar o script. Sem ele, o script rodaria antes de os elementos existirem e `getElementById` devolveria `null`.

Regra da disciplina: coloque o `<script ... defer>` no `<head>`, **abaixo** do `<link>` do CSS.

**Testando se o script foi ligado:**

```js
console.log("Script carregado!");
```

Abra o navegador, aperte **F12** e vá na aba **Console**. Se a mensagem aparecer, o script está ligado. Erros também aparecem ali, em vermelho, com o arquivo e a linha.

Usado em: todos os exercícios. A Atividade Passo Leve cobra o `console.log` na primeira linha do script.

---

## 3. Variáveis e constantes

Variável é um espaço na memória com um nome, para guardar uma informação.

```js
const disciplina = "Construção de Páginas Web"; // não muda
let aula = 9;                                    // pode mudar
let semValor;                                    // sem valor: undefined

console.log(disciplina); // Construção de Páginas Web
console.log(semValor);   // undefined

aula = 10;               // let aceita um valor novo
console.log(aula);       // 10
```

| Palavra | Quando usar |
|---|---|
| `const` | valor que não será reatribuído. É a escolha padrão (inclusive para elementos selecionados) |
| `let` | valor que vai mudar (contador, ingressos disponíveis, preço calculado em um `if`) |

Regras de nomes: sem espaço e sem acento, em camelCase (`nomeAluno`, `fotoPrincipal`). Textos vão entre aspas, números não.

Usado em: Aula 9 ex. 1 (`let ingressos = 120;` e depois `ingressos = ingressos - 1;`).

---

## 4. Tipos de dados e operadores

Todo valor tem um tipo. `typeof valor` mostra qual é.

| Exemplo | Tipo | Observação |
|---|---|---|
| `"Dom Casmurro"` | `string` | texto, sempre entre aspas |
| `256`, `4.5` | `number` | sem aspas, decimal com ponto |
| `true`, `false` | `boolean` | verdadeiro ou falso |

```js
const titulo = "Dom Casmurro";
const paginas = 256;
const lido = false;

console.log(typeof titulo, typeof paginas, typeof lido); // string number boolean
console.log("5" + 2);    // "52"  (texto + número junta os dois)
console.log(paginas / 8); // 32
```

**Operadores de conta:** `+` `-` `*` `/`

**Operadores de comparação** (resultado é `true` ou `false`):

| Operador | Significa |
|---|---|
| `===` | igual (valor **e** tipo) |
| `!==` | diferente |
| `>` `<` `>=` `<=` | maior, menor, maior ou igual, menor ou igual |

**Operadores lógicos:**

| Operador | Significa | Exemplo |
|---|---|---|
| `&&` | **e**: as duas condições | `idade >= 14 && idade <= 18` |
| `\|\|` | **ou**: pelo menos uma | `idade < 14 \|\| idade > 18` |

**Template string** monta textos com variáveis, entre crases e com `${...}`:

```js
const nome = "Ana";
const horas = 3;
console.log(`Reserva de ${nome}: ${horas}h = R$ ${horas * 10}`);
// Reserva de Ana: 3h = R$ 30
```

Use `===` e não `==`: o `==` converte tipos e confunde (`"18" == 18` dá `true`).

---

## 5. Selecionando elementos

Para alterar um elemento, o JavaScript precisa encontrá-lo primeiro.

```html
<h1 id="exemplo">Página Web sobre HTML DOM</h1>
<p class="descricao">O Modelo de Objetos...</p>
```

```js
// pelo id (SEM o #)
const titulo = document.getElementById("exemplo");

// por seletor CSS (COM o . ou o #)
const descricao = document.querySelector(".descricao");
const mesmoTitulo = document.querySelector("#exemplo");
```

| Método | Seleciona | Devolve |
|---|---|---|
| `getElementById("id")` | pelo id | um elemento |
| `querySelector("seletor")` | primeiro que casa com o seletor CSS | um elemento |
| `querySelectorAll("seletor")` | todos que casam | uma lista (seção 14) |

Se nada for encontrado, o resultado é `null` e qualquer tentativa de usá-lo dá erro. Se o Console mostrar `Cannot read properties of null`, confira o id ou a classe, e se o `defer` está no script.

Boa prática: guarde o elemento numa `const` logo no início do script e reuse.

---

## 6. Alterando o conteúdo

| Propriedade | O que faz |
|---|---|
| `textContent` | lê ou troca **só o texto**. Tags viram texto comum |
| `innerHTML` | lê ou troca o **HTML interno**. Tags são interpretadas |

```js
const titulo = document.getElementById("exemplo");
const menu = document.getElementById("menu");

titulo.textContent = "Aprendendo o <em>DOM</em>";
// Na tela aparece literalmente: Aprendendo o <em>DOM</em>

menu.innerHTML = "Início · <strong>DOM</strong> · Contato";
// Na tela: "DOM" aparece em negrito
```

Segurança: use `textContent` sempre que for só texto. Use `innerHTML` apenas com HTML escrito por você, **nunca** com texto digitado pelo usuário (alguém poderia injetar código).

Ler sem alterar:

```js
console.log(titulo.textContent);
```

Usado em: Aula 9 ex. 2 (compara `textContent` e `innerHTML`), Passo Leve (preencher a lista de detalhes com `innerHTML`).

---

## 7. Atributos e imagens

Muitos atributos viram propriedades do elemento: `imagem.src`, `link.href`, `campo.value`.

```html
<img id="imagem" src="img/carro1.png" alt="Carro vermelho">
```

```js
const carro = document.getElementById("imagem");

carro.src = "img/carro2.png";                           // propriedade
carro.setAttribute("alt", "Carro esportivo preto");     // define qualquer atributo
console.log(carro.getAttribute("alt"));                 // lê o atributo
```

Ao trocar a imagem, **troque também o `alt`**. Ele é lido por leitores de tela e aparece se a imagem falhar (acessibilidade).

Usado em: galerias (Aula 9 ex. 5, Aula 11 ex. 4), vitrine do Pedal Livre, cor do tênis no Passo Leve.

---

## 8. Estilos: style e classList

### 8.1 `style` (estilo direto)

```js
titulo.style.color = "darkred";
titulo.style.backgroundColor = "#f4e9d8";
titulo.style.textAlign = "center";
titulo.style.fontFamily = "Arial, sans-serif";
```

Propriedades com hífen no CSS viram **camelCase** no JavaScript:

| CSS | JavaScript |
|---|---|
| `color` | `style.color` |
| `background-color` | `style.backgroundColor` |
| `font-size` | `style.fontSize` |
| `text-align` | `style.textAlign` |

Para desfazer um estilo aplicado por `style`, atribua texto vazio: `elemento.style.border = "";`.

### 8.2 `classList` (liga e desliga classes do CSS)

Boa prática: o estilo fica no CSS, numa classe, e o JavaScript só liga ou desliga a classe.

```css
.fundo {
  background-color: #1f3a93;
  color: #ffd43b;
  padding: 8px;
}
```

```js
const descricao = document.querySelector(".descricao");

descricao.classList.add("fundo");      // adiciona
descricao.classList.remove("fundo");   // remove
descricao.classList.toggle("fundo");   // alterna: se tem, tira; se não tem, coloca
```

| Método | Quando |
|---|---|
| `add` | ligar uma classe (destacar, mostrar erro) |
| `remove` | desligar |
| `toggle` | botão que liga e desliga (modo escuro, favoritar) |
| `add("a", "b")` / `remove("a", "b")` | várias classes de uma vez |

`classList` é melhor que vários `style.xxx` seguidos e melhor que `className`, que **apaga** as outras classes do elemento.

Usado em: modo noturno e modo escuro (`toggle` no `body`), `ativa` nas miniaturas, `ok`/`erro` nas mensagens.

---

## 9. Funções, parâmetros e return

**Função** é um bloco de código com nome que só roda quando é chamado.

```js
function alterarTema() {
  document.body.classList.toggle("escuro");
}

alterarTema(); // chama a função
```

### Parâmetros

Parâmetro é uma informação que a função recebe. Na chamada, passamos os valores (argumentos) **na mesma ordem**.

```js
function apresentar(titulo, autor) {
  console.log(`${titulo}, de ${autor}`);
}

apresentar("Dom Casmurro", "Machado de Assis");
apresentar("Vidas Secas", "Graciliano Ramos");
```

Uma função só serve para vários casos. Na galeria da Aula 9, cada miniatura tinha uma função com as mesmas 3 linhas. Na Aula 11 essas linhas viram uma função com parâmetros:

```js
function mostrar(caminho, nome) {
  principal.src = caminho;
  principal.setAttribute("alt", nome);
  legenda.textContent = nome;
}

function mostrarCidade() {
  mostrar("img/cidade.png", "Cidade");   // a função da miniatura só chama mostrar
}
```

### return

`return` devolve um resultado para quem chamou e encerra a função ali.

```js
function dobro(numero) {
  return numero * 2;
}

const total = dobro(5); // 10
```

Exemplo real da Atividade Pedal Livre:

```js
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

calcularValor("Elétrica", 3); // 75
```

### Números aleatórios

- `Math.random()` sorteia um número entre 0 e 1 (nunca chega a 1).
- `Math.floor(x)` arredonda para baixo.
- `Math.floor(Math.random() * 256)` sorteia um inteiro de 0 a 255.

```js
function corAleatoria() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

document.body.style.backgroundColor = corAleatoria();
```

Para sortear uma posição de lista: `Math.floor(Math.random() * lista.length)` (botão "Surpresa" da Aula 11 ex. 4).

---

## 10. Eventos

**Evento** é algo que acontece na página e pode gerar uma resposta. Com `addEventListener`, dizemos: "quando isso acontecer neste elemento, rode esta função".

```html
<button id="botao">Alterar tema</button>
```

```js
const botao = document.getElementById("botao");

function alterarTema() {
  document.body.classList.toggle("escuro");
}

botao.addEventListener("click", alterarTema);
```

**Passe só o nome da função, sem parênteses.** Com `()` ela rodaria na hora, e não no clique:

```js
botao.addEventListener("click", alterarTema);    // certo
botao.addEventListener("click", alterarTema());  // errado: roda já, ao carregar
```

Principais eventos:

| Evento | Quando acontece |
|---|---|
| `click` | o elemento é clicado |
| `mouseover` | o mouse entra no elemento |
| `mouseout` | o mouse sai do elemento |
| `keydown` | uma tecla é pressionada |
| `change` | o valor de um campo muda |
| `submit` | um formulário é enviado |
| `load` | a página (ou imagem) termina de carregar |

Exemplo com `mouseover` e `mouseout` (Passo Leve, etapa 5):

```js
function destacarFoto()       { fotoPrincipal.classList.add("destaque"); }
function tirarDestaqueFoto()  { fotoPrincipal.classList.remove("destaque"); }

fotoPrincipal.addEventListener("mouseover", destacarFoto);
fotoPrincipal.addEventListener("mouseout", tirarDestaqueFoto);
```

Receita para qualquer interação: **selecionar o elemento, criar a função, ligar com `addEventListener`.**

---

## 11. Decisões: if / else if / else

```js
const paginas = 256;

if (paginas > 200) {
  console.log("Livro longo: leia com calma!");
} else {
  console.log("Livro curto: dá para ler no fim de semana.");
}
```

- Se a condição for `true`, roda o primeiro bloco. Senão, roda o `else`.
- `else if` testa mais um caso. Os testes são feitos **na ordem**, e o primeiro verdadeiro vence.

Exemplo com três caminhos (conversor de temperatura, Aula 11 ex. 1):

```js
if (celsius > 30) {
  resultado.classList.add("quente");
} else if (celsius < 15) {
  resultado.classList.add("frio");
}
// entre 15 e 30: nenhuma classe
```

Combinando condições:

```js
if (idade < 14 || idade > 18) {
  // fora da faixa
}
```

---

## 12. Lendo o que o usuário digita

### prompt e alert (jeito rápido, só para testes)

```js
const nome = prompt("Qual é o seu nome?");   // devolve o texto digitado
alert(`Olá, ${nome}! Bem-vindo ao Clube de Leitura.`);
```

Eles **travam a página** até o usuário responder. Em sites de verdade, use formulários e mostre a resposta na própria página.

### value e Number()

- `campo.value` é o que está digitado em um `<input>`, `<select>` ou `<textarea>`.
- O `value` é **sempre texto**, mesmo em `<input type="number">`.
- `Number(campo.value)` converte para número antes de fazer conta.
- Campo vazio tem `value === ""`.
- `campo.value = ""` limpa o campo.

```js
const campo = document.getElementById("celsius");

console.log(typeof campo.value);         // "string"
console.log(typeof Number(campo.value)); // "number"

if (campo.value === "") {
  resultado.textContent = "Digite uma temperatura";
}
```

Sem a conversão, `"5" + 2` vira `"52"`. Com ela, `Number("5") + 2` vira `7`.

Em um `<select>`, o `value` é o do `<option>` escolhido (o atributo `value`, ou o texto se não houver atributo).

---

## 13. Formulários e o evento submit

`submit` acontece quando o formulário é enviado (clique no botão de envio **ou** Enter).

- Ligue no `<form>`, e não no botão.
- O navegador passa à função um parâmetro: o **evento**.
- `evento.preventDefault()` impede o envio padrão, que recarregaria a página e apagaria tudo. Chame sempre na primeira linha.

```html
<form id="inscricao">
  <label>Nome <input id="nome" type="text"></label>
  <label>Idade <input id="idade" type="number"></label>
  <button type="submit">Inscrever</button>
</form>
<p id="mensagem"></p>
```

```js
const formulario = document.getElementById("inscricao");
const campoNome = document.getElementById("nome");
const campoIdade = document.getElementById("idade");
const mensagem = document.getElementById("mensagem");

function inscrever(evento) {
  evento.preventDefault();                 // não recarrega a página

  const nome = campoNome.value;
  const idade = Number(campoIdade.value);

  mensagem.classList.remove("erro", "ok"); // limpa a mensagem anterior

  if (nome === "") {
    mensagem.textContent = "Preencha o nome";
    mensagem.classList.add("erro");
  } else if (idade < 14 || idade > 18) {
    mensagem.textContent = "A gincana é para quem tem de 14 a 18 anos";
    mensagem.classList.add("erro");
  } else {
    mensagem.textContent = `Inscrição confirmada: ${nome}, equipe!`;
    mensagem.classList.add("ok");
    campoNome.value = "";
    campoIdade.value = "";
  }
}

formulario.addEventListener("submit", inscrever);
```

Padrão de validação: **ler, limpar a mensagem anterior, testar os erros primeiro (`if` / `else if`), e deixar o caso certo no `else`.**

---

## 14. Vários elementos: querySelectorAll e laços

`querySelector` devolve só o primeiro. `querySelectorAll` devolve **todos**, numa lista. Cada item tem uma posição (índice) que começa em **0**.

```js
const livros = document.querySelectorAll(".livro");

console.log(livros.length);         // 4
console.log(livros[0].textContent); // o primeiro
console.log(livros[3].textContent); // o último (length - 1)
```

### O laço for

Laço repete um bloco de código sem copiar e colar. O `for` tem três partes:

```
for ( let i = 0 ; i < livros.length ; i++ ) { ... }
      início       condição            passo
```

- **início:** começa no índice 0.
- **condição:** repete enquanto for `true`.
- **passo:** soma 1 em `i` a cada volta.

```js
for (let i = 0; i < livros.length; i++) {
  livros[i].classList.add("destaque");
  console.log(i, livros[i].textContent);
}
```

### for...of (forma curta)

Percorre item por item, sem índice.

```js
for (const livro of livros) {
  livro.classList.add("destaque");
}
```

| | `for` clássico | `for...of` |
|---|---|---|
| Tem o índice `i` | sim | não |
| Quando usar | precisa da posição | só precisa do item |

### Padrão "desmarca todos, marca um"

```js
function marcarAtiva(posicao) {
  for (let i = 0; i < miniaturas.length; i++) {
    miniaturas[i].classList.remove("ativa");  // tira de todas
  }
  miniaturas[posicao].classList.add("ativa"); // coloca só em uma
}
```

---

## 15. Criar e remover elementos

Ordem obrigatória: **criar, preencher, colocar na página.**

| Método | O que faz |
|---|---|
| `document.createElement("li")` | cria um elemento (ainda fora da página) |
| `item.textContent = ...` | dá conteúdo a ele |
| `lista.append(item)` | coloca dentro de outro elemento, no final |
| `item.remove()` | tira da página |

```html
<input id="indicacao" type="text">
<button id="indicar">Indicar</button>
<ul id="indicacoes"></ul>
```

```js
const campo = document.getElementById("indicacao");
const botao = document.getElementById("indicar");
const lista = document.getElementById("indicacoes");

function indicar() {
  if (campo.value !== "") {
    const item = document.createElement("li"); // 1. criar
    item.textContent = campo.value;            // 2. preencher
    lista.append(item);                        // 3. colocar na página
    campo.value = "";                          // limpa o campo
  }
}

botao.addEventListener("click", indicar);
```

### Remover todos os itens

```js
function limparLista() {
  const itens = document.querySelectorAll("#indicacoes li");
  for (let i = 0; i < itens.length; i++) {
    itens[i].remove();
  }
}
```

### Contar itens

Como `querySelectorAll` consulta a página **no momento da chamada**, ele sempre reflete o estado atual:

```js
function atualizarContagem() {
  const total = document.querySelectorAll("#lista li").length;
  contagem.textContent = `${total} itens na lista`;
}
```

Chame `atualizarContagem()` depois de adicionar e depois de remover.

Por que `createElement` e não `lista.innerHTML += "<li>" + texto + "</li>"`? Porque o `innerHTML` interpretaria HTML digitado pelo usuário (inseguro) e recriaria todos os itens a cada vez.

---

## 16. Receitas prontas (padrões que se repetem)

**Modo escuro / noturno**

```js
function alternarTema() {
  document.body.classList.toggle("escuro");
}
botaoTema.addEventListener("click", alternarTema);
```

**Favoritar (liga e desliga no próprio botão)**

```js
btnFavorito.addEventListener("click", function () {
  btnFavorito.classList.toggle("favorito");
});
```

(Na disciplina, prefira funções com nome, como `alternarFavorito`.)

**Galeria com uma função de troca e várias chamadas curtas**

```js
function mostrar(caminho, nome) { /* troca src, alt e legenda */ }
function mostrarPraia() { mostrar("img/praia.png", "Praia"); marcarAtiva(0); }
mini.addEventListener("click", mostrarPraia);
```

**Validação de formulário**

```js
function enviar(evento) {
  evento.preventDefault();
  mensagem.classList.remove("ok", "erro");
  if (/* erro 1 */) { ...; mensagem.classList.add("erro"); }
  else if (/* erro 2 */) { ...; mensagem.classList.add("erro"); }
  else { ...; mensagem.classList.add("ok"); campo.value = ""; }
}
form.addEventListener("submit", enviar);
```

**Lista dinâmica com contador e limite**

```js
const LIMITE = 10;
if (produto === "") { aviso.textContent = "Digite o nome de um produto"; }
else if (total >= LIMITE) { aviso.textContent = "Lista cheia"; }
else { /* criar, preencher, append */ }
```

**Singular e plural com operador condicional**

```js
contagem.textContent = total === 1 ? "1 reserva" : `${total} reservas`;
```

(`condição ? valorSeVerdadeiro : valorSeFalso` é um `if` / `else` em uma linha.)

**Alterar todos os elementos de uma classe**

```js
const cartoes = document.querySelectorAll(".modelo");
for (const cartao of cartoes) {
  cartao.classList.remove("em-destaque");
}
```

---

## 17. Erros comuns

| Sintoma no Console (F12) | Causa provável | Solução |
|---|---|---|
| `Cannot read properties of null` | id ou classe errados, ou script sem `defer` | conferir o nome (sem `#` no `getElementById`) e o `defer` |
| `X is not defined` | nome da variável ou função escrito diferente | conferir maiúsculas e minúsculas |
| `X is not a function` | usou `getElementById` onde precisava de `querySelectorAll` (ou o contrário) | revisar o tipo do que foi selecionado |
| Nada acontece ao clicar | `alterarTema()` com parênteses no `addEventListener`, ou script não ligado | passar só o nome da função; conferir `<script src>` |
| Página recarrega ao enviar o formulário | faltou `evento.preventDefault()` | chamar na primeira linha da função |
| `"5" + 2` dá `"52"` | usou o `value` sem converter | `Number(campo.value)` |
| `style.background-color` dá erro | hífen não existe em nome de propriedade JS | `style.backgroundColor` |
| Classe não faz efeito | colocou o ponto no `classList.add(".ativa")` | `classList.add("ativa")`, sem ponto |
| Lista só remove alguns itens | selecionou antes de a lista mudar, ou seletor incompleto | selecionar dentro da função, com `"#lista li"` |
| Mensagem de erro continua depois do acerto | não removeu `ok` e `erro` antes de mostrar a nova | `classList.remove("ok", "erro")` no início |

Dica geral: `console.log(variavel)` para ver o que o JavaScript realmente tem em mãos.

---

## 18. Código antigo × jeito atual

| Antigo | Atual | Por quê |
|---|---|---|
| `var nome = "Ana"` | `let` / `const` | `var` tem regras confusas |
| `document.write("...")` | `textContent` / `innerHTML` | `write` pode apagar a página inteira |
| `<button onclick="f()">` | `addEventListener("click", f)` | mantém o HTML só com estrutura |
| `el.className = "fundo"` | `el.classList.add("fundo")` | `className` apaga as outras classes |
| `getElementsByClassName(...)` | `querySelectorAll(...)` | aceita qualquer seletor CSS |
| `"Olá, " + nome + "!"` | `` `Olá, ${nome}!` `` | mais fácil de ler |
| `if (idade == "18")` | `if (idade === 18)` | `==` converte os tipos e confunde |
| `lista.innerHTML += "<li>..."` | `createElement` + `append` | mais seguro com texto do usuário |
| `lista.appendChild(item)` | `lista.append(item)` | ainda funciona, mas `append` é mais simples |
| `prompt` / `alert` para tudo | formulário + `textContent` | não travam a página |

---

## 19. Mapa: onde cada conteúdo foi usado

| Conteúdo | Exercícios e atividades |
|---|---|
| `script` externo, `defer`, `console.log` | Aula 9 ex. 1; Passo Leve etapa 1 |
| `let` / `const` | Aula 9 ex. 1; todas as atividades (elementos em `const`) |
| `getElementById` / `querySelector` | Aula 9 ex. 2 a 5; Passo Leve; Pedal Livre |
| `textContent` × `innerHTML` | Aula 9 ex. 2; Passo Leve etapa 3 |
| `src` / `setAttribute` | Aula 9 ex. 3 e 5; Aula 11 ex. 4; Passo Leve etapa 2; Pedal Livre etapa 6 |
| `style` | Aula 9 ex. 3 e 4; Aula 11 ex. 3; Passo Leve etapa 4 |
| `classList` | Aula 9 ex. 3 a 5; Aula 11 ex. 1 a 4; todas as atividades |
| Funções e `addEventListener("click")` | Aula 9 ex. 4 e 5; Passo Leve etapas 2 a 5 |
| `mouseover` / `mouseout` | Passo Leve etapa 5 e desafio das miniaturas |
| Parâmetros | Aula 11 ex. 4; Pedal Livre etapa 6 (`mostrarDestaque`) |
| `return` | Aula 11 ex. 1 (`paraFahrenheit`); Pedal Livre etapa 8 (`calcularValor`) |
| `if` / `else if` / `else` | Aula 11 ex. 1 a 3 e 5; Pedal Livre etapa 8 |
| `value` e `Number()` | Aula 11 ex. 1 e 2; Pedal Livre etapa 8 |
| `submit` e `preventDefault` | Aula 11 ex. 2 e 5; Pedal Livre etapa 8 |
| `querySelectorAll` + `for` / `for...of` | Aula 11 ex. 3 a 5; Pedal Livre etapas 6, 7 e 9 |
| `createElement` / `append` / `remove` | Aula 11 ex. 5; Pedal Livre etapa 9 |
| `Math.random` / `Math.floor` | Aula 11 ex. 4 (Surpresa) |
| Template string | Aula 11 ex. 1, 2, 3; Pedal Livre etapa 8 e 9 |

### Onde está cada implementação

| Item | Arquivo |
|---|---|
| Atividade Pedal Livre (Flexbox + JS) | `pedal-livre/index.html`, `estilo.css`, `script.js` |
| Atividade Passo Leve | `Pasta-Inicial-Atividade-JavaScript/script.js` |
| Aula 9, exercícios 1 a 5 | `Exercicios-Aula-09-JavaScript-Alunos/ex*/script.js` |
| Aula 11, exercícios 1 a 5 | `Exercicios-Aula-11-JavaScript-Alunos/ex*/script.js` |

---

## Referências

- MDN, O que é JavaScript: https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/What_is_JavaScript
- MDN, Introdução ao DOM: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting
- MDN, Element.classList: https://developer.mozilla.org/pt-BR/docs/Web/API/Element/classList
- MDN, Event.preventDefault(): https://developer.mozilla.org/pt-BR/docs/Web/API/Event/preventDefault
- MDN, Element.append(): https://developer.mozilla.org/en-US/docs/Web/API/Element/append
- MDN, Conceitos básicos de Flexbox: https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_Flexible_Box_Layout/Conceitos_Basicos_do_Flexbox
- Slides: Aula 9 (HTML DOM e JavaScript) e Aula 11 (Decisões, Formulários e Listas), Prof. Pedro Bilar Montero
