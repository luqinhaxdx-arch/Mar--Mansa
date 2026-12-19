# Patches do GitHub em cima da base 11.5.2 (carregado pelo build12.py, usa once()).

# ---------- Piscadas pretas (19/12/2026) ----------
# Na qualidade "Automática" o jogo ajusta a resolução a cada ~1,6 s conforme o FPS. Trocar o tamanho
# do canvas apaga a imagem, e o ajuste acontecia DEPOIS de desenhar o quadro: o navegador mostrava a
# tela preta até o próximo quadro. Agora, se o tamanho muda depois que o jogo já desenhou, ele
# redesenha na hora (o mesmo vale para redimensionar a janela).
once('(xv.width !== o || xv.height !== s) && (xv.width = o, xv.height = s, db = -1);',
     '(xv.width !== o || xv.height !== s) && (xv.width = o, xv.height = s, db = -1, globalThis.mmDrawn && Tb(!0));')
once('bb(), Tb(), ob++', 'bb(), Tb(), globalThis.mmDrawn = 1, ob++')
