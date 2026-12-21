# Maré Mansa · Trilha sonora híbrida (MP3 CC0 por mapa + ambiente vivo + efeitos de bichos e moedas).
# Executado pelo build12.py depois do animacoes.py.

# 1) Injeta o motor fonte12/audio.js antes de Sm()
once('async function Sm(e, t) {', (here / 'audio.js').read_text(encoding='utf-8') + '\nasync function Sm(e, t) {')

# 2) Sm(): liga/desliga o motor híbrido (sem tocar o ruído antigo de mar em duplicidade)
once('''async function Sm(e, t) {
	if (!e) {
		bm && await bm.suspend();
		return;
	}
	if (!bm) {
		bm = new AudioContext(), xm = bm.createGain(), xm.connect(bm.destination);
		let e = bm.createBuffer(1, bm.sampleRate * 7, bm.sampleRate), t = e.getChannelData(0);
		for (let e = 0; e < t.length; e++) t[e] = Math.random() * 2 - 1;
		let n = bm.createBufferSource(), r = bm.createBiquadFilter(), i = bm.createGain();
		n.buffer = e, n.loop = !0, r.type = "lowpass", r.frequency.value = 900, i.gain.value = .16;
		let a = bm.createOscillator(), o = bm.createGain();
		a.frequency.value = .143, o.gain.value = .094, a.connect(o).connect(i.gain), a.start(), n.connect(r).connect(i).connect(xm), n.start();
	}
	xm.gain.setTargetAtTime(t, bm.currentTime, .06), bm.state !== "running" && await bm.resume();
}''', '''async function Sm(e, t) {
	globalThis.mmAudio?.setEnabled(e, t);
	if (!e) {
		bm && await bm.suspend();
		return;
	}
	if (!bm) bm = new AudioContext(), xm = bm.createGain(), xm.connect(bm.destination);
	xm.gain.setTargetAtTime(t, bm.currentTime, .06), bm.state !== "running" && await bm.resume();
}''')

# 3) Om(): sincroniza mapa/dia/noite/chuva no motor híbrido + som mágico de aparição de lenda
once('function Om(e) {\n\tif (bm?.state !== "running") return;',
     'function Om(e) {\n\tglobalThis.mmAudio?.sync(globalThis.mmWorldNow || 0, e);\n\tif (bm?.state !== "running") return;')
once('e.wonder > .36 && !Em && (n(112, 6, .13), n(84, 7, .23), Em = !0), e.wonder || (Em = !1);',
     'e.wonder > .36 && !Em && (n(112, 6, .13), n(84, 7, .23), globalThis.mmAudio?.sfx("lenda"), Em = !0), e.wonder || (Em = !1);')

# 4) Captura / splash suave na água
once('function Cm(e) {\n\tif (bm?.state === "running")',
     'function Cm(e) {\n\tglobalThis.mmAudio?.sfx("splash");\n\tif (bm?.state === "running")')

# 5) Moedinha entrando na pilha (alterna entre variações 1, 2 e 4)
once('return p.pile = Math.max(t, Math.min(y(), p.pile + e)), p.pile > t && (p.earned += p.pile',
     'return p.pile = Math.max(t, Math.min(y(), p.pile + e)), p.pile > t && (globalThis.mmAudio?.sfx("moeda"), p.earned += p.pile')

# 6) Recolher caixinha e Animal Rush (alterna entre todas as 4 variações)
once('p.pile = 0, p.coins += t, m(),',
     'p.pile = 0, p.coins += t, globalThis.mmAudio?.sfx("caixinha"), m(),')
once('p.rush.got && !e.hidden && ht("+" + u(p.rush.got) + " moedas", "Animal Rush · direto na carteira");',
     'p.rush.got && !e.hidden && (globalThis.mmAudio?.sfx("caixinha"), ht("+" + u(p.rush.got) + " moedas", "Animal Rush · direto na carteira"));')

# 7) Pássaros chegando (gaivota no Mar/Ártico, arara/tucano na Amazônia)
once('if (a?.kind !== "gull" || a.alpha < .01) return;\n\tlet mmP = mmGullPal(t, a) || {};',
     'if (a?.kind !== "gull" || a.alpha < .01) return;\n\tglobalThis.mmAudio?.once("gull:" + a.slot, () => globalThis.mmAudio.sfx(t.world === 2 ? "arara" : "gaivota"));\n\tlet mmP = mmGullPal(t, a) || {};')

# 8) Gato espantando pirata ou macaco
once('ht(globalThis.mmWorldNow === 2 ? "Xô, macaco!" : "Xô, papagaio!", "O gato protegeu suas moedas")',
     '(globalThis.mmAudio?.sfx("gato"), ht(globalThis.mmWorldNow === 2 ? "Xô, macaco!" : "Xô, papagaio!", "O gato protegeu suas moedas"))')
once('ht("Xô, macaco!", "O gato protegeu suas moedas")',
     '(globalThis.mmAudio?.sfx("gato"), ht("Xô, macaco!", "O gato protegeu suas moedas"))')

# 9) Cachorro espantando tubarão, orca ou jacaré
once('\t\tpending: !dog,\n\t\tgold,\n\t\tdelay: 12 + Math.floor(14 * rng())\n\t};\n\treturn 0;',
     '\t\tpending: !dog,\n\t\tgold,\n\t\tdelay: 12 + Math.floor(14 * rng())\n\t};\n\tdog && globalThis.mmAudio?.sfx("cachorro");\n\treturn 0;')

# 10) Pirata / Macaco aparecendo na tela
once('if (Ne && !Ne.cat && !Ne.resolved) {',
     'if (Ne && !Ne.cat && !Ne.resolved) {\n\t\t\t\tglobalThis.mmAudio?.once("raid:" + Ne.at, () => globalThis.mmAudio.sfx(globalThis.mmWorldNow === 2 ? "macaco" : "pirata"));')
