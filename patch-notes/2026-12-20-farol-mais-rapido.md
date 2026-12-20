# Farol mais rápido (20/12/2026)

## Resumo

- O barco **Farol** agora navega **1,3 vez** mais rápido que o Barquinho clássico. Antes era só 1,1 vez, quase não dava para notar.
- Vale para as viagens entre pontos de pesca e para a travessia até o Ártico (e, no futuro, até a Amazônia).
- O cartão do barco na loja agora mostra "Velocidade ×1,3".

## Detalhes

| | Clássico | Farol antes (×1,1) | Farol agora (×1,3) |
|---|---|---|---|
| Troca de ponto de pesca | 20 a 90 s | 18 a 82 s | 15 a 69 s |
| Travessia Mar Aberto → Ártico | 4,3 a 10,8 min | 3,9 a 9,8 min | 3,3 a 8,3 min |

- O Vento favorável continua somando: Farol com vento = 1,3 × 1,25 = 1,6 vez o Clássico.
- Efeito na renda: como a troca de ponto fica mais curta, o Farol pesca um pouco mais por hora. Estimativa: cerca de 1 peixe a mais a cada 20 no fim do jogo e 1 a mais a cada 11 no começo da partida. As visitas dos animais não mudam.
- Código: `_e(fast, wind)` em `fonte12/patches.py` (fator do Farol de 1.1 para 1.3). Textos: guia do Farol ("navega 30% mais rápido") e cartão do barco.

## Bastidores (não muda o jogo ainda)

- As 12 pinturas dos lugares e as 7 pinturas das lendas da Amazônia foram geradas e guardadas em `fonte12/amazonia/`. Elas entram no jogo junto com o mapa da Amazônia.
