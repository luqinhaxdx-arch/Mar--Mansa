# Maré de principiante — 18/12/2026

## Resumo
- Em um save novo, os **primeiros 30 peixes mordem 3× mais rápido**.
- Do peixe 30 ao 100 a espera volta aos poucos ao normal. A partir do peixe 100 nada muda.
- A viagem do barco, a fisgada e o recolher da linha continuam iguais (o barco continua sendo melhorado pelo Farol).
- Saves que já passaram de 100 lançamentos não sentem diferença.

## Detalhes
- A espera pela mordida (sorteada entre 45 e 240 s, média 142,5 s) é multiplicada por:

  | Lançamentos no save | Espera |
  |---|---|
  | 0 a 29 | 1/3 (média ~48 s) |
  | 30 a 99 | sobe em linha reta de 1/3 até 1 |
  | 100 ou mais | normal |

- Conta os lançamentos do save (o mesmo número usado para sortear cada peixe), então o resultado é
  igual no celular e no PC e não muda se o jogo for recarregado.
- A Isca continua valendo por cima (−7% de espera por nível).
- Medido no jogo real com save zerado (tempo acelerado no navegador), jogador AFK coletando a cada 30 min:

  | Tempo de jogo | Peixes antes | Peixes agora | Moedas ganhas antes | Moedas ganhas agora |
  |---|---|---|---|---|
  | 30 min | 7 | 12 | 45 | 222 |
  | 1 h | 15 | 26 | 82 | 320 |
  | 2 h | 29 | 48 | 212 | 448 |

  (As moedas sobem junto porque espécie nova paga descoberta.)

Arquivo: `fonte11/ritmo.py`.
