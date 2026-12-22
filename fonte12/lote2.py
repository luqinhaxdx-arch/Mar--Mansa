# Maré Mansa · Lotes 3 a 5 (21/12/2026): som num motor só, pets e dourados, salvar a sequência do presente.
# Executado pelo build12.py depois do lote1.py. Nenhuma chave de save muda (só o campo opcional daily.fix).

# ---------- Som: os sons antigos passam pelo motor novo (volume de Efeitos) ----------
once('''	if (!bm) bm = new AudioContext(), xm = bm.createGain(), xm.connect(bm.destination);
	xm.gain.setTargetAtTime(t, bm.currentTime, .06), bm.state !== "running" && await bm.resume();''',
     '''	let mmL = bm ? null : globalThis.mmAudio?.legacy();
	if (!bm) mmL ? (bm = mmL.ctx, xm = bm.createGain(), xm.connect(mmL.bus)) : (bm = new AudioContext(), xm = bm.createGain(), xm.connect(bm.destination));
	xm.gain.setTargetAtTime(globalThis.mmAudio ? 1 : t, bm.currentTime, .06), bm.state !== "running" && await bm.resume();''')
# chuva antiga (ruído branco que ignorava o volume de Ambiente) sai: a chuva do motor novo continua
once('''	if (!wm) {
		let e = bm.sampleRate * 3, t = bm.createBuffer(1, e, bm.sampleRate), n = t.getChannelData(0);
		for (let t = 0; t < e; t++) n[t] = Math.random() * 2 - 1;
		let r = bm.createBufferSource(), i = bm.createBiquadFilter();
		wm = bm.createGain(), wm.gain.value = 0, r.buffer = t, r.loop = !0, i.frequency.value = 3050, r.connect(i).connect(wm).connect(xm), r.start();
	}
	let t = bm.currentTime;
	t - Dm > .1 && (wm.gain.setTargetAtTime(.21 * e.shower + .054 * e.sea, t, .27), Dm = t);''', '''	let t = bm.currentTime;''')
# trovão: ruído grave rolando no lugar dos 7 osciladores
once('for (let e = 0; e < 7; e++) n(60 + e * 6.81, 2.7 + e * .21, .061);', 'globalThis.mmAudio?.play("trovao");')
# baú e espírito do diário: tampa de madeira + moedinhas
once('function km(e) {\n\tif (bm?.state !== "running") return;', 'function km(e) {\n\tif (globalThis.mmAudio?.play) return globalThis.mmAudio.play("bau", e);\n\tif (bm?.state !== "running") return;')

# ---------- Pets: espantam os bichos comuns; os dourados ficam para o jogador clicar ----------
# Cachorro: tubarão/orca dourado aparece mesmo com o cachorro. Clicou: Fishing Rush. Não clicou: o cachorro
# espanta no fim, sem castigo e sem bônus.
once('''		if (event.turn !== b.turns || state.phase !== "wait" || dog) {
			event.pending = false;
			event.fled = now;
		} else if (now >= event.until) {
			event.pending = false;
			return event.delay;
		}''', '''		if (event.turn !== b.turns || state.phase !== "wait" || dog && !event.gold) {
			event.pending = false;
			event.fled = now;
		} else if (now >= event.until) {
			event.pending = false;
			if (dog) return event.fled = now, globalThis.mmAudio?.sfx("cachorro"), 0;
			return event.delay;
		}''')
once('\t\tpending: !dog,\n\t\tgold,', '\t\tpending: !dog || gold,\n\t\tgold,')
once('\tdog && globalThis.mmAudio?.sfx("cachorro");\n\treturn 0;', '\tdog && !gold && globalThis.mmAudio?.sfx("cachorro");\n\treturn 0;')
once('if (!h?.pending || g.paused || dog || g.phase !== "wait"', 'if (!h?.pending || g.paused || dog && !h.gold || g.phase !== "wait"')
# Gato: o Pirata Dourado pousa mesmo com o gato. Clicou: bônus. Não clicou: o gato espanta no fim, sem roubo.
once('''				raid = clock.raid = {
					at,
					cat,
					gold: !due,''', '''				raid = clock.raid = {
					at,
					cat: cat && due,
					gold: !due,''')
once('''				if (cat && !raid.cat) {
					raid.cat = true;
					changed();
				}
				if (t - raid.at >= (raid.gold ? 3.6 : 2.9)) {
					raid.resolved = true;''', '''				if (cat && !raid.cat && !raid.gold) {
					raid.cat = true;
					changed();
				}
				if (t - raid.at >= (raid.gold ? 3.6 : 2.9)) {
					raid.resolved = true;
					raid.gold && cat && (raid.cat = true);''')
# clique no Pirata Dourado vale mesmo com o gato no barco
once('if (!Ne || x().includes("cat") || Ne.cat || Ne.resolved', 'if (!Ne || x().includes("cat") && !Ne.gold || Ne.cat || Ne.resolved')
# textos que diziam que o pet impede o bônus
for _old, _new in [
    ('Cada um também espanta a versão dourada e impede o respectivo bônus manual.', 'Os dourados continuam aparecendo com eles: clique no dourado para ganhar o bônus. Se não clicar, o pet espanta sem estrago.'),
    ('"Deixe o gato em terra para tentar o Animal Rush ou o cachorro para tentar o Fishing Rush. A cada', '"Clique no Pirata Dourado para o Animal Rush e no tubarão ou na orca dourada para o Fishing Rush, mesmo com os pets no barco. A cada'),
    ('"Espanta tubarões e orcas, inclusive dourados. Protege a pesca, mas impede o Fishing Rush."', '"Espanta tubarões e orcas. Os dourados continuam vindo: clique neles para o Fishing Rush; se não clicar, o cachorro espanta sem castigo."'),
    ('"Espanta os dois piratas e impede roubos. Para ativar Animal Rush, deixe o gato em terra e clique no Pirata Dourado."', '"Espanta o pirata e impede roubos. O Pirata Dourado continua vindo: clique nele para o Animal Rush; se não clicar, o gato espanta sem roubo."'),
    ('"O gato bloqueia o Animal Rush. O cachorro bloqueia o Fishing Rush. Para tentar um bônus manual, deixe o respectivo pet em terra."', '"Os pets não bloqueiam os bônus dourados: clique no Pirata Dourado (Animal Rush) ou no tubarão/orca dourado (Fishing Rush)."'),
    (' (deixe o gato em terra!)', '')]:
    assert h.count(_old) >= 1, _old[:50]
    h = h.replace(_old, _new)

# ---------- Presente diário: perdeu 1 dia, pode salvar a sequência com moedas ----------
# Preço: 30 min de renda (mínimo 100 moedas). Perdeu 2 dias ou mais: a sequência zera como antes.
once('''				if (s.last && s.last !== today && s.last !== yest) s.streak = 0, s.total = 0, s.last = "";
				return { s, today, done: s.last === today, day: s.last === today ? (s.streak - 1) % 5 + 1 : s.streak % 5 + 1 };''',
     '''				const ante = ymd(Date.now() - 2 * 864e5), miss = s.last === ante && s.total > 0;
				if (s.last && s.last !== today && s.last !== yest && !miss) s.streak = 0, s.total = 0, s.last = "";
				return { s, today, yest, miss, price: Math.max(100, Math.round(mmRate(p) * 30 / 60)), done: s.last === today, day: s.last === today ? (s.streak - 1) % 5 + 1 : s.streak % 5 + 1 };''')
once('''			const claim = (box) => {
				const { s, today, done, day } = state();
				if (done) return;''', '''			const fix = (box, ok) => {
				const { s, yest, miss, price } = state();
				if (!miss) return render(box);
				if (!ok) return s.streak = 0, s.total = 0, s.last = "", g(), render(box);
				if (p.coins < price) return;
				p.coins -= price, s.last = yest, s.fix = (s.fix || 0) + 1, g(), m(), ut(), render(box, ["Sequência salva! −" + u(price) + " moedas"]);
			};
			const claim = (box) => {
				const { s, today, done, day, miss } = state();
				if (done || miss) return;''')
once('''			const render = (box, got) => {
				const { s, done, day } = state();''', '''			const render = (box, got) => {
				const { s, done, day, miss, price } = state();
				if (miss) {
					const falta = Math.max(0, price - p.coins);
					box.innerHTML = "<small>Presente diário da Benedita</small><h3>Você perdeu 1 dia</h3>" +
						"<p class=\\"mmDailyNote mmDailyFix\\">Sua sequência de <b>" + s.total + (s.total === 1 ? " dia" : " dias") + "</b> pode continuar. Salvar custa <b>" + u(price) + " moedas</b> (30 min de renda)." + (falta ? " Faltam " + u(falta) + " moedas." : "") + " Se não salvar hoje, ela zera.</p>" +
						"<button class=\\"mmDailyBtn\\" type=\\"button\\" data-fix=\\"1\\"" + (falta ? " disabled" : "") + ">Salvar por " + u(price) + " moedas</button> " +
						"<button class=\\"mmDailyBtn mmDailyAlt\\" type=\\"button\\" data-fix=\\"0\\">Começar do dia 1</button>";
					for (const q of box.querySelectorAll("[data-fix]")) q.onclick = () => fix(box, q.dataset.fix === "1");
					return;
				}''')
once('". Se pular um dia, a sequência zera.</p>"', '". Se pular um dia, dá para salvar a sequência com moedas.</p>"')
once('#mmDaily .mmDailyBtn{margin-top:10px;', '#mmDaily .mmDailyFix{font-size:14px;margin:4px 0 6px}\n#mmDaily .mmDailyAlt{background:#0b3a52;color:#f6ecd5;border:1px solid #ffd77e}\n#mmDaily .mmDailyBtn:disabled{opacity:.5;cursor:default}\n#mmDaily .mmDailyBtn{margin-top:10px;')
