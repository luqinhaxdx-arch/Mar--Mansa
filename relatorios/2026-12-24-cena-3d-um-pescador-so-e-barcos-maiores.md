# Cena 3D: um pescador só e barcos maiores

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: o mesmo boneco em tudo, a calça sem a faixa quebrada, o Farol e a Chalana maiores (usando a porta da casa como medida) e a marca e a distância do cais acompanhando o tamanho.

## O que foi feito
- **Um pescador só:** o boneco da ilha agora é o mesmo que senta, pesca, entra na cabine e navega. Não existe mais troca de modelo.
- **Calça:** a faixa que saía para fora era do boneco antigo e sumiu com ele.
- **Farol e Chalana maiores:** a porta dos dois ficou da altura da porta da casa, e ele passa com folga dos lados e em cima. A ordem é Clássico, Farol, Chalana. O pescador, a vara e o banquinho não cresceram.
- **Marca no cais:** cresce com cada barco e se ajusta a ele quando para. A distância até o cais também cresce.
- **Defeito antigo achado:** a marca e os barcos paravam um pouco tortos em relação ao cais. Agora ficam paralelos.
- **Subir nos barcos grandes:** ele cai na beirada, dá uns passos no convés e senta. Na saída faz o caminho de volta.
- **Câmera:** afasta mais nos barcos grandes e não entra na cabine quando eles estão no cais.

## Como foi testado
- Distância do casco até o cais medida na chegada e na saída, nos três barcos e nos dois sentidos: parado, o casco fica sempre afastado do cais, com a mesma folga dos dois lados.
- Chegada pilotada pelo controle simulado, de três lados, nos três barcos: atraca, desce, volta e navega.
- Subida e descida medidas quadro a quadro. Isso achou um pulinho dos pés na hora de sentar, já corrigido.
- A vara não encosta no rosto em nenhum momento da pesca, nos três barcos.
- Botões ao acaso no Farol, na Chalana e a pé: nenhum erro. A pesca continua proibida no cais e liberada na beira.
- Fotos de dia, à noite e na tempestade, pescando, navegando, entrando na cabine e trocando de barco.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora: a pé, Leve 4,87 / 4,96 ms e Ultra 6,97 / 6,14 ms; Clássico, Leve 4,06 / 3,93 ms e Ultra 6,45 / 6,58 ms; Farol, Ultra 6,77 / 7,65 ms; Chalana, Ultra 7,04 / 7,54 ms. Os barcos grandes ficaram um pouco mais pesados.

## Pendências
- Falta o dono ver em movimento, principalmente ele andando no convés e entrando na cabine.
- Se o barco chegar já encostado e atravessado no cais, a ponta passa por cima da beirada até a manobra endireitar.
- Continua a travadinha de cerca de um quarto de segundo, uns seis segundos depois de abrir.
- A mochila esvazia ao fechar a cena. Sem som. No celular não há direção pelo toque.
- Não testado: controle de verdade, computador fraco, Edge e celular.

## Fotos
`cena-3d/fotos/barcos-maiores/`

## Próxima etapa sugerida
Interior da casa, depois que o dono explicar como quer.
