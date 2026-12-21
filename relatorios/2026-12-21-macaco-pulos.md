# Macaco pula em vez de voar
- Data: 21/12/2026
- Branch: `amazonia` → `main`
- Publicado no ar? Sim (`version.txt`: 789e60b81a76)
- O que o dono pediu: "ele tá meio que voando… teria que ser um pulo alto para ele sair da tela. E o macaco que vem para roubar, ele pula e cai nas moedas… depois ele pula de volta… para fora da tela."

## O que foi feito
- `fonte12/amazonia.py` (fim do arquivo):
  - `mmArc`: um arco de pulo.
  - `mmMkDraw`: desenha o macaco agachado, no ar ou pousando (a pose é feita em cima de `M.pose`).
  - `mmMkRaid`: o caminho do ladrão em pulos (normal, com gato e espantado).
  - `mmMkTrip`: a viagem das moedas do macaco de estimação em pulos.
  - `mmSwap`: o macaco entra e sai pulando.
- Os momentos do jogo não mudaram: roubo em 2,9 s; o ataque termina em 6,2 s (4,6 s com gato) e a fuga em 1,65 s.

## Como foi testado
- Build de teste local: viagem das moedas e ataque capturados quadro a quadro. Poses conferidas grandes em `mkpose.js`.
- Teste geral de telas no celular deitado: só as linhas de CORTE que já existiam. Nenhum erro no console.

## Problemas e pendências
- O modelo do macaco não tem pernas separadas, então as pernas não encolhem no pulo (o corpo agacha e estica).
- Fora deste trabalho: o Antigravity colocou o jogo no ar sem atualizar o link do claude.ai. Já atualizei.

## Save
- Nenhuma chave ou formato de save mudou.
