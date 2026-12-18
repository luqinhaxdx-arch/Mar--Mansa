# Balanceamento do Maré Mansa

Regras da economia. Toda atualização nova (barco, mapa, item) entra por aqui.
As mudanças ficam em `fonte11/balanceamento.py`. O simulador está em `fonte11/simulador/`
(rode `node fonte11/simulador/report.js`).

## Números medidos no jogo (Etapa 1)
- Pesca: ~14,5 peixes por hora (sem Isca).
- Visitas que trazem moeda: ~45/h de dia, ~30/h de noite (à noite as gaivotas não vêm). Tempestade corta visitas.
- Gold Fish: ~4,5 por hora. Pirata: passa a cada 2 a 5 minutos.

## A regra central
**Renda = (visitas por hora + peixes por hora × 1,24 × Caixa de gelo) × valor de cada visita.**

(1,24 = média de moedas por peixe, contando raridade e fisgada; a Isca e a Linha aumentam os peixes por hora.)

| Peça | Regra |
|---|---|
| Valor da visita | `(1 + 10% × Petisco) × barco × mar × coleção` |
| Coleção | +0,3% de renda por espécie descoberta (257 espécies = +77%); mares novos com espécies novas aumentam sozinhos |
| Barco | Clássico ×1 · Farol ×1,5 · *próximo barco ×2,25 (sugestão: ×1,5 por barco)* |
| Mar | Mar Aberto ×1 · Ártico ×1,25 · *próximo mar ×1,5* |
| Visitas | `base × (1 + 12,5% × Amigo)` — Amigo vai até 8 (dobro) |
| Caixinha | `visitas da caixinha × (Farol ×4) × valor da visita` — 25, 40, 60, 90, 130, 180, 250 visitas |
| Gold Fish | sorteio 15–50 × valor da visita × fator de visitas |
| Papagaio pet | 2 visitas de valor a cada 4 min |
| Baús e lendas ao vivo | valor antigo × valor da visita |
| Lendas da expedição | o maior entre 500/1000 e 3 h/6 h de renda |
| Pirata | passa a cada 2–5 min; leva 1 moeda, ou 5% da pilha com a caixinha acima de 1/4; o gato bloqueia |
| Apito | visitas valem ×2 por 15 min |
| Peixe pescado | vai para a caixinha: comum 0,4 · incomum 0,8 · raro 2,5 · muito raro 7 · épico 20 · lendário 80 · mítico 400 · único 1.500 (× valor da visita); fisgada perfeita ×2, boa ×1,5, variante ×2 |
| Descoberta | espécie nova 5 · 8 · 15 · 30 · 60 · 150 · 400 · 1.000 moedas pela raridade; variante nova ×2; conquista 5 |
| Isca / Linha / Molinete | 8 / 5 / 5 níveis (isca −7% de espera por nível; linha até 80% menos escapes; molinete até 50% mais rápido na perfeita) |
| Itens | preço = o maior entre o preço base e ~10 min da sua renda, subindo 5% nas 5 primeiras compras e 10% depois |
| Combo (ativo) | cada fisgada perfeita seguida +10% nas moedas do peixe, até ×2 (10 seguidas); boa mantém; fisgada comum, escape ou 10 min parado zera |
| Caixa de gelo | infinita, libera com 500 peixes; +25% nas moedas do peixe por nível; preço 300 × 1,18ⁿ |
| Maré de principiante | primeiros 30 lançamentos: espera da mordida ×1/3; do 30 ao 100 volta aos poucos ao normal (`ritmo.py`) |
| Farol / pets | Farol 3.500 · Cachorro 650 · Gato 1.000 · Papagaio 1.300 |

Preços: melhorias com fim sobem ~×1,7 por nível; o Petisco é infinito, preço ×1,2 por nível
(estilo Cookie Clicker: o efeito soma, o preço multiplica, então o crescimento desacelera
sozinho até chegar um barco ou mar novo que multiplica tudo).

## Relógio e lendas (`lendas.py`)
- Relógio do mar: um dia inteiro a cada 1 hora real (2,5 min por hora do jogo), igual para todos os jogadores.
  Ranking e datas do diário continuam no horário real.
- Espera por etapa (não mudou): Incomum 10–20 min · Rara 25–45 · Lendária 1–2 h · Mítica 3–5 h.
- Pista perdida: o círculo dourado volta em ~90 s (antes a espera inteira era sorteada de novo).
- Fisgada perfeita na região da lenda escolhida: −3 min na espera da etapa, no máximo 30% dela.
- Etapa 3 (Investigação) pede uma tarefa: 1 peixe raro ou melhor (Navio, Meteoros, Cervo, Bússola, Raposa)
  ou 3 peixes à noite (as outras). A Travessia (narval) não tem tarefa.
- Aviso "Pista pronta" quando a lenda escolhida está esperando você na região dela.

## Como encaixar conteúdo novo
1. Barco novo: um multiplicador de valor (×1,5 sobre o anterior) e de caixinha; preço ≈ 2–3 dias de renda de quem está monitorando.
2. Mar novo: um multiplicador de valor (×1,25 a ×1,5) e requisito de peixes/lendas.
3. Rode o simulador com os três perfis (Ativo, Monitorando, AFK) e confira:
   pets/barco não chegam mais rápido que hoje; sempre há algo para comprar; Ativo rende
   ~1,3× Monitorando e ~3× AFK por hora.

## Saves
Nada é devolvido ou cobrado. Na Etapa 1: Amigo 1/2/3/4 virou 1/2/4/6; Caixinha manteve o nível;
quem tinha o máximo antigo mantém as conquistas "No capricho"/"Queridinho do mar".
Na Etapa 2: Isca, Linha e Molinete mantêm o nível (agora com mais níveis acima); quem tinha o máximo antigo
(Isca 5, Linha 3, Molinete 3) continua contando como "maximizado" nas conquistas.

## Próximas etapas
- Etapa 2: pesca — feita.
- Etapa 3: combos e fim de jogo — feita.
- Lendas: feitas (relógio próprio, pista que volta, tarefas). A rever com o jogo real;
  papel dos pets por fase (papagaio forte no começo, gato cresce no fim, já que o pirata leva 5% de pilhas grandes).
