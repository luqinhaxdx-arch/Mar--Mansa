# Mar na praia e farol sem porta
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: tirar a porta do farol; acabar com a borda dura do mar na ilha; ondas quebrando conforme o clima; bonito no Ultra e leve em PC fraco.

## O que foi feito
- Farol: sem porta, degraus e lanterna de entrada. No lugar, um banquinho de mirante, visto a pé.
- Beirada: a água fica rasa e transparente aos poucos, com a areia de verdade no fundo.
- Ondas: crescem, quebram, sobem na areia, recuam e deixam espuma e areia molhada.
- Clima: calmo tem ondinhas; agitado tem ondas quebrando e respingos; tempestade tem ondas maiores, mais seguidas e que sobem mais na praia.
- Pedras e estacas: espuma em volta e gotas a cada onda. O cais abriga o barco, então ali a onda é menor.
- A pé, o mar aberto também balança conforme o clima. Antes ficava parado visto da praia.
- Os respingos viraram gotas em todas as regiões; antes pareciam fumaça.
- Níveis: a onda completa aparece em todos. O Leve usa malha mais simples e não tem gotas.

## Como foi testado
- Calmo, agitado, tempestade, noite e entardecer; a mesma onda em momentos seguidos, sem salto.
- Rota a pé completa sem prender; 140 passeios ao acaso, nenhum dentro de parede ou no mar.
- 28 fotos sem erro. As outras regiões mudam só nas gotas.
- Viagem até a região vizinha em tempo real: pior quadro 33 ms, uma única vez. 41 cliques nos botões sem erro. Feito antes do último ajuste de peso.
- Tempo de cada quadro (Radeon RX 6650 XT, 1600x900; Leve em 1200x675), antes e agora:

| Nível | Praia na tempestade | Barco no mar agitado |
|---|---|---|
| Leve | 3,51 / 3,30 ms | 2,59 / 2,89 ms |
| Médio | 3,34 / 3,68 ms | 3,37 / 3,76 ms |
| Alto | 4,46 / 4,54 ms | 4,62 / 5,00 ms |
| Ultra | 4,99 / 5,21 ms | 5,42 / 5,83 ms |

## Pendências
- Só a enseada tem o mar novo. As outras ilhas recebem depois da aprovação.
- Não testado num PC fraco de verdade, no Edge nem no celular.
- O pescador ainda não reage à água nos pés (som, pegadas, respingo).
- Sem som de mar. As regras de pesca no mar agitado não foram mexidas.

## Save
- Nenhuma chave ou formato de save mudou.
