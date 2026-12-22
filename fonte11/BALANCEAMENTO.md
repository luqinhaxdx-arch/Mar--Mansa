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
| Velocidade do barco | Clássico ×1 · Farol ×1,3 (20/12/2026; antes ×1,1) · Vento favorável ×1,25 por cima |
| Mar | Mar Aberto ×1 · Ártico ×1,25 · Amazônia ×1,7 (20/12/2026; libera com 1.000 capturas + 40 espécies do Ártico, sem custo) |
| Visitas | `base × (1 + 12,5% × Amigo)` — Amigo vai até 8 (dobro) |
| Caixinha | `visitas da caixinha × (Farol ×4) × valor da visita` — 60, 100, 160, 250, 400, 650, 1.000 visitas (19/12/2026; antes 120 a 1.000) |
| Gold Fish | sorteio 15–50 × valor da visita × fator de visitas |
| Papagaio pet | 2 visitas de valor a cada 4 min |
| Baús e lendas ao vivo | valor antigo × valor da visita |
| Lendas da expedição | o maior entre 500/1000 e 3 h/6 h de renda |
| Pirata | passa a cada 2–4 min; leva 10% da pilha (no mínimo 1); o gato bloqueia; com o pirata na tela a caixinha tranca, só dá para espantá-lo (19/12/2026; antes 1 moeda ou 2% acima da metade) |
| Bônus dourados | Animal Rush = 10% de 1 h de renda em 1 min, direto na carteira; Fishing Rush = espera −75% e peixe ×2; Combo dourado: 2 bônus juntos ×5, 3 juntos ×10; cada bônus espera 5 min para repetir ele mesmo (19/12/2026) |
| Presente diário | dia 1: 10 min de renda · 2: Isca especial 15 min · 3: 20 min de renda + cor de pet · 4: Apito 15 min · 5: 1 h de renda + Pirata Dourado em até 5 min; pular um dia zera; 20 dias seguidos = fantasia exclusiva (19/12/2026) |
| Apito | visitas valem ×3 por 15 min (Etapa 4) |
| Peixe pescado | vai para a caixinha: comum 0,8 · incomum 1,6 · raro 5 · muito raro 14 · épico 40 · lendário 160 · mítico 800 · único 3.000 (× valor da visita; dobrado na Etapa 4); fisgada perfeita ×2, boa ×1,5, variante ×2 |
| Descoberta | espécie nova 5 · 8 · 15 · 30 · 60 · 150 · 400 · 1.000 moedas pela raridade; variante nova ×2; conquista 5 |
| Isca / Linha / Molinete | 8 / 5 / 5 níveis (isca −9% de espera por nível; linha até 80% menos escapes; molinete até 50% mais rápido na perfeita) |
| Itens | preço = o maior entre o preço base e ~10 min da sua renda, subindo 5% nas 5 primeiras compras e 10% depois |
| Combo (ativo) | cada fisgada perfeita seguida +10% nas moedas do peixe, até ×2 (10 seguidas); boa mantém; fisgada comum, escape ou 10 min parado zera |
| Caixa de gelo | infinita, libera com 500 peixes; +25% nas moedas do peixe por nível; preço 300 × 1,18ⁿ |
| Maré de principiante | primeiros 30 lançamentos: espera da mordida ×1/3; do 30 ao 100 volta aos poucos ao normal (`ritmo.py`) |
| Etapa 4 (`ritmo.py`) | espera média 100 s (32–168 s); visita vale 2 moedas; caixinha 120/180/250/350/500/700/1.000 visitas; nenhum escape nos primeiros 20; Isca I com 10 peixes, Molinete I com 20, Linha I com 25; Isca especial 2× mais rápida |
| Maré dourada | pegar todas as moedas de um Gold Fish: moedas de visitas, peixes e papagaio pet ×2 por 2 min |
| Farol / pets | Farol 3.500 · Cachorro 650 · Gato 1.000 · Papagaio 1.300 |

Preços: melhorias com fim sobem ~×1,7 por nível; o Petisco é infinito, preço ×1,2 por nível
(estilo Cookie Clicker: o efeito soma, o preço multiplica, então o crescimento desacelera
sozinho até chegar um barco ou mar novo que multiplica tudo).

## Relógio e lendas (`lendas.py`)
- Relógio do mar: um dia inteiro a cada 1 hora real (2,5 min por hora do jogo), igual para todos os jogadores. Segue o relógio de verdade: com o jogo fechado ele continua andando (conferido no Lote 2 a 5, 21/12/2026; código: `N()` no base, `Date.now() / 150000`).
  Ranking e datas do diário continuam no horário real.
- Espera por etapa (não mudou): Incomum 10–20 min · Rara 25–45 · Lendária 1–2 h · Mítica 3–5 h.
- Pista perdida: o círculo dourado volta em ~90 s (antes a espera inteira era sorteada de novo).
- Fisgada perfeita na região de qualquer lenda (Chuva de meteoros: Mar Aberto; Narval: qualquer mar): −3 min em qualquer espera, inclusive a reaparição, no máximo 30% de cada espera (19/12/2026).
- Etapa 3 (Investigação) pede uma tarefa: 1 peixe raro ou melhor (Navio, Meteoros, Cervo, Bússola, Raposa)
  ou 3 peixes à noite (as outras). A Travessia (narval) não tem tarefa.
- Aviso "Pista pronta" quando a lenda escolhida está esperando você na região dela.

## Como encaixar conteúdo novo
1. Barco novo (regra da Etapa 4): valor ×2 sobre o anterior e preço ~10× o anterior (planejado 250 mil, 2,5 mi, 25 mi).
   Cada barco libera mais níveis de Isca, Linha e Molinete; Petisco e Caixa de gelo seguem sem limite
   (simulação em `ANALISE-RITMO.md`: a melhor compra continua se pagando em ~8 h).
   - Barcos e itens caros também pedem uma coleção de peixes, não só moedas (trava contra o Combo dourado, 19/12/2026).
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
