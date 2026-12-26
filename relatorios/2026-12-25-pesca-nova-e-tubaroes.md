# Pesca nova e os três primeiros tubarões

No ramo `visual/cena-3d`. O jogo publicado não mudou.

## O que mudou
- **Manchas no mar:** cada região tem seis lugares bons de pesca. Cardume tem espuma e gaivotas em cima, água funda é um azul mais escuro, e pedras têm algas boiando. Elas mudam de lugar a cada 6 horas do jogo.
- **Lugar, hora e clima:** cada peixe tem os seus. Os comuns saem em qualquer canto. Os raros mais difíceis só saem na mancha, na hora e no clima certos. Na mancha o peixe também morde mais rápido.
- **Neblina:** agora aparece em alguns dias, de manhã, no fim da tarde ou à noite, porque alguns raros dependem dela.
- **Escolher o peixe:** botão na pausa, só na versão de teste, para pescar o que quiser sem depender da sorte.
- **Três tubarões:** lixa (Ilhas do Norte), branco (Ilhas do Sul) e martelo (Baía dos Faróis), com modelo próprio, tamanho de verdade e silhueta própria na água.
- **Nado ao lado do barco:** depois de girar no ar, o tubarão volta para a água e acompanha o barco. Até três aparecem ao mesmo tempo. Parado, eles dão voltas por perto, do lado do mar aberto.
- **Plano:** a lista dos 168 peixes e 18 tubarões está em `planos/peixes-186.md`.

## Testado
- Briga, giro no ar e volta para a água com os três tubarões.
- Nado ao lado do barco parado, devagar e rápido; atracar com os três barcos; vender; salvar e abrir de novo.
- Manchas de perto e de longe em cinco regiões, de dia, no fim da tarde e à noite, no Alto e no Leve.
- Sorteio conferido por conta: na mancha, na hora e no clima certos, o peixe raro sai entre 1 em 5 e 1 em 13 tentativas.
- Tempo por quadro (1600x900, Ultra): barco 6,47 ms; com três tubarões 6,29 ms; dentro do cardume 6,38 ms; Enseada das Velas 6,15 e 6,84 ms.
- Bateria completa, 42 grupos, sem erro de código. Um teste da câmera da casa estourou o tempo porque o computador estava ocupado com outro teste; repetido sozinho, passou.
- Pesca na praia: funciona, e nenhum tubarão sai a pé.

## Não testado
Controle de verdade, computador fraco, Edge e celular.

## Falta
- O tubarão ainda não cabe no aquário: só pode ser vendido ou ficar nadando ao lado do barco. O aquário dele é a próxima etapa.
- Os peixes das outras 11 regiões ainda usam os corpos antigos.
