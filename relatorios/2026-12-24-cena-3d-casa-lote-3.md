# Cena 3D: casa, lote 3 (dormir, roupas, armário, cadeira) e a rotina do pescador

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: o lote 3 do plano da casa e uma rotina calma (fazer café, comer uma fruta), com o copinho saindo da cozinha e indo para o barco.

## O que foi feito
- **Café:** pega a caneca no gancho, acende o fogão, espera uns segundos, serve e toma. Um bule dá três canecas. A caneca vazia volta para o gancho.
- **Onde tomar:** em pé, no sofá, na varanda, na praia ou no barco. Quieto, ele toma sozinho de vez em quando.
- **No barco:** a caneca que ficava lá sozinha saiu. Só tem café se ele levar; aí ela fica ao lado do banco. Vale para os três barcos e para as frutas.
- **Frutas:** maçã no caixote da pia e banana na mesa. Mudam de forma a cada mordida.
- **Cama:** mostra a hora de agora e a de acordar, pula 12 horas e não dá moedas.
- **Guarda-roupa:** abre as portas e tem cinco roupas, trocadas na hora: Pescador, Marinheiro, Capa de chuva, Fim de tarde e Mata do norte.
- **Armário da cozinha:** a tela está pronta, com lugares vazios para melhorias e viagem.
- **Cadeira de praia:** está escondida na casa. Achada, fica na mochila, abre em lugar plano e deixa pescar sentado na beira.
- **Expressões:** olhos fechados sorrindo no gole, bigode mexendo ao mastigar, sono na cama.
- Tudo fica guardado ao fechar o jogo: roupa, cadeira, bule e o que está na mão ou no barco. A cadeira aberta volta para a mochila.

Nenhum botão mudou. Tudo usa a ação da tela (A no controle, E no teclado) ou a mochila.

## Como foi testado
- Três rodadas completas de café, da caneca no gancho até devolver.
- Apertar botões e andar no meio de cada movimento: nada travou nem sumiu.
- Dormir, desistir de dormir, acordar e andar.
- Embarcar com café nos três barcos: a caneca não some em nenhum momento.
- Cadeira aberta em seis pontos da casa e na praia; sentar, levantar, pescar e guardar.
- Fechar e abrir o jogo mantém tudo; guardado estragado não trava.
- Dois passeios ao acaso apertando de tudo dentro da casa: sem erro e sem ficar preso.
- Testes antigos de câmera, porta, pesca, cais, conchas e salvamento repetidos.
- Peso, em milésimos de segundo por quadro:

| Lugar | Antes | Agora |
|---|---|---|
| Mar, no Ultra | 7,47 | 7,48 a 7,57 |
| Ilha, no Ultra | 5,98 | 5,92 a 5,97 |
| Casa, no Ultra | 6,12 | 6,15 |
| Casa, no Leve | 3,32 | 3,14 a 3,24 |

## Pendências
- No controle, com café ou fruta na mão, o A toma ou morde em vez de pular. No teclado, o pulo continua no espaço.
- Com algo na mão ele não cata conchas; precisa terminar antes.
- Dormir apaga o café do bule e o que estava na mão.
- O armário ainda não guarda nada.
- A cadeira tem uma aparência só; as outras ficam para depois.
- Sem som, como o resto da cena.
- Não testado em controle de verdade nem em PC fraco.

## Fotos
`cena-3d/fotos/casa-lote-3/`

## Próxima etapa sugerida
Lote 4 da casa: porão e aquário.
