# Fishing Rush só conta com a linha na água — 19/12/2026

## Resumo
- O **Fishing Rush** (do Tubarão/Orca Dourada) agora dura **90 segundos de linha na água**.
- Enquanto o barco navega, lança ou recolhe a linha, o cronômetro do bônus **pausa**. Não dá mais para perder o bônus pegando o dourado com o barco andando.
- O próximo bônus dourado continua vindo só 5 minutos depois do fim do Fishing Rush.

## Detalhes
| O quê | Antes | Agora |
|---|---|---|
| Duração do Fishing Rush | 90 s corridos de jogo | 90 s contados só na espera pela mordida (fase "wait") |
| Navegando, lançando, fisgando, recolhendo | o tempo do bônus passava | o tempo do bônus para (o cronômetro na lateral fica parado) |
| Efeito | até 75% menos espera (50% com Isca especial) | igual |
| Intervalo até o próximo dourado | 5 min depois do fim | 5 min depois do fim (o fim agora pode ser mais tarde) |

- Teste (save novo, Rush ligado com o barco navegando): o cronômetro ficou em 90 → 86 → 77 s ao longo de
  dois lançamentos, só descendo nas esperas. As esperas caíram para 4 s e 9 s.
- Animal Rush e Maré dourada não mudam (as visitas dos bichos acontecem mesmo com o barco andando).
- Código: `fonte12/patches.py`.
