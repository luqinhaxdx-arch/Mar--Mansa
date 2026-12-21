# Animações mais suaves e café na mão
- Data: 21/12/2026
- Branch e commits: `animacoes` → `amazonia` → `main` (ver o commit "Animações: café na mão, emenda suave e passada do Farol")
- Publicado no ar? Sim (`version.txt`: 5884918489bf)
- O que o dono pediu: "pode trabalhar as animações mais suaves dele, agora do seu chique da Dona Rosa. E veja bem os pontos de ligamento... às vezes eu percebo que o café tá mal encaixado na mão... Cuide desses detalhes e deixe mais suave mesmo."

## O que foi feito
- `fonte12/animacoes.py` (novo, passo 3d do `build12.py`):
  1. Café: `y_` guarda a mão calculada (`x.hand`); `v_` (Farol) e `Ug` (Clássico) ganharam `cupFix`, chamado depois do braço, que põe a xícara/caneca na mão de verdade.
  2. `mmSmoother(t, ombro, antebraço)`: guarda a pose "crua" de cada nó do pescador, detecta saltos contra a extrapolação de 2ª ordem e absorve o salto num desvio com mola crítica (ω = 14). Restaura a pose crua (Euler, não quaternion, para não trocar o ramo do Euler) antes de cada `update`. Ignora nós invisíveis, troca de pai e quadros com dt fora de (0; 0,12 s). Antebraço reposicionado na ponta do ombro; mão recalculada para o `cupFix`.
  3. `mmWalk`: passada com curva de Hermite (sem quebra de velocidade) e subida do pé com seno².
  - Também: `g.rotation.y = -.188` do Clássico passou para antes da emenda, e a ponta da linha usa a matriz atualizada da vara.
- `fonte12/build12.py`: executa `animacoes.py`; no build de teste expõe `__fx` (o objeto do pescador) junto de `__updArgs`.

## Como foi testado
- `gpt/cafe3.js`: café quadro a quadro no Farol (Seu Chico) e Clássico (Dona Rosa); xícara na mão do pegar ao guardar.
- `gpt/suave.js` (jogo ao vivo) e `gpt/suave2.js` (fora do jogo, 60 quadros/s, com e sem a emenda): Clássico tinha saltos na mordida, no fim da puxada, na saída do barco e ao jogar a linha (cabeça girava até 1,3 rad num quadro). Com a emenda: nenhum salto acima do limite. Farol: idem, e a caminhada ficou sem quebras.
- `gpt/bench.js`: +4 µs/quadro (Clássico), +15 µs/quadro (Farol).
- `gpt/tour.js ip`: só as linhas de CORTE já conhecidas; sem erro. `gpt/fan2.js` com fantasia e no Ártico: sem erro.

## Problemas e pendências
- O Farol roda muito lento no navegador de teste (cerca de 2 quadros/s), por isso o Farol foi medido fora do jogo, com a linha do tempo montada à mão.
- O braço tem um ponto em que o cotovelo troca de lado (cumprimento + café ao mesmo tempo); a emenda deixa a troca macia, mas a causa no cálculo do braço continua.

## Save
- Nenhuma chave ou formato de save mudou.
