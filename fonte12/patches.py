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
     '\t\t\t  if (dt > 0 && dt <= 5 && p.fishingUntil > state.t - dt && state.phase !== "wait") p.fishingUntil += dt, (p.goldRestK ??= {}).fish = Math.max(p.goldRestK.fish || 0, p.fishingUntil + 300); }')
once('"Até 75% menos espera por 90 s. Não acumula com a Isca Especial."',
     '"Até 75% menos espera por 90 s de linha na água (pausa enquanto o barco navega). Não acumula com a Isca Especial."')
once('A espera pela mordida cai até 75% por 90 segundos.',
     'A espera pela mordida cai até 75% por 90 segundos de linha na água: o tempo pausa enquanto o barco navega.')
# ---------- Caixinha maior balanceada: 20 a 650 visitas, Farol x2, preços menores (20/12/2026) ----------
once('rd = [\n\t120,\n\t180,\n\t250,\n\t350,\n\t500,\n\t700,\n\t1e3\n]',
     'rd = [\n\t20,\n\t40,\n\t75,\n\t130,\n\t220,\n\t380,\n\t650\n]')
once('mmFarol = 1.5, mmFarolCap = 4,', 'mmFarol = 1.5, mmFarolCap = 2,')
once('(rd[L] || 120) * mmVisV', '(rd[L] || 20) * mmVisV')
once('(p.active ? " ×4 no Farol" : "")', '(p.active ? " ×2 no Farol" : "")')
once('''				id: "caixa",
				name: "Caixinha maior",
				levels: [
					[0, 120],
					[30, 400],
					[60, 800],
					[100, 1500],
					[150, 2600],
					[220, 4500]
				],''', '''				id: "caixa",
				name: "Caixinha maior",
				levels: [
					[0, 60],
					[30, 180],
					[60, 400],
					[100, 800],
					[150, 1500],
					[220, 2600]
				],''')
# ---------- Bônus dourados (19/12/2026) ----------
# 1) Bônus diferentes podem se encontrar; cada um só espera 5 min para repetir ele mesmo.
once("""function freeGold(p, t) {
	return t >= (p.goldRest || 0) && !(p.tide > Date.now()) && !(p.rush && t < p.rush.start + 60) && !(p.fishingUntil > t);
}
function reserve(p, t, duration) {
	p.goldRest = Math.max(p.goldRest || 0, t + duration + 300);
}""", """function goldOn(p, t) {
	return { tide: p.tide > Date.now(), rush: !!(p.rush && t < p.rush.start + 60), fish: p.fishingUntil > t };
}
function freeGold(p, t, k) {
	return t >= (p.goldRestK?.[k] || 0) && !goldOn(p, t)[k];
}
function reserve(p, t, duration, k) {
	(p.goldRestK ??= {})[k] = Math.max(p.goldRestK[k] || 0, t + duration + 300);
}
function goldCombo(p, t) {
	const o = goldOn(p, t), n = o.tide + o.rush + o.fish;
	return n >= 3 ? 10 : n === 2 ? 5 : 1;
}""")
once('const gold = now >= p.huntDue && freeGold(p, now);', 'const gold = now >= p.huntDue && freeGold(p, now, "fish");')
once('if (h.gold && freeGold(p, g.t)) {\n\t\tp.fishingUntil = g.t + 90;\n\t\treserve(p, g.t, 90);',
     'if (h.gold && freeGold(p, g.t, "fish")) {\n\t\tp.fishingUntil = g.t + 90;\n\t\treserve(p, g.t, 90, "fish");')
once('(busy || !freeGold(wallet, t) ||', '(busy || !freeGold(wallet, t, "rush") ||')
once('!e.book.predator?.pending && freeGold(r, e.t) &&', '!e.book.predator?.pending && freeGold(r, e.t, "tide") &&')
once('reserve(p, a().t, 120), p.tide = Date.now() + tideDuration,', 'reserve(p, a().t, 120, "tide"), p.tide = Date.now() + tideDuration,')
once('if (won && freeGold(p, a().t)) {\n\t\t\t\treserve(p, a().t, 60);', 'if (won && freeGold(p, a().t, "rush")) {\n\t\t\t\treserve(p, a().t, 60, "rush");')
# 2) Pirata e tubarão podem aparecer juntos (antes um segurava o outro).
once('game.gold?.animating || game.gold?.banner || !!Ne);', 'game.gold?.animating || game.gold?.banner);')
once('x().includes("cat"), a().book.predator?.pending || a().gold?.animating', 'x().includes("cat"), a().gold?.animating')
# 3) Animal Rush: ~6 min de renda, direto na carteira, x Combo dourado.
once("""						p.rush.paid++;
						if (p.pile < y()) xe(mmTake());
						else if (!e.hidden && n < 1) Oe();
						g();
					}
					if (!state.seconds) {
						delete p.rush;""", """						p.rush.paid++;
						const share = Math.max(1, Math.round(mmRate(p) * .1 / Math.max(1, p.rush.count) * goldCombo(p, t.t)));
						p.coins += share, p.earned += share, p.rush.got = (p.rush.got || 0) + share;
						ut(), g();
					}
					if (!state.seconds) {
						p.rush.got && !e.hidden && ht("+" + u(p.rush.got) + " moedas", "Animal Rush · direto na carteira");
						delete p.rush;""")
# 4) Fishing Rush: peixe vale x2 (x Combo dourado); o extra vai direto para a carteira.
once("""			r > 0 && xe(r) && !e.hidden && setTimeout(() => ht("+" + u(r) + (r > 1 ? " moedas" : " moeda"), q +""",
     """			let mmFr = p.fishingUntil + 20 > (a()?.t ?? 0) ? 2 * goldCombo(p, a().t) : 1, mmEx = mmFr > 1 ? Math.max(1, Math.round(n * (mmFr - 1))) : 0;
			mmEx && (p.coins += mmEx, p.earned += mmEx, ut(), g(), q = "Fishing Rush ×" + mmFr + " · " + q);
			r > 0 && (xe(r) || mmEx) && !e.hidden && setTimeout(() => ht("+" + u(r + mmEx) + (r + mmEx > 1 ? " moedas" : " moeda"), q +""")
# 5) Aviso de Combo dourado.
once('\t\t\tif (p.rush) {\n\t\t\t\tconst state = rushState(p.rush, t.t);',
     '\t\t\t{ const k = goldCombo(p, t.t); k > (p.mmComboShown || 1) && !e.hidden && globalThis.mmLegToast?.("Combo dourado ×" + k + "!", (k > 5 ? "Três" : "Dois") + " bônus dourados ao mesmo tempo: eles rendem " + k + "× mais.", "Combo"); p.mmComboShown = k; }\n'
     '\t\t\tif (p.rush) {\n\t\t\t\tconst state = rushState(p.rush, t.t);')
# 6) Textos dos bônus dourados.
once('row.title = "Animal Rush · +800% de visitas de animais com moedas";', 'row.title = "Animal Rush · cerca de 6 minutos da sua renda em 1 minuto, direto na carteira";')
once('timer.title = "Fishing Rush · até 75% menos espera pela mordida";', 'timer.title = "Fishing Rush · até 75% menos espera e peixe valendo ×2";')
once('Por 1 minuto, você recebe 800% mais visitas com moedas. Deixe espaço na caixa.', 'Por 1 minuto, os bichos trazem cerca de 6 minutos da sua renda, direto na carteira (não precisa de espaço na caixa).')
once('o tempo pausa enquanto o barco navega. Esse efeito não se soma à Isca especial.', 'o tempo pausa enquanto o barco navega. Cada peixe pescado no bônus vale ×2. A espera mais curta não se soma à Isca especial.')
once('Se outro bônus dourado estiver em curso, ele só pode vir 5 minutos após o fim.', 'Ele pode chegar junto com outro bônus dourado, e aí vem o Combo dourado.')
once('Depois de cada bônus dourado há pelo menos 5 minutos de jogo de intervalo.', 'O mesmo bônus dourado espera pelo menos 5 minutos de jogo para voltar. Bônus diferentes podem se encontrar: dois juntos rendem ×5 e três juntos ×10 (Combo dourado).')
once('"+800% de visitas com moedas por 1 minuto."', '"Por 1 minuto, os bichos trazem moedas direto para a carteira."')
once('(pausa enquanto o barco navega). Não acumula com a Isca Especial."', '(pausa enquanto o barco navega). Peixe vale ×2. A espera não acumula com a Isca Especial."')
once('<span><b>+800%</b>', '<span><b>Rush</b>')
# ---------- Pirata leva 10% da pilha; recolher com o Pirata Dourado na tela dá o bônus (19/12/2026) ----------
once('const loss = wallet.pile >= capacity(wallet) * .5 ? Math.max(1, Math.round(wallet.pile * .02)) : 1;',
     'const loss = Math.max(1, Math.ceil(wallet.pile * .1));')
once('Ele leva 1 moeda ou cerca de 2% se a caixa já estiver pela metade.', 'Ele leva 10% da pilha (no mínimo 1 moeda).')
once('Só recolher a pilha afasta a ave sem dar o bônus.', 'Recolher a pilha não espanta o Pirata Dourado: toque nele, inclusive quando estiver pousado nas moedas.')
# Pirata Dourado: dá para tocar durante todo o tempo pousado (até 3,6 s); recolher não o espanta;
# toque nas moedas em cima dele conta como toque nele.
once('if (!raid || raid.cat || raid.resolved || now - raid.at >= 2.9) return false;', 'if (!raid || raid.cat || raid.resolved || now - raid.at >= (raid.gold ? 3.6 : 2.9)) return false;')
once('\t\t\t\tif (t - raid.at >= 2.9) {\n\t\t\t\t\traid.resolved = true;', '\t\t\t\tif (t - raid.at >= (raid.gold ? 3.6 : 2.9)) {\n\t\t\t\t\traid.resolved = true;')
once('Ne.cat || Ne.resolved || a().t - Ne.at >= 2.9) return;', 'Ne.cat || Ne.resolved || a().t - Ne.at >= (Ne.gold ? 3.6 : 2.9)) return;')
once('pirateHit.hidden = !!(Ne.cat || Ne.resolved || n >= 2.9 || a().paused);', 'pirateHit.hidden = !!(Ne.cat || Ne.resolved || n >= (Ne.gold ? 3.6 : 2.9) || a().paused);')
once('repel$1(false), p.pile = 0', 'Ne?.gold || repel$1(false), p.pile = 0')
once('rt.addEventListener("pointerdown", (e) => {\n\t\t\te.stopPropagation(), e.preventDefault();\n',
     'rt.addEventListener("pointerdown", (e) => {\n\t\t\te.stopPropagation(), e.preventDefault();\n'
     '\t\t\tif (Ne?.gold && !pirateHit.hidden && !e.button) { const q = pirateHit.getBoundingClientRect(); if (e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) { repel$1(!0); return; } }\n')
# ---------- Fisgada perfeita adianta todas as etapas com tempo das lendas (19/12/2026) ----------
# Antes: só a lenda selecionada no diário, só etapas 1 a 3, e o Narval nunca (acontece na travessia).
# Agora: qualquer lenda da região onde você pesca (+ Chuva de meteoros no Mar Aberto, + Narval em qualquer mar),
# em qualquer etapa com espera, inclusive a reaparição depois de completa. Teto continua: 3 min por perfeita, 30% da espera.
once("""	let o = k && e.diary?.notes?.[k];
	if (!o || e.diary.focus !== k || o.step >= 4) return;
	if (g === 4 && o.wait) {
		let c = Math.min(180, o.wait * .3 - (o.mmCut || 0));
		c > 0 && (o.next -= c, o.mmCut = (o.mmCut || 0) + c);
	}""", """	let o = k && e.diary?.notes?.[k];
	if (!o) return;
	if (g === 4 && o.wait && !o.clue && o.next > (t?.end ?? -Infinity)) {
		let c = Math.min(180, o.wait * .3 - (o.mmCut || 0), o.next - (t?.end ?? o.next));
		c > 0 && (o.next -= c, o.mmCut = (o.mmCut || 0) + c);
	}
	if (e.diary.focus !== k || o.step >= 4) return;""")
once('mmLeg(e, k, t, g), t.polar || mmLeg(e, "stars", t, g);', 'mmLeg(e, k, t, g), t.polar || mmLeg(e, "stars", t, g), mmLeg(e, "tusk", t, g);')
once('(t.slot = m.slot, t.next = d + t.wait, v === "kraken"', '(t.slot = m.slot, t.next = d + t.wait, t.mmCut = 0, v === "kraken"')
# ---------- Cronômetro do castigo do tubarão/orca (19/12/2026) ----------
once('#fishRush b{color:#ffda78;font:400 14px/1 Paytone,Nunito,sans-serif}',
     '#fishRush b{color:#ffda78;font:400 14px/1 Paytone,Nunito,sans-serif}\n'
     '#effectTimers #sharkPause:not([hidden]){border-color:#ff8f7a;background:linear-gradient(125deg,#5a2230,#2a0f1d);padding:5px;gap:4px}\n'
     '#sharkPause span{display:grid;text-align:center;gap:2px;flex:1}\n'
     '#sharkPause b{color:#ffb4a3;font:400 13px/1 Paytone,Nunito,sans-serif}')
once('\tstack.prepend(timer);\n\tlet last = 0;\n\treturn (g, p, scene, ratio) => {\n',
     '\tstack.prepend(timer);\n'
     '\tconst pause = document.createElement("div");\n\tpause.id = "sharkPause";\n\tpause.hidden = true;\n'
     '\tpause.title = "Pesca interrompida pelo predador";\n'
     '\tpause.innerHTML = "<svg aria-hidden=\\"true\\" viewBox=\\"0 0 36 36\\"><path d=\\"M2 22Q14 12 27 17L34 12 32 21 34 30 26 25Q13 31 2 22\\" fill=\\"#8fa7b8\\" stroke=\\"#e9f3ff\\"/><path d=\\"M13 16 17 5 21 16Z\\" fill=\\"#8fa7b8\\" stroke=\\"#e9f3ff\\"/><circle cx=\\"8\\" cy=\\"21\\" r=\\"1.8\\" fill=\\"#0b2233\\"/><path d=\\"M4 25h7\\" stroke=\\"#0b2233\\"/></svg><span><b>Pausa</b><strong role=\\"timer\\" aria-label=\\"Pesca interrompida\\"></strong></span>";\n'
     '\tstack.prepend(pause);\n'
     '\tlet last = 0, lastPause = 0;\n\treturn (g, p, scene, ratio) => {\n'
     '\t\t{ const sl = g.book.sharkLine, left = sl && sl.turn === g.book.turns ? Math.max(0, Math.ceil(sl.back + 2 - g.t)) : 0;\n'
     '\t\t  if (left !== lastPause) { lastPause = left; pause.hidden = !left; pause.querySelector("strong").textContent = "00:" + String(Math.min(59, left)).padStart(2, "0"); } }\n')
# ---------- Animal Rush visível: moedas voam do bicho para a carteira (19/12/2026) ----------
once('\tctx.restore();\n\tif (age >= 3.2) return;\n\tconst f = Math.max(0, (age - 2.4) / .8);',
     '\tctx.restore();\n\tif (age >= 2.4) return;\n\tglobalThis.mmRushCoin = [x + dir * size * .7, y + size * .12];\n\tconst f = Math.max(0, (age - 2.4) / .8);')
once('due: Math.min(rush.count, index + (age >= 3.2 ? 1 : 0)),', 'due: Math.min(rush.count, index + (age >= 2.4 ? 1 : 0)),')
once("""						p.coins += share, p.earned += share, p.rush.got = (p.rush.got || 0) + share;
						ut(), g();""", """						p.coins += share, p.earned += share, p.rush.got = (p.rush.got || 0) + share;
						if (!e.hidden && n < 1) {
							const q = globalThis.mmRushCoin ? ot(globalThis.mmRushCoin) : [innerWidth / 2, innerHeight / 3];
							mt([q[0], q[1] - 18], "+" + u(share), null), dt(q, Math.min(5, share), ut);
							const rb = e.querySelector("#animalRush b"); rb && (rb.textContent = "+" + u(p.rush.got));
						} else ut();
						g();""")
once('#fishRush b{color:#ffda78;font:400 14px/1 Paytone,Nunito,sans-serif}',
     '#fishRush b{color:#ffda78;font:400 14px/1 Paytone,Nunito,sans-serif}\n'
     '#shop.mmRushOn{box-shadow:0 0 0 2px #ffd35a,0 0 18px 4px #ffc93ccc;animation:mmRushGlow 1s ease-in-out infinite alternate}\n'
     '@keyframes mmRushGlow{from{box-shadow:0 0 0 2px #ffd35a,0 0 8px 1px #ffc93c88}to{box-shadow:0 0 0 2px #fff0a8,0 0 22px 6px #ffc93cdd}}')
once('if (p.rush && Bt !== Math.floor(e.t)) rushTimer(rushState(p.rush, e.t)?.seconds || 0);',
     'if (p.rush && Bt !== Math.floor(e.t)) rushTimer(rushState(p.rush, e.t)?.seconds || 0);\n'
     '\t\t\tdocument.getElementById("shop")?.classList.toggle("mmRushOn", !!(p.rush && rushState(p.rush, e.t)?.seconds));')
once('\t\t\t\trushTimer(60);\n', '\t\t\t\trushTimer(60);\n\t\t\t\t{ const rb = e.querySelector("#animalRush b"); rb && (rb.textContent = "+0"); }\n')
# ---------- Presente diário: 5 dias, perder um dia zera; a cada 20 dias seguidos, fantasia exclusiva (19/12/2026) ----------
once('\t\tglobalThis.mmChest = (t) => {', r'''		{
			const DAYS = [
				{ t: "10 min de renda", d: "Saquinho de moedas" },
				{ t: "Isca especial", d: "15 min de espera pela metade" },
				{ t: "20 min de renda", d: "+ baú com cor de pet" },
				{ t: "Apito grátis", d: "15 min de visitas ×3" },
				{ t: "Baú da Maré", d: "1 h de renda + Pirata Dourado" }
			];
			const ymd = (ms) => { const z = new Date(ms); return z.getFullYear() + "-" + String(z.getMonth() + 1).padStart(2, "0") + "-" + String(z.getDate()).padStart(2, "0"); };
			const state = () => {
				const s = p.daily ??= { last: "", streak: 0, total: 0, costumes: 0 };
				const today = ymd(Date.now()), yest = ymd(Date.now() - 864e5);
				if (s.last && s.last !== today && s.last !== yest) s.streak = 0, s.total = 0, s.last = "";
				return { s, today, done: s.last === today, day: s.last === today ? (s.streak - 1) % 5 + 1 : s.streak % 5 + 1 };
			};
			const pirate = () => {
				const bk = globalThis.mmGame?.book;
				if (!bk?.unlocked || !(p.daily?.costumes > 0) || bk.unlocked.includes("hat-5")) return false;
				bk.unlocked.push("hat-5"), (bk.unread ??= []).push("hat-5"), globalThis.mmSave?.();
				return true;
			};
			const pay = (min, at) => {
				const v = Math.max(5, Math.round(mmRate(p) * min / 60));
				p.coins += v, p.earned += v, g(), dt(at, Math.min(10, v), ut);
				return v;
			};
			const claim = (box) => {
				const { s, today, done, day } = state();
				if (done) return;
				const r = box.getBoundingClientRect(), at = [r.left + r.width / 2, r.top + r.height / 2], got = [];
				const item = (id) => { const k = kl.find((x) => x.id === id); k && Ml(p, k, a().t); };
				if (day === 1) got.push("+" + u(pay(10, at)) + " moedas");
				else if (day === 2) item("fast"), got.push("Isca especial por 15 min");
				else if (day === 3) {
					got.push("+" + u(pay(20, at)) + " moedas");
					const own = Object.keys(p.pets).filter((k) => p.pets[k].skins.length < b[k].skins.length);
					if (own.length) {
						const k = own[Math.floor(Math.random() * own.length)], have = p.pets[k].skins, free = b[k].skins.map((x, i) => i).filter((i) => !have.includes(i)), o = free[Math.floor(Math.random() * free.length)];
						have.push(o), got.push("Nova cor para o " + b[k].name.toLowerCase() + ": " + b[k].skins[o].name);
					} else got.push("+" + u(pay(10, at)) + " moedas do baú");
				} else if (day === 4) item("whistle"), got.push("Apito por 15 min");
				else {
					got.push("+" + u(pay(60, at)) + " moedas");
					const c = p.pirateClock ??= {};
					c.goldNext = Math.min(c.goldNext ?? Infinity, a().t + 60 + Math.floor(Math.random() * 240));
					p.goldRestK && (p.goldRestK.rush = 0);
					got.push("Pirata Dourado chega em até 5 min" + (x().includes("cat") ? " (deixe o gato em terra!)" : ""));
				}
				s.last = today, s.streak++, s.total++;
				if (s.total % 20 === 0) s.costumes = (s.costumes || 0) + 1, got.push(pirate() ? "20 dias seguidos! Fantasia de Capitão Pirata liberada: vista em Personalizar › Chapéu" : "20 dias seguidos! Fantasia exclusiva garantida");
				g(), m(), ut(), render(box, got);
			};
			const render = (box, got) => {
				const { s, done, day } = state();
				const toTwenty = 20 - s.total % 20;
				box.innerHTML = "<small>Presente diário da Benedita</small><h3>" + (done ? "Volte amanhã!" : "Dia " + day + " de 5") + "</h3><ol>" +
					DAYS.map((q, i) => "<li class=\"" + (i + 1 < day || done && i + 1 === day ? "ok" : i + 1 === day ? "now" : "") + "\"><b>" + (i + 1) + "</b><strong>" + q.t + "</strong><span>" + q.d + "</span></li>").join("") + "</ol>" +
					(got ? "<p class=\"mmDailyGot\">" + got.map(l).join("<br>") + "</p>" : "") +
					"<p class=\"mmDailyNote\">Dias seguidos: <b>" + s.total + "</b> · faltam " + toTwenty + " para a <b>fantasia de Capitão Pirata</b>" + (s.costumes ? " (você já garantiu " + s.costumes + ")" : "") + ". Se pular um dia, a sequência zera.</p>" +
					"<button class=\"mmDailyBtn\" type=\"button\">" + (done ? "Fechar" : "Pegar presente") + "</button>";
				box.querySelector(".mmDailyBtn").onclick = () => done ? box.remove() : claim(box);
			};
			const open = () => {
				if (e.getElementById("mmDaily")) return;
				const box = e.createElement("div");
				box.id = "mmDaily", box.setAttribute("role", "dialog"), box.setAttribute("aria-label", "Presente diário");
				t.append(box), render(box);
			};
			globalThis.mmDaily = open;
			const check = () => {
				let tut = {};
				try { tut = JSON.parse(localStorage.getItem("mare-mansa-tutorial") || "{}"); } catch {}
				pirate() && globalThis.mmLegToast?.("Fantasia liberada!", "Capitão Pirata: vista em Personalizar › Chapéu.", "Presente de 20 dias");
				if (e.hidden || !tut.done || e.querySelector("dialog[open]") || e.getElementById("mmDaily")) return;
				state().done || open();
			};
			setTimeout(check, 5e3), setInterval(check, 6e4);
		}
		globalThis.mmChest = (t) => {''')
once('#fishRush b{color:#ffda78;font:400 14px/1 Paytone,Nunito,sans-serif}',
     '#fishRush b{color:#ffda78;font:400 14px/1 Paytone,Nunito,sans-serif}\n'
     '#mmDaily{position:fixed;z-index:70;left:50%;top:50%;transform:translate(-50%,-50%);width:min(600px,94vw);max-height:94vh;overflow:auto;box-sizing:border-box;padding:14px 16px;border-radius:18px;background:linear-gradient(160deg,#0b3a52f5,#041d31f5);border:2px solid #ffd77e;box-shadow:0 8px 30px #000a;color:#f6ecd5;font:700 14px/1.25 Nunito,sans-serif;text-align:center}\n'
     '#mmDaily small{display:block;color:#ffd77e;letter-spacing:.12em;text-transform:uppercase;font-weight:900;font-size:12px}\n'
     '#mmDaily h3{margin:4px 0 10px;font:400 24px/1.1 Paytone,Nunito,sans-serif;color:#fff3cf}\n'
     '#mmDaily ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:6px}\n'
     '#mmDaily li{display:grid;gap:2px;padding:6px 4px;border-radius:12px 4px;border:1px solid #8bdcce55;background:#062536cc;opacity:.75}\n'
     '#mmDaily li b{font:400 18px/1 Paytone,Nunito,sans-serif;color:#9fd6e6}\n'
     '#mmDaily li strong{font-size:13px;color:#fff}\n#mmDaily li span{font-size:11px;color:#bcd3dc;font-weight:600}\n'
     '#mmDaily li.now{opacity:1;border-color:#ffd77e;background:linear-gradient(160deg,#5a4512,#2a2006);box-shadow:0 0 12px #ffc93c88}\n#mmDaily li.now b{color:#ffd77e}\n'
     '#mmDaily li.ok{opacity:1;border-color:#5fe0b0}\n#mmDaily li.ok b{color:#5fe0b0}\n#mmDaily li:last-child strong{color:#ffd77e}\n'
     '#mmDaily .mmDailyGot{margin:10px 0 0;color:#ffe08a;font-weight:900}\n#mmDaily .mmDailyNote{margin:10px 0 0;font-size:12px;color:#cfe3ea;font-weight:600}\n'
     '#mmDaily .mmDailyBtn{margin-top:10px;padding:9px 26px;border-radius:14px;border:0;background:linear-gradient(180deg,#ffe08a,#f5b83d);color:#3a2408;font:400 17px/1 Paytone,Nunito,sans-serif;cursor:pointer}\n'
     '@media(max-height:430px){#mmDaily{padding:8px 12px}#mmDaily h3{font-size:19px;margin:2px 0 6px}#mmDaily li span{display:none}#mmDaily .mmDailyNote{margin-top:6px}}')
# ---------- Fantasia Capitão Pirata (chapéu nº 5): 20 dias seguidos do presente diário (19/12/2026) ----------
once('\t\t"Boina de lã"\n\t],', '\t\t"Boina de lã",\n\t\t"Capitão Pirata"\n\t],')
once('\t\t"b061cb 61378d"\n\t],', '\t\t"b061cb 61378d",\n\t\t"1d1a24 e2b047"\n\t],')
once('sg = Object.keys(ng).flatMap((e) => e === "crew" ? [] : ng[e].slice(1).map((t, n) => e + "-" + (n + 1)))',
     'sg = Object.keys(ng).flatMap((e) => e === "crew" ? [] : ng[e].slice(1).map((t, n) => e + "-" + (n + 1))).filter((k) => k !== "hat-5")')
once('ym("lock") + "Encontre em um baú"', 'ym("lock") + (c === "hat" && i === 5 ? "Presente de 20 dias seguidos" : "Encontre em um baú")')
once('pl(o, t.shirt ? s : 14644230,', 'pl(o, t.shirt || t.hat === 5 && !t.ink?.hat ? s : 14644230,')
once('\tlet n = t.crew === 1, r = t.winter ? [', '\tlet n = t.crew === 1, r = t.winter && t.hat !== 5 ? [')
once('][t.scarf || 0];\n', '][t.scarf || 0];\n\tconst mmPir = t.hat === 5 && !t.ink?.hat;\n\tif (mmPir) o = 9312812, s = 6950939, c = 9312812, l = 2301225, u = 1972516, d = 9312812;\n')
once('\t} else if (t.hat === 1) {', r'''	} else if (mmPir) {
		const K = 1907492, Au = 14855996;
		fl(y, K, 0, .06, 0, .64, .66, .08, 28), G(y, K, 0, .3, 0, .56, .5, .56, 24), fl(y, 9312812, 0, .12, 0, .6, .62, .1, 28);
		for (let k = 0; k < 3; k++) {
			const f = Math.PI / 3 + k * 2 * Math.PI / 3, w = G(y, K, Math.sin(f) * .44, .36, Math.cos(f) * .44, .8, .4, .07, 22);
			w.rotation.order = "YXZ", w.rotation.set(.32, f, 0);
			const a0 = f - Math.PI / 3, a1 = f + Math.PI / 3;
			pl(y, Au, [Math.sin(a0) * .9, .34, Math.cos(a0) * .9], [Math.sin(f) * .58, .72, Math.cos(f) * .58], .026), pl(y, Au, [Math.sin(f) * .58, .72, Math.cos(f) * .58], [Math.sin(a1) * .9, .34, Math.cos(a1) * .9], .026);
		}
		for (let k = 0; k < 3; k++) { const f = k * 2 * Math.PI / 3; G(y, Au, Math.sin(f) * .9, .34, Math.cos(f) * .9, .05); }
		G(y, 16249329, 0, .5, .76, .11, .1, .05, 14);
		for (let e of [-1, 1]) G(y, K, e * .038, .51, .805, .026, .03, .02, 8), pl(y, 16249329, [-.11 * e, .37, .78], [.11 * e, .28, .78], .017);
		G(g, 1446420, .239, .045, .615, .13, .14, .05, 14);
		pl(g, 1446420, [.32, .12, .6], [.62, .22, .16], .02), pl(g, 1446420, [.16, .13, .63], [-.42, .36, .5], .02);
	} else if (t.hat === 1) {''')
once('e.unlocked.filter((e) => !ag(e)).length', 'e.unlocked.filter((e) => !ag(e) && e !== "hat-5").length')

# ---- Farol: caminhada refinada (passos presos ao chao, bota nivelada, braco oposto a perna)
once("""K(i, 7549471, .16, -.32, 0, .396, .242, .306, .082), K(i, i_, .163, -.436, 0, .42, .09, .324, .036), yl(i), {""", """(i.mmA = al(null, .083, -.367, 0)), K(i.mmA, 7549471, .077, .047, 0, .396, .242, .306, .082), K(i.mmA, i_, .08, -.069, 0, .42, .09, .324, .036), yl(i), yl(i.mmA), i.add(i.mmA), {
			ankle: i.mmA,""")
once("""return (e, t) => {
		for (let { hip: n, knee: i, side: a } of r) n.rotation.z = -1.47 * e + a * t * .46, i.rotation.z = 1.395 * e - .44 * Math.max(0, a * t);""", """return (e, t, c) => {
		for (let { hip: n, knee: i, side: a, ankle: o } of r) {
			let m = c?.legs.find((e) => e.sd === a);
			m ? (n.rotation.z = -1.47 * e + m.da, i.rotation.z = 1.395 * e + m.db, o.rotation.z = -(m.da + m.db)) : (n.rotation.z = -1.47 * e + a * t * .46, i.rotation.z = 1.395 * e - .44 * Math.max(0, a * t), o.rotation.z = 0);
		}""")
once("function v_(e, t, n, r, i, a) {", """var mmWalkT = null;
function mmWalk(E, A, D) {
	if (!mmWalkT) {
		let T = [0], px = 0, pz = 0;
		for (let q = 0; q <= 96; q++) {
			let e = q / 96, x = 1.38 - 1.63 * W((e - .24) / .49), z = .014 + 1.1 * W((e - .14) / .24) - 1.55 * W((e - .69) / .26);
			q && T.push(T[q - 1] + Math.hypot(x - px, z - pz)), px = x, pz = z;
		}
		mmWalkT = T;
	}
	let T = mmWalkT, L = T[96], f = nl(E) * 96, q = Math.min(95, Math.floor(f)), s = T[q] + (T[q + 1] - T[q]) * (f - q), n = Math.max(1, Math.round(L / 1.3)), amp = Math.min(.55, L / n / 4 / .79), ph = (A ? -1 : 1) * n * s / L, env = nl(D * 1.6) * W(s / .35) * W((L - s) / .35);
	let leg = (sd) => {
		let u = ((ph + (sd > 0 ? 0 : .5)) % 1 + 1) % 1;
		if (u < .5) return [amp * (1 - 4 * u), 0];
		u = (u - .5) * 2;
		return [-amp * Math.cos(V * u), Math.sin(V * u)];
	};
	let c0 = -.075 * D, foot = (da, db) => {
		let a = -1.47 * D + da, c = a + 1.395 * D + db;
		return .17 + .488 * Math.sin(a) + .083 * Math.sin(c) - .367 * Math.cos(c) + .08 * Math.sin(c0) - .069 * Math.cos(c0) - .045;
	}, legs = [-1, 1].map((sd) => {
		let [o, l] = leg(sd);
		return { sd, da: Math.asin(env * o) + .25 * env * l, db: -1.1 * env * l };
	});
	return { legs, j: env * leg(1)[0] / amp, g: .813 * (foot(0, 0) - Math.min(...legs.map((e) => foot(e.da, e.db)))) };
}
function v_(e, t, n, r, i, a) {""")
once("N = W((E - .125) / .245) * (1 - W((E - .916) / .084));", "N = W((E - .125) / .245) * (1 - W((E - .916) / .084)), mmW = mmWalk(E, A, D);\n\t\tj = mmW.j;")
once(".048 * Math.abs(j)", "mmW.g")
once("i(D, j)", "i(D, j, mmW)")
once("n.grip = g.set(.21 + .29 * j, .108, .493)", "n.grip = g.set(.21 - .24 * j, .108, .493)")
once("o.rotation.y = -(A ? 0 : V * W((E - .14) / .26)) - V / 2 * F", "o.rotation.y = -(A ? 0 : V * W((E - .14) / .26)) - V / 2 * F + (A ? V / 2 * H(V * W((E - .13) / .3)) : 0)")

# ---- Pirata na tela trava a caixinha: so da para espantar
once("""			if (Ne?.gold && !pirateHit.hidden && !e.button) { const q = pirateHit.getBoundingClientRect(); if (e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) { repel$1(!0); return; } }
			let t = p.pile;""", """			if (Ne && !Ne.cat && !Ne.resolved) {
				if (!pirateHit.hidden && !e.button) { const q = pirateHit.getBoundingClientRect(); if (e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) { repel$1(!0); return; } }
				const now = a().t;
				p.pile && now - (globalThis.mmPirLock || -9) > 1.5 && (globalThis.mmPirLock = now, globalThis.mmHaptic?.(1), ht("Caixinha trancada!", "Espante o " + (Ne.gold ? "Pirata Dourado" : "papagaio do pirata") + " primeiro"));
				return;
			}
			let t = p.pile;""")
once("Ne?.gold || repel$1(false), p.pile = 0, p.coins += t,", "p.pile = 0, p.coins += t,")
once('" nele antes do roubo ou recolha a pilha.', '" nele antes do roubo. Enquanto ele estiver na tela, a caixinha fica trancada.')
once("Recolher a pilha não espanta o Pirata Dourado: toque nele, inclusive quando estiver pousado nas moedas.", "Com o pirata na tela a caixinha fica trancada: toque nele, inclusive quando estiver pousado nas moedas.")
once("Se o pirata vier, acerte a ave ou recolha a pilha antes do roubo.", "Se o pirata vier, a caixinha tranca: acerte a ave antes do roubo.")

# ---- Peixe em branco no cartao: se o desenho 3D sair vazio, desenha sem a placa de video
once("const lost = n && gl.isContextLost();", "if (this.mmSoft && performance.now() - this.mmSoft > 3e4) this.mmSoft = 0;\n\t\t\tconst lost = n && (gl.isContextLost() || !!this.mmSoft);")
once("return !!n && !t.isContextLost();", "return !!n && !t.isContextLost() && !this.mmSoft;")
once("""	let m = !sf.gpu && n === 1 ? .625 : n;
	return sf.render(i, 360 * m, 232 * m, 133 * m, .137);""", """	let m = !sf.gpu && n === 1 ? .625 : n, mmOut = sf.render(i, 360 * m, 232 * m, 133 * m, .137), mmNow = performance.now();
	if (sf.gpu && mmNow - (sf.mmSeen || 0) > 900) {
		sf.mmSeen = mmNow;
		let q = (uf.mmQ ||= document.createElement("canvas")), x = q.getContext("2d", { willReadFrequently: !0 });
		q.width = 24, q.height = 16, x.clearRect(0, 0, 24, 16), x.drawImage(mmOut, 0, 0, 24, 16);
		let d = x.getImageData(0, 0, 24, 16).data, z = 0;
		for (let k = 3; k < d.length; k += 4) z += d[k];
		if (z < 255) {
			sf.mmSoft = mmNow, m = n === 1 ? .625 : n;
			return sf.render(i, 360 * m, 232 * m, 133 * m, .137);
		}
	}
	return mmOut;""")

# --- Farol 1,3 vez mais rápido que o Barquinho clássico (antes 1,1) ---
# Vale para as viagens entre pontos de pesca e para as travessias entre mapas.
once('_e = (e, t) => (e ? 1.1 : 1) * (t & 4 ? 1.25 : 1);', '_e = (e, t) => (e ? 1.3 : 1) * (t & 4 ? 1.25 : 1);')
once('leva dois pets, navega 10% mais rápido e recebe', 'leva dois pets, navega 30% mais rápido e recebe')
once('${i ? "+10% de velocidade" : "Velocidade padrão"}', '${i ? "Velocidade ×1,3" : "Velocidade ×1"}')
# ---------- Baús continuam vindo depois de ter todas as peças (21/12/2026) ----------
# Antes: com todas as peças liberadas, o jogo parava de dar baú. Agora o baú cai no mesmo ritmo e,
# sem peça nova, vira "Tesouro do mar": uma cor de bicho que falta ou, se não faltar nenhuma, 10 min de renda na hora.
once('\tlet r = e.unlocked.length + e.crates.length;\n\tif (r >= cg.length) return;',
     '\tlet r = e.unlocked.length + e.crates.length, mmFull = cg.every((t) => e.unlocked.includes(t) || e.crates.some((e) => e.id === t));')
once('\tlet s = cg.filter((t) => !e.unlocked.includes(t) && !e.crates.some((e) => e.id === t)), c = s[Math.floor(a() * s.length)];',
     '\tlet s = cg.filter((t) => !e.unlocked.includes(t) && !e.crates.some((e) => e.id === t)), c = mmFull ? "bonus" : s[Math.floor(a() * s.length)];')
once('if (!(!t || ++t.taps < 4)) return e.crates.shift(), e.unlocked.push(t.id), e.unread.push(t.id), t.id;',
     'if (!(!t || ++t.taps < 4)) return e.crates.shift(), t.id !== "bonus" && (e.unlocked.push(t.id), e.unread.push(t.id)), t.id;')
once('\t\t\ts(l.taps), i(), n(), e.sound && km(l.taps);',
     '\t\t\ts(l.taps), d === "bonus" && (kg("hint").textContent = "Tesouro encontrado!"), i(), n(), e.sound && km(l.taps);')
once('\t\t\t\tif (!u.isConnected || !a.open) return;\n\t\t\t\tlet [s, l] = d.split("-");',
     '''\t\t\t\tif (!u.isConnected || !a.open) return;
\t\t\t\tif (d === "bonus") {
\t\t\t\t\tlet R = globalThis.mmChestFull?.() || { txt: "Tesouro do mar" };
\t\t\t\t\to.innerHTML = `<div class="reward"><div class="count">✦ &nbsp; Tesouro do mar &nbsp; ✦</div><p class="mmLead">Você já tem todas as peças. Este baú trouxe:</p><h3>${R.txt}</h3><div class="seg"><button class="active" id="store">${e.crates.length ? "Próximo baú" : "Voltar ao mar"}</button></div></div>`;
\t\t\t\t\tkg("store").onclick = () => {
\t\t\t\t\t\tc(), kg("strike")?.focus();
\t\t\t\t\t}, kg("store").focus();
\t\t\t\t\treturn;
\t\t\t\t}
\t\t\t\tlet [s, l] = d.split("-");''')
once('\t\tglobalThis.mmChest = (t) => {\n\t\t\tp.chests++;', '''\t\tglobalThis.mmChestFull = () => {
\t\t\tp.chests++;
\t\t\tlet own = Object.keys(p.pets).filter((k) => p.pets[k].skins.length < b[k].skins.length), txt;
\t\t\tif (own.length) {
\t\t\t\tlet k = own[Math.floor(Math.random() * own.length)], have = p.pets[k].skins, free = b[k].skins.map((x, i) => i).filter((i) => !have.includes(i)), o = free[Math.floor(Math.random() * free.length)];
\t\t\t\thave.push(o), txt = "Nova cor para o " + b[k].name.toLowerCase() + ": " + b[k].skins[o].name;
\t\t\t} else {
\t\t\t\tlet v = Math.max(5, Math.round(mmRate(p) * 10 / 60));
\t\t\t\tp.coins += v, p.earned += v, txt = "+" + u(v) + " moedas (10 min de renda)";
\t\t\t}
\t\t\treturn g(), E(), ut(), { txt };
\t\t};
\t\tglobalThis.mmChest = (t) => {
\t\t\tp.chests++;''')
