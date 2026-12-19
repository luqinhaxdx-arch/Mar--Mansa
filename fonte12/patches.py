# Patches do GitHub em cima da base 11.5.2 (carregado pelo build12.py, usa once()).

# ---------- Piscadas pretas (19/12/2026) ----------
# Na qualidade "Automática" o jogo ajusta a resolução a cada ~1,6 s conforme o FPS. Trocar o tamanho
# do canvas apaga a imagem, e o ajuste acontecia DEPOIS de desenhar o quadro: o navegador mostrava a
# tela preta até o próximo quadro. Agora, se o tamanho muda depois que o jogo já desenhou, ele
# redesenha na hora (o mesmo vale para redimensionar a janela).
once('(xv.width !== o || xv.height !== s) && (xv.width = o, xv.height = s, db = -1);',
     '(xv.width !== o || xv.height !== s) && (xv.width = o, xv.height = s, db = -1, globalThis.mmDrawn && Tb(!0));')
once('bb(), Tb(), ob++', 'bb(), Tb(), globalThis.mmDrawn = 1, ob++')

# ---------- Fishing Rush só gasta tempo com a linha na água (19/12/2026) ----------
# Antes eram 90 s corridos: pegar o Tubarão/Orca Dourada com o barco navegando desperdiçava o bônus.
# Agora o cronômetro pausa fora da espera pela mordida (navegando, lançando, fisgando, recolhendo).
# O próximo dourado continua só 5 min depois do fim do bônus.
once('\t\ta().guardLine = (game, state) => {\n\t\t\tif (game.paused) return;',
     '\t\tlet mmRushT = null;\n'
     '\t\ta().guardLine = (game, state) => {\n'
     '\t\t\tif (game.paused) return;\n'
     '\t\t\t{ let dt = mmRushT == null ? 0 : state.t - mmRushT; mmRushT = state.t;\n'
     '\t\t\t  if (dt > 0 && dt <= 5 && p.fishingUntil > state.t - dt && state.phase !== "wait") p.fishingUntil += dt, p.goldRest = Math.max(p.goldRest || 0, p.fishingUntil + 300); }')
once('"Até 75% menos espera por 90 s. Não acumula com a Isca Especial."',
     '"Até 75% menos espera por 90 s de linha na água (pausa enquanto o barco navega). Não acumula com a Isca Especial."')
once('A espera pela mordida cai até 75% por 90 segundos.',
     'A espera pela mordida cai até 75% por 90 segundos de linha na água: o tempo pausa enquanto o barco navega.')
# ---------- Caixinha inicial menor: 60 visitas (19/12/2026) ----------
once('rd = [\n\t120,\n\t180,\n\t250,\n\t350,\n\t500,\n\t700,\n\t1e3\n]',
     'rd = [\n\t60,\n\t100,\n\t160,\n\t250,\n\t400,\n\t650,\n\t1e3\n]')
