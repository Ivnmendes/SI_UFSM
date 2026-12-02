# Manual do Jogador — Cofre Cromático (Módulo 7)

## Objetivo

Desbloquear o **Cofre Cromático** apresentando os **4 cartões de cores** na ordem correta exigida pela partida atual, utilizando o **número de série (SN)** da bomba e os botões físicos da placa.

---

## Controles e Interface

### Botões

* **Botão A (esquerdo — GPIO 0):** lê o próximo cartão com o sensor de cor ou, após um erro (`Strike`), limpa a tentativa e retorna à tela de leitura.
* **Botão B (direito — GPIO 35):** limpa os cartões já lidos quando há de 1 a 3 cartões na tela, ou **valida a sequência** quando os 4 cartões forem lidos.

### Cartões reconhecidos

| Código | Cor |
| --- | --- |
| **VM** | Vermelho |
| **AM** | Amarelo |
| **VD** | Verde |
| **AZ** | Azul |

---

## Como a Ordem Correta é Definida

A sequência alvo é calculada automaticamente a partir do **serial da bomba** (`jogo/serial`):

1. **Critério de ordenação (canal):** soma de todos os algarismos (`0–9`) do serial, módulo `4`:
* `0`: **Vermelho** normalizado
* `1`: **Verde** normalizado
* `2`: **Azul** normalizado
* `3`: **Intensidade** (`Clear`)


2. **Sentido (crescente ou decrescente):** definido pela paridade do **último algarismo numérico** do serial:
* **Par:** ordem **crescente** (do menor para o maior valor no critério escolhido).
* **Ímpar:** ordem **decrescente** (do maior para o menor valor no critério escolhido).



---

## Passo a Passo Durante a Partida

1. **Aguarde a liberação:**
* Se a tela mostrar **`MODULO TRAVADO`**, aguarde a Central ativar o turno do Módulo 7 (`jogo/modulo/ativo`).
* Se mostrar **`AGUARDANDO SERIAL`**, aguarde o envio do serial da bomba (`jogo/serial`).


2. **Leia os 4 cartões:**
* Posicione o cartão sobre o sensor **APDS-9960** e mantenha-o parado.
* Aperte o **Botão A** para registrar o cartão na próxima posição (`1` a `4`).
* Cada cor só pode entrar **uma única vez** na sequência. Se a leitura falhar, a cor não for reconhecida ou for repetida, a tela exibe o aviso e permite tentar novamente.
* Se precisar recomeçar antes dos 4 cartões, aperte o **Botão B** para limpar.


3. **Valide a sequência:**
* Com os 4 cartões exibidos na tela, aperte o **Botão B** para enviar a tentativa.


4. **Resultado:**
* **Acertou (`COFRE DESBLOQUEADO!`):** o módulo publica `SOLVED` e libera a dica do critério utilizado (`vermelho`, `verde`, `azul` ou `intensidade`).
* **Errou (`SENHA INCORRETA!`):** registra `Strike` (`ERROR`) e limpa a sequência; aperte o **Botão A** (ou **B**) para tentar novamente.



---

## Dicas Rápidas

* Mantenha o cartão **firme e alinhado** ao sensor durante a leitura para evitar falhas ou variação de leitura.
* Confira os 4 slots na tela antes de apertar o **Botão B** para validar.
