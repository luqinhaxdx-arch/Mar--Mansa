# Balanceamento — Etapa 1 (economia de moedas). Carregado por build11.py (usa once()).
# Regras do sistema estão em fonte11/BALANCEAMENTO.md.
#
# Renda dos bichos = visitas por hora × valor de cada visita.
#   valor da visita  = (1 + 10% por nível de Petisco) × barco (Farol ×1,5) × mar (Ártico ×1,25)
#   visitas          = base × (1 + 12,5% por nível de Amigo), até o dobro no nível 8
# Gold Fish, papagaio pet, baús, lendas ao vivo e capacidade da caixinha andam junto com o valor.

# ---------- Núcleo (estaleiro) ----------
once('var nd = 1500, rd = [\n\t25,\n\t40,\n\t60\n];\nfunction id(e) {\n\treturn e.active ? 150 : rd[e.upg.caixa] || 25;\n}',
     'var nd = 3500, rd = [25, 40, 60, 90, 130, 180, 250], mmFarol = 1.5, mmFarolCap = 4, mmArtico = 1.25, mmBase = 45;\n'
     '// valor de cada visita (sem o bônus do mar)\n'
     'var mmCollT = -1e9, mmCollN = 0;\n'
     'function mmColl() { let t = performance.now(), b = globalThis.mmGame?.book?.known; if (b && t - mmCollT > 2e3) mmCollT = t, mmCollN = Object.keys(b).length; return 1 + .003 * mmCollN; }\n'
     'function mmIce(e, o = {}) { return 1 + .25 * (o.gelo ?? e.upg?.gelo ?? 0); }\n'
     'function mmVal(e, o = {}) { return (1 + .1 * (o.petisco ?? e.upg?.petisco ?? 0)) * ((o.active ?? e.active) ? mmFarol : 1) * mmColl(); }\n'
     '// valor de cada visita onde o barco está agora (Ártico vale mais)\n'
     'function mmGain(e) { return mmVal(e) * (globalThis.mmGame?.book?.north ? mmArtico : 1); }\n'
     'function mmVis(e, o = {}) { return 1 + .125 * (o.amigo ?? e.upg?.amigo ?? 0); }\n'
     '// renda de referência (moedas por hora de dia, sem itens), para mostrar na loja\n'
     'function mmFishH(e, o = {}) { return 3600 / (65 + 142.5 * (1 - .07 * (o.isca ?? e.upg?.isca ?? 0))) * (1 - .15 * (1 - [0, .2, .35, .5, .65, .8][o.linha ?? e.upg?.linha ?? 0])) / .85; }\n'
     'function mmRate(e, o = {}) { return Math.round((mmBase * mmVis(e, o) + mmFishH(e, o) * 1.24 * mmIce(e, o)) * mmVal(e, o) * (globalThis.mmGame?.book?.north ? mmArtico : 1)); }\n'
     'function mmDisc(e, t) { return [5, 8, 15, 30, 60, 150, 150, 400, 1e3][globalThis.mmSpecies?.[e]?.rank ?? 0] * (t ? 2 : 1); }\n'
     'function mmCapFor(e, L = e.upg?.caixa || 0, active = e.active) { return Math.round((rd[L] || 25) * (active ? mmFarolCap : 1) * mmVal(e, { active })); }\n'
     'function mmGold(g, e) { let k = mmGain(e) * mmVis(e); if (k > 1) { for (let b of g.birds) b.value = Math.max(1, Math.round(b.value * k)); g.cap = g.birds.reduce((s, b) => s + b.value, 0); } return g; }\n'
     'function id(e) {\n\treturn mmCapFor(e);\n}')
once('return e.farol || t.total < 100 || e.coins < 1500 ? !1 :', 'return e.farol || t.total < 100 || e.coins < nd ? !1 :')

# ---------- Amigo dos Animais: 8 níveis, +12,5% cada (até dobrar as visitas) ----------
once('var Ol = [\n\t0,\n\t10,\n\t25,\n\t45,\n\t70\n],', 'var Ol = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100],')
# Apito: deixa de somar chance de visita; passa a dobrar o valor das visitas.
once('return (Ol[e.upg.amigo] || 0) + (e.effects.whistle > t ? 30 : 0);', 'return Ol[e.upg.amigo] || 0;')
once('effect: "+30% de visitas de animais que trazem moedas."', 'effect: "Cada visita de animal traz o dobro de moedas."')

# ---------- Saves antigos: níveis convertidos, nada devolvido nem cobrado ----------
once('\t\t}, Al(p), p.diaryV1 ||= (p.legends = [], !0);',
     '\t\t}, Al(p), p.diaryV1 ||= (p.legends = [], !0);\n'
     '\t\tp.upg.petisco ??= 0, p.upg.gelo ??= 0, p.bal1 || (p.bal1 = 1, p.oldMax = { amigo: +(p.upg.amigo >= 4), caixa: +(p.upg.caixa >= 2) }, p.upg.amigo = [0, 1, 2, 4, 6][p.upg.amigo] ?? p.upg.amigo), p.bal2 || (p.bal2 = 1, p.oldMax ??= {}, p.oldMax.isca = +(p.upg.isca >= 5), p.oldMax.linha = +(p.upg.linha >= 3), p.oldMax.molinete = +(p.upg.molinete >= 3));\n'
     '\t\tlet mmTake = (n = 1) => {\n'
     '\t\t\tlet v = (p.frac || 0) + n * mmGain(p) * (p.effects?.whistle > (a()?.t ?? 0) ? 2 : 1), k = Math.floor(v);\n'
     '\t\t\treturn p.frac = Math.round((v - k) * 1e3) / 1e3, k;\n'
     '\t\t};')

# Conquistas: "Maximize" segue os novos máximos (Caixinha 6, Amigo 8); quem já tinha o máximo antigo mantém.
once('\t\tmaxed: n.filter((e, t) => e >= [\n\t\t\t5,\n\t\t\t3,\n\t\t\t3,\n\t\t\t2,\n\t\t\t4\n\t\t][t]).length,\n\t\tamigo: n[4],',
     '\t\tmaxed: n.filter((t, n) => t >= [8, 5, 5, 6, 8][n] || e.oldMax?.[["isca", "linha", "molinete", "caixa", "amigo"][n]]).length,\n\t\tamigo: e.oldMax?.amigo ? 8 : n[4],')
once('"Maximize Amigo dos Animais",\n\t\t\tt.amigo,\n\t\t\t4', '"Maximize Amigo dos Animais",\n\t\t\tt.amigo,\n\t\t\t8')
# Restaurar backup: a caixinha agora pode guardar bem mais que 150.
once('t.pile > (t.farol ? 150 : 60)', 't.pile > 1e12')

# ---------- Visitas, papagaio pet, Gold Fish, baús, lendas ao vivo ----------
once('Qu(p, t, i) ? xe() ||', 'Qu(p, t, i) ? xe(mmTake()) ||')
once('\t\t\tlet t = p.pile;\n\t\t\treturn p.pile = Math.min(y(), p.pile + e),',
     '\t\t\tlet t = p.pile;\n\t\t\treturn p.pile = Math.max(t, Math.min(y(), p.pile + e)),')
once('r && xe(r) && !e.hidden && t < 1 && n < 1 && ht("+1", "O papagaio trouxe uma moeda");',
     'let mmP = r ? Math.max(1, Math.round(2 * r * mmGain(p))) : 0;\n'
     '\t\t\tmmP && xe(mmP) && !e.hidden && t < 1 && n < 1 && ht("+" + mmP, mmP > 1 ? "O papagaio trouxe moedas" : "O papagaio trouxe uma moeda");')
once('(a = wl(e), ', '(a = mmGold(wl(e), r), ')
once('let e = 3 + Math.floor(c(p.chests * 13 + 3) * 6);', 'let e = Math.round((3 + Math.floor(c(p.chests * 13 + 3) * 6)) * mmGain(p));')
once('let a = ft[r.id] ? 15 : 8;', 'let a = Math.round((ft[r.id] ? 15 : 8) * mmGain(p));')

# ---------- Lendas das expedições: o maior entre 500/1000 e 3 h/6 h da renda ----------
once('var xu = (e) => tu[e][0] < 2 ? 500 : 1e3,',
     'var xu = (e) => { let t = tu[e][0] < 2 ? 500 : 1e3, n = globalThis.mmCoins?.S; return n ? Math.max(t, Math.round(mmRate(n) * 3 * t / 500 / 10) * 10) : t; },')

# ---------- Pirata: passa a cada 2-5 min; leva 1 moeda, ou 5% da pilha acima de 1/4 ----------
once('if (r(o), !n.pile) return null;', 'if (r(o), !n.pile) return null;')
once('let e = Math.min(4, 1 + Math.floor(n.pile / 12));', 'let e = n.pile >= id(n) * .25 ? Math.max(1, Math.round(n.pile * .05)) : 1;')
once('Ele passa a cada 2 a 5 minutos e leva de 1 a 4 moedas.',
     'Ele passa a cada 2 a 5 minutos e leva 1 moeda, ou 5% da pilha se a caixinha passar de 1/4.')
once('A cada 2 a 5 minutos o pirata pode levar de 1 a 4 moedas. Quanto maior a pilha, maior o roubo!',
     'A cada 2 a 5 minutos o pirata leva 1 moeda, ou 5% da pilha se a caixinha passar de 1/4.')
once('power: "A cada 4 minutos, voa por aí e volta trazendo uma moeda para a caixinha."',
     'power: "A cada 4 minutos, voa por aí e volta trazendo o valor de 2 visitas para a caixinha."')

# ---------- Loja: melhorias ----------
once('''				levels: [
					[0, 50],
					[0, 150],
					[0, 250],
					[0, 500]
				],
				now: (e) => "+" + Ol[e] + "% de visitas de animais que deixam moedas na caixinha.",
				next: (e) => "+" + Ol[e + 1] + "% de visitas de animais que trazem moedas."
			},''', '''				levels: [
					[0, 50],
					[0, 120],
					[20, 250],
					[50, 450],
					[90, 800],
					[140, 1400],
					[200, 2400],
					[280, 4e3]
				],
				now: (e) => "+" + String(Ol[e]).replace(".", ",") + "% de visitas de animais. Sua renda: ~" + u(mmRate(p)) + " moedas/h.",
				next: (e) => "+" + String(Ol[e + 1]).replace(".", ",") + "% de visitas (" + (e + 1 >= 8 ? "o dobro" : "+12,5%") + "). Renda: ~" + u(mmRate(p)) + " → ~" + u(mmRate(p, { amigo: e + 1 })) + " moedas/h."
			},
			{
				id: "petisco",
				name: "Petiscos para os bichos",
				levels: Array.from({ length: 150 }, (e, t) => [0, Math.round(60 * 1.2 ** t)]),
				now: (e) => "Cada visita vale " + (1 + e / 10).toLocaleString("pt-BR") + " moeda" + (p.active ? " (×1,5 no Farol)" : "") + ". Sua renda: ~" + u(mmRate(p)) + " moedas/h.",
				next: (e) => "+10% por visita, sem limite de níveis. Renda: ~" + u(mmRate(p)) + " → ~" + u(mmRate(p, { petisco: e + 1 })) + " moedas/h."
			},''')
once('''				levels: [[60, 250], [200, 700]],
				now: (e) => "Cabem " + v[e] + " moedas na caixinha.",
				next: (e) => "Cabem " + v[e + 1] + " moedas na caixinha (hoje " + v[e] + ")."''',
     '''				levels: [
					[0, 120],
					[30, 400],
					[60, 800],
					[100, 1500],
					[150, 2600],
					[220, 4500]
				],
				now: (e) => "Cabem " + u(mmCapFor(p, e)) + " moedas na caixinha (" + v[e] + " visitas" + (p.active ? " ×4 no Farol" : "") + "). A torre para de crescer, o número continua.",
				next: (e) => "Cabem " + u(mmCapFor(p, e + 1)) + " moedas (hoje " + u(mmCapFor(p, e)) + ")."''')
# Ícone do Petisco
once('\t\t\tcaixa: "<svg viewBox=\\"0 0 24 24\\"><path d=\\"M3.5 9.5h17v10',
     '\t\t\tpetisco: "<svg viewBox=\\"0 0 24 24\\"><path d=\\"M3.5 12.5q4.5-6 11-3.6l3.6-2.6q.6 3.3-.6 4.9q1.2 1.8.6 5l-3.6-2.6q-6.5 2.4-11-1.1Z\\" fill=\\"#f0b35b\\" stroke=\\"#6b3d1c\\" stroke-width=\\".9\\"/><circle cx=\\"7\\" cy=\\"11.6\\" r=\\".9\\" fill=\\"#6b3d1c\\"/><path d=\\"M9.6 10.4l1.2 2.4M11.6 10l1.2 2.4\\" stroke=\\"#b8651c\\" stroke-width=\\".8\\" stroke-linecap=\\"round\\"/></svg>",\n'
     '\t\t\tcaixa: "<svg viewBox=\\"0 0 24 24\\"><path d=\\"M3.5 9.5h17v10')
# A Caixinha agora melhora nos dois barcos (o Farol multiplica por 4).
once('\t\t\t\tif (p.active && t.id === "caixa") return "<article class=\\"mmCard\\">', '\t\t\t\tif (!1) return "<article class=\\"mmCard\\">')
once('\t\t\t\tif (p.active && t.id === "caixa") return !1;\n', '')
# Petisco não tem bolinhas de nível (é infinito); números romanos até X.
once('i = "<span class=\\"mmLv\\">" + t.levels.map(', 'i = t.levels.length > 12 ? "" : "<span class=\\"mmLv\\">" + t.levels.map(')
once('''		let At = (e) => [
			"",
			"I",
			"II",
			"III",
			"IV",
			"V"
		][e] || e,''', '''		let At = (e) => [
			"",
			"I",
			"II",
			"III",
			"IV",
			"V",
			"VI",
			"VII",
			"VIII",
			"IX",
			"X"
		][e] || e,''')
once('<p class=\\"mmLead\\">Use moedas para melhorar a pesca e o barco. Você recebe 5 moedas na carteira por cada conquista, espécie ou variante nova. As moedas dos animais vão para a caixinha.</p>',
     '<p class=\\"mmLead\\">Use moedas para melhorar a pesca e o barco. Sua renda hoje (bichos e peixes): <b>~" + u(mmRate(p)) + " moedas/h</b> de dia. Cada espécie ou variante nova paga de 5 a 1.000 moedas, conforme a raridade.</p>')

# ---------- Loja: Farol ----------
once('let t = !!p.active, n = !p.farol, r = e >= 100 && p.coins >= 1500;', 'let t = !!p.active, n = !p.farol, r = e >= 100 && p.coins >= nd;')
once('<span>${i ? "+10% de velocidade" : "Velocidade padrão"}</span><span>${i ? "2 pets" : "1 pet"}</span><span>${i ? 150 : v[p.upg.caixa]} moedas</span>',
     '<span>${i ? "+10% de velocidade" : "Velocidade padrão"}</span><span>${i ? "Visitas ×1,5" : "Visitas ×1"}</span><span>${i ? "2 pets" : "1 pet"}</span><span>${u(mmCapFor(p, p.upg.caixa, i))} moedas</span>')
once('return !p.farol && e >= 100 && p.coins >= 1500 ||', 'return !p.farol && e >= 100 && p.coins >= nd ||')

# ---------- Torre de moedas: cresce até encher o convés; depois só o número sobe ----------
once('\t\t\tlet s = p.active ? se : ce, c = p.pile, l = r * .118,', '\t\t\tlet s = p.active ? se : ce, c = Math.min(p.pile, s.length * 10), l = r * .118,')
once(', ye = (e, t) => {\n\t\t\tlet n = p.active ? se : ce,', ', ye = (e, t) => {\n\t\t\te = Math.min(e, (p.active ? se : ce).length * 10 - 1);\n\t\t\tlet n = p.active ? se : ce,')
once('let m = p.pile >= y() ? "Cheia" : String(p.pile);', 'let m = p.pile >= y() ? "Cheia" : p.pile.toLocaleString("pt-BR");')

# ---------- HUD: contador de moedas separado da Loja ----------
# O botão de moedas (#shop) vira só contador: passar o mouse mostra a renda por hora; tocar/clicar
# alterna entre "moedas que você tem" e "moedas por hora". A Loja ganha botão próprio (#mmShopBtn):
# no PC fica ao lado do contador, lá em cima; no celular fica ao lado do Mapa (onde no PC fica o zoom).
once('wt.innerHTML = "<i>" + St + "</i><span id=\\"coinCount\\">" + u(p.coins) + "</span><b id=\\"shopDot\\" hidden></b>"',
     'wt.innerHTML = "<i>" + St + "</i><span id=\\"coinCount\\">" + u(p.coins) + "</span>"')
once('wt.className = "entry", wt.id = "shop", wt.title = "Loja do Porto", wt.setAttribute("aria-label", "Moedas e Loja do Porto"),',
     'wt.className = "entry", wt.id = "shop", wt.title = "Moedas", wt.setAttribute("aria-label", "Moedas"),')
once('let lt = () => e.getElementById("coinCount");',
     'let lt = () => e.getElementById("coinCount"), mmHudRate = () => {\n'
     '\t\t\tlet t = e.getElementById("coinCount"), s = e.getElementById("shop"), n = p.effects?.whistle > (a()?.t ?? 0), r = u(mmRate(p) * (n ? 2 : 1));\n'
     '\t\t\tif (!t || !s) return;\n'
     '\t\t\tlet i = "Você faz ~" + r + " moedas por hora (bichos e peixes, de dia)" + (n ? " · Apito ativo ×2" : "") + ". " + (p.rateView ? "Clique para ver suas moedas." : "Clique para ver por hora.");\n'
     '\t\t\ts.title !== i && (s.title = i), s.classList.toggle("mmRateMode", !!p.rateView), s.classList.toggle("mmBoost", n);\n'
     '\t\t\tp.rateView && (t.textContent = "+" + r + "/h");\n'
     '\t\t};\n'
     '\t\tsetInterval(mmHudRate, 3e3);')
once('t.textContent = u(p.coins);', 't.textContent = u(p.coins), mmHudRate();')
SHOP_SVG = ('<svg viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">'
            '<path d=\\"M4.2 10.2h15.6v9.6q0 1.2-1.2 1.2H5.4q-1.2 0-1.2-1.2Z\\" fill=\\"#e6f7ff\\" stroke=\\"#0b4a5c\\" stroke-width=\\".9\\"/>'
            '<path d=\\"M9.6 21v-5.4q0-.8.8-.8h3.2q.8 0 .8.8V21\\" fill=\\"#2c8fb5\\" stroke=\\"#0b4a5c\\" stroke-width=\\".8\\"/>'
            '<path d=\\"M3 7.2 5 3h14l2 4.2q0 2.4-2.25 2.4T16.5 7.2q0 2.4-2.25 2.4T12 7.2q0 2.4-2.25 2.4T7.5 7.2q0 2.4-2.25 2.4T3 7.2Z\\" fill=\\"#e0522f\\" stroke=\\"#7a2410\\" stroke-width=\\".9\\" stroke-linejoin=\\"round\\"/>'
            '<path d=\\"M7.5 7.2 8.6 3M12 7.2V3M16.5 7.2 15.4 3\\" stroke=\\"#fff1dc\\" stroke-width=\\"1.4\\"/>'
            '<circle cx=\\"16.9\\" cy=\\"13.6\\" r=\\"1.9\\" fill=\\"#ffd75e\\" stroke=\\"#6b3d1c\\" stroke-width=\\".7\\"/></svg>')
once('wt.onclick = () => Pt();',
     'wt.onclick = () => {\n'
     '\t\t\tp.rateView = !p.rateView, g(), ut();\n'
     '\t\t\tlet t = e.createElement("div"), n = wt.getBoundingClientRect();\n'
     '\t\t\te.querySelectorAll(".mmCoinHint").forEach((e) => e.remove()), t.className = "mmCoinHint", t.textContent = p.rateView ? "Moedas por hora" : "Suas moedas", t.style.left = n.left + n.width / 2 + "px", t.style.top = n.bottom + 6 + "px", e.body.append(t), setTimeout(() => t.remove(), 1600);\n'
     '\t\t};\n'
     '\t\tlet mmShopB = e.createElement("button");\n'
     '\t\tmmShopB.className = "entry", mmShopB.id = "mmShopBtn", mmShopB.type = "button", mmShopB.title = "Loja do Porto", mmShopB.setAttribute("aria-label", "Loja do Porto"), '
     'mmShopB.innerHTML = "<i>' + SHOP_SVG + '</i><span>Loja</span><b id=\\"shopDot\\" hidden></b>", mmShopB.onclick = () => Pt();\n'
     '\t\tlet mmPlaceShop = () => {\n'
     '\t\t\tlet t = e.getElementById("zoom"), n = t && getComputedStyle(t).display === "none", r = e.getElementById("mapBtn");\n'
     '\t\t\tn && r ? r.nextElementSibling !== mmShopB && r.after(mmShopB) : wt.nextElementSibling !== mmShopB && wt.after(mmShopB);\n'
     '\t\t\tmmShopB.classList.toggle("mmDockShop", !!n);\n'
     '\t\t};\n'
     '\t\tmmPlaceShop(), addEventListener("resize", mmPlaceShop), setTimeout(mmPlaceShop, 500), setTimeout(() => Lt(), 0);')
# Tutorial: o passo das moedas fala do contador; o da Loja aponta para o botão novo.
once('text: "Os animais deixam moedas na caixinha. " + o + " na pilha para guardar antes que o papagaio do pirata apareça! Na Loja do Porto há melhorias e pets. Com 100 capturas e 1.500 moedas, você pode comprar o Farol."',
     'text: "Os animais deixam moedas na caixinha. " + o + " na pilha para guardar antes que o papagaio do pirata apareça! " + o + " neste contador para ver quantas moedas você faz por hora."')
once('\t\t\t\tel: "#shop",\n\t\t\t\ttext: "Na aba Itens,',
     '\t\t\t\tel: "#mmShopBtn",\n\t\t\t\ttext: "Na Loja do Porto há melhorias, pets e barcos. Com 100 capturas e 3.500 moedas, você pode comprar o Farol. Na aba Itens,')

# ---------- Cartão do peixe pescado: posição original (abaixo da barra de cima); no celular deitado
# fica ~20% menor para não cobrir o barco ----------
once('Cv.style.width = o * 560 + "px", Cv.style.left = s + "px",',
     'Cv.style.width = o * (innerHeight < 520 ? .78 : 1) * 560 + "px", Cv.style.left = s + "px",')

# =====================================================================================
# Etapa 2 (pesca): peixe vale moeda, descoberta pela raridade, mais níveis de pesca,
# itens com preço pela renda, pets e Farol mais caros para manter o ritmo.
# =====================================================================================
# Nota da fisgada (4 perfeita, 3 boa) vai junto com a captura.
once('\tland() {\n\t\tlet e = this.book,', '\tland() {\n\t\tthis.mmGrade = this.book.castAction?.[3] || 0;\n\t\tlet e = this.book,')
once('\t\t\tdist: this.previous.dist,', '\t\t\tdist: this.previous.dist,\n\t\t\tgrade: this.mmGrade || 0,')
# Moedas do peixe vão para a caixinha (perfeita ×2, boa ×1,5, variante ×2).
once('\t\tlet mmTake = (n = 1) => {',
     '\t\tlet mmFish = (c) => {\n'
     '\t\t\tlet s = globalThis.mmSpecies?.[c?.id];\n'
     '\t\t\tif (!s) return;\n'
     '\t\t\tlet k = p.combo || 0, w = Date.now();\n'
     '\t\t\tw - (p.comboAt || 0) > 6e5 && (k = 0), p.comboAt = w, p.combo = c.escaped ? 0 : c.grade === 4 ? Math.min(10, k + 1) : c.grade === 3 ? k : 0;\n'
     '\t\t\tif (c.escaped) return;\n'
     '\t\t\tlet t = c.grade === 4 ? 2 : c.grade === 3 ? 1.5 : 1, x = 1 + p.combo / 10, n = (p.ffrac || 0) + [.4, .8, 2.5, 7, 20, 80, 80, 400, 1500][s.rank] * (c.variant ? 2 : 1) * t * x * mmIce(p) * mmGain(p), r = Math.floor(n);\n'
     '\t\t\tp.ffrac = Math.round((n - r) * 1e3) / 1e3;\n'
     '\t\t\tlet q = p.combo > 1 ? "Combo ×" + x.toLocaleString("pt-BR") + " · " : k > 2 && !p.combo ? "Combo perdido · " : "";\n'
     '\t\t\tr > 0 && xe(r) && !e.hidden && setTimeout(() => ht("+" + u(r) + (r > 1 ? " moedas" : " moeda"), q + (t === 2 ? "Fisgada perfeita: o peixe vale o dobro" : t > 1 ? "Boa fisgada: +50% no peixe" : "Pelo peixe, na caixinha")), 1400);\n'
     '\t\t};\n'
     '\t\tlet mmTake = (n = 1) => {')
once('globalThis.mmPay = () => {\n\t\t\tld(p, S)', 'globalThis.mmPay = (c) => {\n\t\t\tc && mmFish(c), ld(p, S)')
# Descoberta paga pela raridade (5 a 1.000; variante nova vale o dobro). Conquistas seguem 5.
once('let n = e.discoveries ??= {}, r = 0, i = (e) => {\n\t\tn[e] || (n[e] = 1, r += 5);\n\t};',
     'let n = e.discoveries ??= {}, r = 0, i = (e, t = 5) => {\n\t\tn[e] || (n[e] = 1, r += t);\n\t};')
once('for (let n of t) i(e + "-" + n);', 'for (let n of t) i(e + "-" + n, mmDisc(+e, +n));')
once('d && hf(e, "+5 moedas", 148, 26,', 'd && hf(e, "+" + mmDisc(s, l).toLocaleString("pt-BR") + " moedas", 148, 26,')
# Linha e Molinete com 5 níveis.
once('(l >>> 0) / 4294967296 < [\n\t\t\t0,\n\t\t\t.2,\n\t\t\t.35,\n\t\t\t.5\n\t\t][n]', '(l >>> 0) / 4294967296 < [0, .2, .35, .5, .65, .8][n]')
once('ge = (e) => [\n\t0,\n\t.15,\n\t.25,\n\t.35\n][e]', 'ge = (e) => [0, .15, .25, .35, .42, .5][e]')
once('\t\t\t\tlevels: [\n\t\t\t\t\t[20, 100],\n\t\t\t\t\t[50, 200],\n\t\t\t\t\t[120, 400],\n\t\t\t\t\t[250, 800],\n\t\t\t\t\t[500, 1500]\n\t\t\t\t],',
     '\t\t\t\tlevels: [[20, 100], [50, 250], [120, 600], [250, 1400], [500, 3e3], [800, 6e3], [1200, 12e3], [1800, 24e3]],')
once('next: (e) => "Peixes mordem " + (e + 1) * 7 + "% mais rápido. Não muda a raridade."',
     'next: (e) => "Peixes mordem " + (e + 1) * 7 + "% mais rápido. Renda: ~" + u(mmRate(p)) + " → ~" + u(mmRate(p, { isca: e + 1 })) + " moedas/h."')
once('\t\t\t\tlevels: [\n\t\t\t\t\t[40, 150],\n\t\t\t\t\t[150, 450],\n\t\t\t\t\t[350, 1e3]\n\t\t\t\t],',
     '\t\t\t\tlevels: [[40, 150], [150, 500], [350, 1500], [700, 4e3], [1200, 1e4]],')
once('"% mais longa e " + [\n\t\t\t\t\t0,\n\t\t\t\t\t20,\n\t\t\t\t\t35,\n\t\t\t\t\t50\n\t\t\t\t][e] + "% menos peixes escapando."',
     '"% mais longa e " + [0, 20, 35, 50, 65, 80][e] + "% menos peixes escapando."')
once('"%) e " + [\n\t\t\t\t\t20,\n\t\t\t\t\t35,\n\t\t\t\t\t50\n\t\t\t\t][e] + "% menos peixes escapando."',
     '"%) e " + [20, 35, 50, 65, 80][e] + "% menos peixes escapando."')
once('\t\t\t\tlevels: [\n\t\t\t\t\t[30, 120],\n\t\t\t\t\t[120, 350],\n\t\t\t\t\t[300, 900]\n\t\t\t\t],',
     '\t\t\t\tlevels: [[30, 120], [120, 400], [300, 1200], [600, 3500], [1e3, 9e3]],')
# Pets ~30% mais caros (o dinheiro dos peixes entra cedo).
once('\t\t\t\tneed: 100,\n\t\t\t\tprice: 500,', '\t\t\t\tneed: 100,\n\t\t\t\tprice: 650,')
once('\t\t\t\tneed: 120,\n\t\t\t\tprice: 750,', '\t\t\t\tneed: 120,\n\t\t\t\tprice: 1e3,')
once('\t\t\t\tneed: 150,\n\t\t\t\tprice: 1e3,', '\t\t\t\tneed: 150,\n\t\t\t\tprice: 1300,')
# Itens: ~10 minutos da sua renda (mínimo = preço antigo), com a mesma alta por compra.
once('return Math.round(t.cost * 1.05 ** Math.min(n, 5) * 1.1 ** Math.max(0, n - 5));',
     'return Math.round(Math.max(t.cost, mmRate(e) / 6) * 1.05 ** Math.min(n, 5) * 1.1 ** Math.max(0, n - 5));')

# =====================================================================================
# Etapa 3 (combos e fim de jogo): combo de fisgadas perfeitas, Caixa de gelo (infinita)
# e bônus da coleção (+0,3% de renda por espécie descoberta).
# =====================================================================================
# Caixa de gelo: melhoria infinita (+25% nas moedas de cada peixe), libera com 500 peixes.
once('\t\t\t{\n\t\t\t\tid: "caixa",\n\t\t\t\tname: "Caixinha maior",',
     '\t\t\t{\n'
     '\t\t\t\tid: "gelo",\n'
     '\t\t\t\tname: "Caixa de gelo",\n'
     '\t\t\t\tlevels: Array.from({ length: 150 }, (e, t) => [500, Math.round(300 * 1.18 ** t)]),\n'
     '\t\t\t\tnow: (e) => "Peixe fresquinho vale mais: +" + e * 25 + "% nas moedas de cada peixe. Sua renda: ~" + u(mmRate(p)) + " moedas/h.",\n'
     '\t\t\t\tnext: (e) => "+25% nas moedas de cada peixe, sem limite de níveis. Renda: ~" + u(mmRate(p)) + " → ~" + u(mmRate(p, { gelo: e + 1 })) + " moedas/h."\n'
     '\t\t\t},\n'
     '\t\t\t{\n\t\t\t\tid: "caixa",\n\t\t\t\tname: "Caixinha maior",')
once('\t\t\tcaixa: "<svg viewBox=\\"0 0 24 24\\"><path d=\\"M3.5 9.5h17v10',
     '\t\t\tgelo: "<svg viewBox=\\"0 0 24 24\\"><rect x=\\"3.5\\" y=\\"8\\" width=\\"17\\" height=\\"12\\" rx=\\"2\\" fill=\\"#7cc8e8\\" stroke=\\"#12344c\\" stroke-width=\\"1\\"/><rect x=\\"2.8\\" y=\\"6\\" width=\\"18.4\\" height=\\"3.6\\" rx=\\"1.4\\" fill=\\"#eaf7ff\\" stroke=\\"#12344c\\" stroke-width=\\"1\\"/><path d=\\"M9.5 6V4.6h5V6\\" fill=\\"none\\" stroke=\\"#12344c\\" stroke-width=\\"1\\"/><path d=\\"M8 13.5l1.6 1.6M8 15.1l1.6-1.6M14.4 12.6l2 2M14.4 14.6l2-2\\" stroke=\\"#fff\\" stroke-width=\\".9\\" stroke-linecap=\\"round\\"/></svg>",\n'
     '\t\t\tcaixa: "<svg viewBox=\\"0 0 24 24\\"><path d=\\"M3.5 9.5h17v10')
# Loja: explica combo e coleção.
once('Cada espécie ou variante nova paga de 5 a 1.000 moedas, conforme a raridade.</p>',
     'Cada espécie ou variante nova paga de 5 a 1.000 moedas, conforme a raridade. Sua coleção dá <b>+" + String(Math.round((mmColl() - 1) * 1e3) / 10).replace(".", ",") + "%</b> de renda (0,3% por espécie). Fisgadas perfeitas seguidas fazem combo: até ×2 nas moedas do peixe" + ((p.combo || 0) > 1 ? " (agora ×" + (1 + p.combo / 10).toLocaleString("pt-BR") + ")" : "") + ".</p>')
