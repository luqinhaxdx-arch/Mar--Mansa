# Escala da enseada para andar a pé
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: deixar a enseada no tamanho do personagem, porque no futuro ele anda a pé e entra na casinha. Portas com folga na largura e na altura, pensando em skins e chapéus maiores.

## O que foi feito
- A enseada inteira ficou quase duas vezes maior e foi para mais longe na mesma medida; a vista do barco continua quase igual.
- Porta da casinha: vão de 2,5 por 4,4. Porta do farol: 2,4 por 4,4. O pescador em pé tem cerca de 3,1, com chapéu de 1,6.
- Casinha mais larga e mais alta, varanda e escada mais largas. Cais com 4 de largura.
- Os dois barquinhos ficaram do tamanho do barco dele.
- `?regua` no endereço mostra bonecos em pé para conferir a medida.
- Duas ilhotas do lado direito saíram, porque ficariam em cima das ilhas da região vizinha.
- Uma montanha dos Recifes do Norte mudou de lugar, porque encostava no braço esquerdo da enseada.

## Como foi testado
- Boneco de 3,1 no cais e na praia; boneco de 3,6 com chapéu de 2,1 nas duas portas: cabe com folga.
- Chrome, 28 fotos: 12 regiões, horas, climas, três barcos e quatro níveis. Sem erro no console. As outras 11 regiões estão iguais na vista normal.
- Todos os botões clicados, sem erro. Viagem de 15 segundos no Ultra sem engasgo.
- Tempo de cada quadro neste PC (Radeon RX 6650 XT, 1600x900): Leve 2,50 ms (1200x675), Médio 3,33, Alto 5,45, Ultra 5,59.

## Pendências
- A altura do pescador em pé é estimativa: hoje ele só existe sentado. O corpo em pé e a caminhada ainda precisam ser feitos.
- As portas ainda não abrem e não há interior.
- Subida do morro, colisão e câmera a pé só dá para conferir no teste de andar.
- Não testado no notebook, no Edge, no celular nem em tela cheia.

## Save
- Nenhuma chave ou formato de save mudou.
