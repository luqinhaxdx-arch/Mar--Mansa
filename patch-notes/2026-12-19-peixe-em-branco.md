# Peixe em branco no cartão de captura (19/12/2026)

## Resumo

- Corrigido: depois de muito tempo com o jogo aberto, o cartão de captura podia aparecer **sem o desenho do peixe**.
- Nenhum valor de balanceamento mudou.

## Detalhes

- O desenho do peixe usa a placa de vídeo. Depois de horas aberto, o navegador às vezes para de desenhar nela sem avisar.
- Agora o jogo confere o desenho mais ou menos uma vez por segundo. Se ele sair vazio, o jogo passa a desenhar o peixe sem a placa de vídeo (fica um pouco menos nítido).
- Depois de 30 segundos, o jogo tenta usar a placa de vídeo de novo.
