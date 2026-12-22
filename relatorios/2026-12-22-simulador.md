# Simulador de balanceamento novo (roda o próprio jogo)
- Data: 22/12/2026
- Branch e commits: claude/pensive-maxwell-mgsf9a ("Simulador novo que roda o próprio jogo")
- Publicado no ar? não (é só ferramenta; o jogo não mudou)
- O que o dono pediu: "Atualizar o simulador"

## O que foi feito
- `fonte11/simulador/jogo.js` → novo. Faz o build de teste numa pasta temporária, abre em 127.0.0.1 (servido da
  memória) e anda o `tick` do próprio jogo, sem desenhar. Três robôs: ativo, de olho e parado.
- Os arquivos antigos (`sim.js`, `cfg.js`, `report.js`, `ritmo*.js`, `fases.js`, `longo.js`, `tabela.js`) ficaram
  como histórico. Estão desatualizados: não usar para decidir número.

## Como foi testado
- `node fonte11/simulador/jogo.js --dias 14 --rodadas 2` (cerca de 3 min), sem erro de página.

| Marco (horas de jogo ligado) | Ativo, 4 h/dia | De olho, 8 h/dia | Parado, 10 h/dia |
|---|---|---|---|
| 100 peixes | 3 | 4,4 | 4,3 |
| Gato | 3,8 | 6 | 9 |
| Farol | 7 | 20 | 75 |
| Amazônia | 30 | 42 | 60 |
| Chalana | 41 | 55 | 126 |
| Duas varas | 41 | 90 | não chegou em 14 dias |

- Pirata, medido à parte (mesmas melhorias, 6 h sem coletar, caixinha para 2.600): sem gato a pilha
  fica perto de 200 moedas; com gato passa de 3.000.

## Problemas e pendências
- Os robôs não jogam lendas nem abrem baús. As compras seguem uma regra minha (barco primeiro, depois pet,
  depois a melhoria que se paga mais rápido).
- O robô ativo acerta toda fisgada e pega quase todo dourado: é o melhor caso.
- `BALANCEAMENTO.md` continua desatualizado (Chalana, Caixinha, presente, pirata).

## Save
- Nenhuma chave ou formato de save mudou. Nada no jogo foi alterado.
