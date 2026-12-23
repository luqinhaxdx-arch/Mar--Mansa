# Entrar e sair do barco, testa limpa e peixe grande
- Data: 23/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: tirar o risco da testa, fazer o próximo passo (entrar e sair do barco com movimento) e mais esforço para peixe muito grande.

## O que foi feito
- Testa: o risco era mesmo a sombra do chapéu. Agora é um sombreado macio, sem linha.
- Entrar no barco: ele anda até a beira do cais, pula, o barco afunda e balança com o peso, ele senta, pega a vara, e o barco sai navegando até o ponto de pesca.
- Sair do barco: recolhe a linha, navega até o cais, dá a volta, encosta de lado, guarda a vara, levanta e pula para o cais. Sem tela preta.
- Apertar E de novo durante a viagem acelera.
- Funciona nos três barcos: Clássico, Farol e Chalana.
- Peixe grande: a cada quatro peixes vem um enorme. Ele joga o corpo para trás, treme, a vara verga mais, e a briga demora mais.
- Cais: tirada a corda do vão por onde ele pula, e o bote parado foi um metro para a frente, para o barco passar sem encostar.

## Como foi testado
- Três barcos, ida e volta, na velocidade normal e acelerada, medindo a distância até o cais e o bote. A primeira versão batia no bote; foi corrigida.
- Teclas ao acaso, com 43 embarques, em tempo limpo e tempestade: nenhum erro, ele nunca ficou preso.
- Viagem completa só pelo teclado, em tempo real.
- Câmera e personagem medidos quadro a quadro: nenhum salto nas trocas.
- Repetidos os testes de antes: 90 pescarias, passeios, pulos, sentar, rostos e botões.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora: a pé, Leve 4,31 / 4,82 ms e Ultra 5,82 / 5,87 ms; no barco, Ultra 6,17 / 6,92 ms com a ilha sendo preparada, e Leve cerca de 2 ms nos dois, depois do preparo.

## Pendências
- Logo depois de abrir a cena há uma travadinha de um quarto de segundo, com o barco parado, enquanto a ilha é preparada. Outra bem pequena acontece ao apertar E para sair do barco.
- De longe do cais, "Voltar ao barco" ainda é um atalho com a tela escurecendo.
- A manga da blusa ainda tem a borda serrilhada nos barcos Farol e Chalana.
- Só as Ilhas do Norte têm cais para descer. Sem som.
- Não testado: computador fraco, Edge, celular e controle nesta etapa.

## Próxima etapa sugerida
O dono definir os botões do controle, e depois ligar o som da cena (passos, água, vara e barco).
