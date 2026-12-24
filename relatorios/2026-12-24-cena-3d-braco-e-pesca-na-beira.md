# Relatório: braço no barco e pesca só na beira

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: o braço no barco com a mesma proporção de terra, e nada de pescar em cima do cais.

## O que foi feito
- **Braço no barco:** no modelo do jogo a vara ficava longe do corpo, e o antebraço esquerdo tinha mais que o dobro do tamanho do de terra. A vara chegou mais perto e os dois braços foram refeitos com as medidas de terra, nos três barcos.
- **Manga e camisa:** a manga ficou de um tom só, com o punho dobrado igual ao de terra. Sumiram a emenda rasgada da manga e a barra rasgada da camisa no Farol e na Chalana.
- **Lançamento no barco:** com a vara mais perto, ela passava por dentro do rosto. Agora, quando vai para trás, abre para o lado e passa livre do rosto e do chapéu.
- **Pesca só na beira:** em cima do cais, da rampa e da varanda ele não pega a vara nem lança, e aparece "No cais não dá para pescar. Vá até a beira da ilha". Se subir no cais com a vara na mão, ele guarda sozinho. Longe da água também não pega a vara. No barco nada mudou.

## Como foi testado
- Distância da vara ao rosto, à barba e à aba medida em todos os momentos da pesca, em mar agitado: não encosta em nenhum. Na versão antiga já encostava um pouco no lançamento.
- 72 pontos do cais e da rampa: em nenhum ele pega a vara. Na areia ele pega, lança, fisga e guarda o peixe.
- Chegar, descer, voltar e navegar nos três barcos, e botões ao acaso: nenhum erro.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora: a pé, Leve 4,76 / 3,55 ms e Ultra 5,84 / 5,92 ms; no barco, Leve 2,80 / 2,78 ms e Ultra 6,21 / 6,09 ms.

## Regra guardada
A luz dourada da vaga passa a ser a marca padrão de todo ponto no mar com missão ou parada de barco.

## Pendências
- Falta o dono ver o braço e o lançamento em movimento.
- O tremor das ondas ainda espera a confirmação dele.
- Continua a travadinha de cerca de um quarto de segundo, uns seis segundos depois de abrir.
- A mochila esvazia ao fechar a cena. Sem som. No celular não há direção pelo toque.
- Não testado: controle de verdade, computador fraco, Edge e celular.

## Próxima etapa sugerida
Interior da casa, depois que o dono explicar como quer.
