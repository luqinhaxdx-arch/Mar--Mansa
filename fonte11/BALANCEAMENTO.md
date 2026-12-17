# Balanceamento do Maré Mansa

Regras da economia. Toda atualização nova (barco, mapa, item) entra por aqui.
As mudanças ficam em `fonte11/balanceamento.py`. O simulador está em `fonte11/simulador/`
(rode `node fonte11/simulador/report.js`).

## Números medidos no jogo (Etapa 1)
- Pesca: ~14,5 peixes por hora (sem Isca).
- Visitas que trazem moeda: ~45/h de dia, ~30/h de noite (à noite as gaivotas não vêm). Tempestade corta visitas.
- Gold Fish: ~4,5 por hora. Pirata: passa a cada 2 a 5 minutos.

## A regra central
**Renda dos bichos = visitas por hora × valor de cada visita.**

| Peça | Regra |
|---|---|
| Valor da visita | `(1 + 10% × Petisco) × barco × mar` |
| Barco | Clássico ×1 · Farol ×1,5 · *próximo barco ×2,25 (sugestão: ×1,5 por barco)* |
| Mar | Mar Aberto ×1 · Ártico ×1,25 · *próximo mar ×1,5* |
| Visitas | `base × (1 + 12,5% × Amigo)` — Amigo vai até 8 (dobro) |
| Caixinha | `visitas da caixinha × (Farol ×4) × valor da visita` — 25, 40, 60, 90, 130, 180, 250 visitas |
| Gold Fish | sorteio 15–50 × valor da visita × fator de visitas |
| Papagaio pet | 2 visitas de valor a cada 4 min |
| Baús e lendas ao vivo | valor antigo × valor da visita |
| Lendas da expedição | o maior entre 500/1000 e 3 h/6 h de renda |
| Pirata | só com a caixinha acima de 1/4; leva 5% da pilha; o gato bloqueia |
| Apito | visitas valem ×2 por 15 min |

Preços: melhorias com fim sobem ~×1,7 por nível; o Petisco é infinito, preço ×1,2 por nível
(estilo Cookie Clicker: o efeito soma, o preço multiplica, então o crescimento desacelera
sozinho até chegar um barco ou mar novo que multiplica tudo).

## Como encaixar conteúdo novo
1. Barco novo: um multiplicador de valor (×1,5 sobre o anterior) e de caixinha; preço ≈ 2–3 dias de renda de quem está monitorando.
2. Mar novo: um multiplicador de valor (×1,25 a ×1,5) e requisito de peixes/lendas.
3. Rode o simulador com os três perfis (Ativo, Monitorando, AFK) e confira:
   pets/barco não chegam mais rápido que hoje; sempre há algo para comprar; Ativo rende
   ~1,3× Monitorando e ~3× AFK por hora.

## Saves
Nada é devolvido ou cobrado. Na Etapa 1: Amigo 1/2/3/4 virou 1/2/4/6; Caixinha manteve o nível;
quem tinha o máximo antigo mantém as conquistas "No capricho"/"Queridinho do mar".

## Próximas etapas
- Etapa 2: pesca (Isca, Linha, Molinete, itens de pesca, moedas por descoberta pela raridade).
- Etapa 3: combos (ativo) e fim de jogo.
