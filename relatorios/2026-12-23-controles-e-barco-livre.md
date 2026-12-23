# Relatório: controles e barco livre

- Data: 23/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: os botões do controle do jeito dele, o barco dirigido pelo jogador e a pesca manual e automática.

## O que foi feito
- Barco livre: RT acelera, LT freia e, parado, dá ré. O analógico esquerdo vira e o direito gira a câmera. O rastro faz a curva junto.
- O barco bate e desliza nas ilhas, pedras, cais e veleiros das 12 regiões.
- Pesca manual no X: lança, um anel fecha em volta da boia e o X na hora certa dá "Fisgada perfeita", com os mesmos tempos do jogo de hoje. Demorou, o peixe escapa.
- Pesca automática no B, no barco e na ilha. Ela fisga sozinha, sem dar fisgada perfeita.
- Peixes com nome, peso e raridade do jogo, conforme a região.
- Y abre a mochila, Select o mapa e Start a pausa. Os menus funcionam só com o controle.
- Descer no cais: chegando perto aparece o convite, e o barco encosta sozinho. Na saída, ele se afasta do cais e devolve o comando.
- A tela ficou mais limpa: hora e clima, gráficos, trocar barco, tela cheia e rosto foram para a pausa.
- Pedras vistas de perto: as rachaduras estavam em degraus; agora saem lisas.

## Decidido por necessidade
- A faz a ação da tela (descer, entrar, sentar, pegar) e, sem ação, pula. Correr ficou no RT ou apertando o analógico esquerdo. LB pega e guarda a vara.
- No teclado, B agora liga a pesca automática. Trocar de barco passou para a pausa.

## Como foi testado
- Controle simulado por programa. Nenhum controle de verdade foi usado nesta etapa.
- Batidas ao acaso nas 12 regiões: o barco não entrou em nada.
- 16 viagens pelo mapa saindo de lugares e rumos variados: 15 chegaram; na outra, o destino era a própria região.
- Passeio completo nos três barcos: dirigir, encostar, descer, andar, voltar, sair e pescar.
- Botões ao acaso no barco e a pé: nenhum erro.
- Pesca na ilha manual e automática, os três bancos, mochila, mapa e pausa.
- Navegação em tempestade, neblina, mar agitado, noite e entardecer, por fotos.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora: a pé, Leve 4,27 / 4,67 ms e Ultra 5,77 / 5,78 ms; no barco, Leve 3,93 / 2,81 ms e Ultra 6,81 / 6,17 ms.
- Dirigindo em tempo real no Ultra: apareceu uma travadinha quando uma ilha nova entrava no reflexo da água. Foi corrigida e não voltou.

## Pendências
- Falta o dono testar com o controle dele. O modo para controle genérico também não foi testado com aparelho.
- Em alguns pontos perto do cais, com o barco virado para um lado ruim, o convite para descer não aparece até mudar de posição.
- Continua a travadinha de cerca de um quarto de segundo, uns seis segundos depois de abrir.
- A mochila esvazia ao fechar a cena. Sem som.
- No celular não há como dirigir o barco pelo toque.
- A manga da blusa ainda tem a borda serrilhada nos barcos Farol e Chalana.
- Não testado: computador fraco, Edge e celular.

## Próxima etapa sugerida
Som da cena: motor, água, vara, peixe, passos e vento.
