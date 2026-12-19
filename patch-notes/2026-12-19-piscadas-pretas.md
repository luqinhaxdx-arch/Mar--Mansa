# Correção: piscadas pretas na tela — 19/12/2026

## Resumo
- A tela do jogo dava **piscadas pretas** rápidas, principalmente quando a cena pesava (tubarão aparecendo, chuva).
- Corrigido: o jogo agora redesenha na hora quando muda a resolução.
- Não muda nada no balanceamento nem no save.

## Detalhes
- Na qualidade **Automática**, o jogo mede o FPS a cada ~1,6 s e ajusta a resolução (entre 74% e 100%).
- Mudar o tamanho do canvas apaga a imagem. O ajuste acontecia **depois** de desenhar o quadro, então o
  navegador mostrava o canvas vazio (preto) até o próximo quadro.
- No vídeo enviado, o quadro preto aparece em 3,3 s, bem quando o tubarão surge (o quadro fica mais pesado e a
  resolução baixa). O gravador pega só parte das piscadas, porque grava menos quadros por segundo que a tela.
- Agora, se o tamanho muda depois que o jogo já desenhou, ele desenha de novo no mesmo instante. Vale também
  para quando a janela muda de tamanho.
- Teste: mudando o tamanho da janela, antes o centro da tela ficava preto (cor 0) e agora fica com o mar desenhado.
- Código: `fonte12/patches.py`.
