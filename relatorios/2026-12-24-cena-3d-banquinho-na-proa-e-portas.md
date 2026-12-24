# Cena 3D: banquinho na proa e portas dos barcos

- Data: 24/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: o banquinho do Farol e da Chalana mais perto da beirada, porque o peixe passava por dentro do barco; tirar a sobra na lateral da porta do Farol; a porta da Chalana abrir para fora.

## O que foi feito
- **Banquinho na proa:** nos dois barcos ele foi para a frente, junto da grade. A ponta da vara agora fica além da proa, então a linha e o peixe sobem por fora do barco.
- **Arrumação da proa:** o suporte da vara foi junto com o banquinho. No Farol, a almofada vermelha que ficava no lugar virou banco encostado na cabine. Na Chalana, o rolo de corda foi um pouco mais para a frente.
- **Alçapão:** era reto num convés inclinado e uma ponta afundava na madeira. Agora acompanha o convés e fica fechado durante a pesca, porque está atrás dele.
- **Porta do Farol:** era de correr e ficava pendurada longe da parede; essa era a sobra. Agora encaixa no batente e abre para fora, com dobradiça.
- **Porta da Chalana:** abre para fora. As duas portas ganharam desenho também no lado de dentro.
- **Caminho no convés:** ele levanta, contorna o banquinho, vai pelo lado e entra na cabine. Na chegada e na saída pelo cais, anda da beirada até o banco sem atravessar nada.
- **Câmera na Chalana:** ao cair no convés, a cabine tapava a tela. Corrigido.

## Como foi testado
- Caminho do peixe e da linha medido durante o lançamento, a puxada e a hora de mostrar o peixe, nos três barcos: da água até ser mostrado, o peixe fica do lado de fora da grade.
- Câmera conferida em todos os quadros da subida e da descida do Farol e da Chalana, dos dois lados: a cabine não tapa o pescador.
- Subida e descida medidas quadro a quadro, sem salto novo.
- Vara longe do rosto em toda a pesca, nos três barcos.
- Folga até o cais igual à de antes. Chegada pilotada pelo controle simulado, de três lados, nos três barcos: atraca, desce, volta e navega.
- Botões ao acaso no Farol, na Chalana e a pé: nenhum erro. Pesca proibida no cais e liberada na beira.
- Tempo de cada quadro no Ultra (Radeon RX 6650 XT), antes e agora, medido duas vezes: Farol 7,32 / 7,53 e 7,32 / 7,44 ms; Chalana 7,68 / 7,85 e 7,78 / 7,85 ms. Quase igual.

## Pendências
- Falta o dono ver em movimento.
- Com o peixe já guardado, a vara volta para trás e a boia balança por cima do convés por um instante.
- Se o barco chegar já encostado e atravessado no cais, a ponta passa por cima da beirada até a manobra endireitar.
- Continua a travadinha de cerca de um quarto de segundo, uns seis segundos depois de abrir.
- A mochila esvazia ao fechar a cena. Sem som. No celular não há direção pelo toque.
- Não testado: controle de verdade, computador fraco, Edge e celular.

## Fotos
`cena-3d/fotos/banquinho-na-proa/`

## Próxima etapa sugerida
Interior da casa, depois que o dono explicar como quer.
