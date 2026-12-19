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
# ---------- Caixinha inicial menor: 60 visitas (19/12/2026) ----------
once('rd = [\n\t120,\n\t180,\n\t250,\n\t350,\n\t500,\n\t700,\n\t1e3\n]',
     'rd = [\n\t60,\n\t100,\n\t160,\n\t250,\n\t400,\n\t650,\n\t1e3\n]')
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
