# Colisão, chuva que bate, roupa molhada e pegadas
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: o pé não atravessar as pedras da trilha, a corda do farol nem outros objetos; chuva com contato; bota que molha no mar e deixa pegada; roupa que molha na chuva e seca depois. O mar na praia foi aprovado.

## O que foi feito
- Causa da colisão: o mapa ignorava tudo que tinha menos de meio metro de altura, na ilha inteira.
- Pedras da trilha e miúdos baixos: ele pisa em cima. Corda, galochas e pedras maiores: ele desvia.
- Cada pé acha o próprio chão e inclina com ele, na pedra e na ladeira.
- Chuva: para no telhado, guarda-sol, árvores, cais, barco, chão e pescador, com pingo e anel onde bate. A pé, há mais chuva perto dele.
- Chão molhado escurece e seca depois. Embaixo do guarda-sol e da varanda continua seco.
- Roupa: molha em manchas em uns 7 segundos de tempestade e seca em uns 24 com sol, mais devagar à noite. Coberto, ele não molha. A pele só brilha, não muda de cor.
- Bota: molha até onde a água chegou. A pegada molhada dura uns 9 segundos; a marca na areia, uns 24. A onda apaga.
- Respingo quando pisa na água.
- No barquinho aberto o pescador também se molha. Nos barcos de cabine, não.

## Como foi testado
- Rota completa a pé sem prender; 140 passeios ao acaso, nenhum dentro de parede ou no mar.
- Na primeira versão, uma pedra inclinada perto do farol prendia a descida. Corrigido.
- Água no pé conferida com a tela no mar calmo e no agitado; onda apagando pegada; roupa molhando e secando em tempo real.
- 28 fotos sem erro; sem chuva, as outras regiões ficaram iguais. 41 cliques nos botões sem erro.
- Começo da chuva e caminhada na tempestade em tempo real: pior quadro 31 ms, uma vez.
- Tempo de cada quadro (Radeon RX 6650 XT, 1600x900; Leve em 1200x675), antes e agora:

| Nível | A pé, tempestade | A pé, céu limpo | Barco, tempestade |
|---|---|---|---|
| Leve | 3,10 / 3,47 ms | 3,87 / 3,44 ms | 3,05 / 3,24 ms |
| Médio | 3,88 / 4,27 ms | 3,40 / 3,60 ms | 4,15 / 4,51 ms |
| Alto | 4,97 / 5,19 ms | 4,67 / 4,75 ms | 5,41 / 5,83 ms |
| Ultra | 6,02 / 6,35 ms | 5,54 / 5,70 ms | 6,28 / 6,46 ms |

## Pendências
- Mato e flores continuam se deitando quando ele passa; não são obstáculo.
- As roupas do varal escurecem junto com o chão, de leve; não têm as manchas da roupa dele.
- Sem som de chuva, passo ou água.
- Não testado num PC fraco de verdade, no Edge, no celular nem com controle.

## Save
- Nenhuma chave ou formato de save mudou.
