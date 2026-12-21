# Balanceamento da Caixinha maior
- Data: 20/12/2026
- Branch e commits: `caixinha-balanceamento` → `amazonia` → `main` (`474e970` "Balanceamento da Caixinha maior: 20 a 650 visitas, Farol x2 e preços menores")
- Publicado no ar? Sim (`version.txt`: `4d98d3e47f67`)
- O que o dono pediu: balancear melhor a melhoria Caixinha maior do jeito que ela já funciona, porque ela parecia inútil para quem não fica muito tempo AFK. O dono aprovou a proposta de capacidades (`20 / 40 / 75 / 130 / 220 / 380 / 650` visitas), Farol `×2` e preços (`60 / 180 / 400 / 800 / 1.500 / 2.600`).

## O que foi feito
- `fonte12/patches.py` → atualizados `rd`, `mmFarolCap` (4 → 2), fallback de `mmCapFor`, texto `×2 no Farol` e tabela de preços de `Caixinha maior`.
- `index.html` e `version.txt` → regerados no branch `caixinha-balanceamento` (`4d98d3e47f67`).
- `patch-notes/2026-12-20-caixinha-balanceamento.md` e `patch-notes/README.md` → nota da atualização adicionada.
- `relatorios/2026-12-20-caixinha-balanceamento.md` e `relatorios/README.md` → relatório da tarefa adicionado.

## Como foi testado
- Build de depuração servido em `http://127.0.0.1` e validado em Chromium headless (iPhone 15 Pro landscape):
  - `mmCapFor` no Clássico (níveis 0 a 6): `40, 80, 150, 260, 440, 760, 1300`.
  - `mmCapFor` no Farol (níveis 0 a 6): `120, 240, 450, 780, 1320, 2280, 3900`.
  - Zero erros de página ou de console (`ERROS []`).

## Problemas e pendências
- Publicado na `main` após aprovação do dono ("Pode colocar no jogo").

## Save
- Confirmado: nenhuma chave (`mare-mansa-*`), formato de save ou `build12.py` mudou. Moedas já acumuladas acima do novo limite continuam na pilha até serem recolhidas.
