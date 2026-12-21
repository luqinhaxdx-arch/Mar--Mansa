# Chalana (barco 3): casa flutuante com terraço. Desenho e varas extras em chalana/chalana.js.
# gear.chalana = 1 junto com gear.cabin = true (a Chalana reaproveita a lógica do Farol no térreo).
# Estado nas moedas (mare-mansa-moedas): chalana (comprada), ch (em uso), rods (0 a 2), rodSt (cor de cada vara).
# No livro: gear.chalana / gear.rods / gear.rodSt (espelho para o desenho) e chFast (velocidade da última partida).
# Nenhuma chave de save muda; só campos novos opcionais. castAction continua igual (o backup valida esse campo).
js = (here / 'chalana' / 'chalana.js').read_text(encoding='utf-8')
once('function mmSmoother(root, sh, fo) {', js + 'function mmSmoother(root, sh, fo) {')

def mm_between(a, b, new):
    global h
    assert h.count(a) == 1, (a[:80], h.count(a))
    i = h.index(a)
    j = h.index(b, i) + len(b)
    h = h[:i] + new + h[j:]

# ---------------------------------------------------------------- modelo 3D
once('\tr ? h_(n, e, I_(e)) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);',
     '\tr ? (e.chalana ? mmChalana(n, e, I_(e)) : h_(n, e, I_(e))) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);\n\tlet mmCL = r && e.chalana ? mmChalanaLive(t, e) : null;')
once('let i = r ? g_(t, e) : null, a = r ? al(t, -2.448, 5.09, .3)',
     'let i = r ? e.chalana ? mmChDoor(t, e) : g_(t, e) : null, a = r ? e.chalana ? al(t, ...mmChPts.flag) : al(t, -2.448, 5.09, .3)')
# porta da Chalana gira na dobradiça; a do Farol continua correndo de lado
once('\t\tf.position.x = -.25 - 1.433 * N;', '\t\tf.mmHinge ? f.mmHinge(N) : f.position.x = -.25 - 1.433 * N;')
once('\t\tboat: t,\n\t\tmmS: mmS,', '\t\tboat: t,\n\t\tmmS: mmS,\n\t\tmmCL: mmCL,')

# ---------------------------------------------------------------- tela: barco maior (mesma escala do Farol, casco mais comprido)
# nas telas estreitas, empurra o centro do barco para a direita só o bastante para a popa e as varas caberem
once('ue = oe * (.459 - ce * .039), de = se * (.462',
     'ue = Math.max(oe * (.459 - ce * .039), c.chalana && c.cabin ? le * 7.35 + 8 : 0), de = se * (.462')
once('\t\t\tcastX: Math.min((me ? 7 : 5.74)',
     '\t\t\tchalana: !!(me && c.chalana),\n\t\t\tmmCW: me && c.chalana ? mmChWin : null,\n\t\t\tcastX: Math.min((me ? 7 : 5.74)')
once('globalThis.mmPose?.(a.boat, I), a.boat.localToWorld(me ? T.set(.402, 4.3, -.64) : T.set(-2.797, 2.035, -.42)), a.boat.localToWorld(me ? E.set(2.175, 1.08, .67) : E.set(-1.64, 1.67, .02)), a.boat.localToWorld(me ? D.set(.27, 4.03, .53) : D.set(',
     'globalThis.mmPose?.(a.boat, I), globalThis.mmChRoofX = I.chalana ? I.X + I.u * .95 : null, I.chalana && globalThis.mmRodsPose?.(a, I), a.boat.localToWorld(me ? I.chalana ? T.set(...mmChPts.lamp) : T.set(.402, 4.3, -.64) : T.set(-2.797, 2.035, -.42)), a.boat.localToWorld(me ? E.set(2.175, 1.08, .67) : E.set(-1.64, 1.67, .02)), a.boat.localToWorld(me ? I.chalana ? D.set(...mmChPts.gull) : D.set(.27, 4.03, .53) : D.set(')
once('me && a.boat.localToWorld(O.set(-1.875, 4.84, -.61));',
     'me && a.boat.localToWorld(I.chalana ? O.set(...mmChPts.smoke) : O.set(-1.875, 4.84, -.61));')
once('let e = i.render(a.boat, _e, Math.ceil(_e * 7.55 / 9), _e / 9, X_, 2.47, 0);',
     'let e = I.mmCW ? i.render(a.boat, Math.ceil(_e * I.mmCW[1] / 9), Math.ceil(_e * 7.55 / 9), _e / 9, X_, 2.47, I.mmCW[0] + I.mmCW[1] / 2) : i.render(a.boat, _e, Math.ceil(_e * 7.55 / 9), _e / 9, X_, 2.47, 0);')
once('r.drawImage(v, ue - le * 4.5, ve - le * 6.245, le * 9, le * 7.55);',
     'r.drawImage(v, ue + le * (I.mmCW ? I.mmCW[0] : -4.5), ve - le * 6.245, le * (I.mmCW ? I.mmCW[1] : 9), le * 7.55);')
# caixinha de moedas no terraço da Chalana
once('}, le, me ? 1.44 : c.cooler === 1 ? 1.975', '}, le, me ? I.chalana ? 3.62 : 1.44 : c.cooler === 1 ? 1.975')
# varas extras: linha, boia e peixe desenhados com a mesma função da vara principal
once('\t\t}, s), ap(r, I, ve, a.expression)',
     '\t\t}, s), globalThis.mmRodsDraw?.(r, I, m, ge, (P) => [ue + le * P.x, ve - le * Z_(P)]), ap(r, I, ve, a.expression)')
# reflexo e espuma acompanham o casco mais comprido
once('let c = a - 4.5 * s, l = o - s * (r.Y + .043);',
     'let c = a + (t.mmCW ? t.mmCW[0] : -4.5) * s, l = o - s * (r.Y + .043), mmW = (t.mmCW ? t.mmCW[1] : 9) * s;')
once('c + H(r + t.t * 5) * i * s * .31, l + a * .42, 9 * s, s * .043)',
     'c + H(r + t.t * 5) * i * s * .31, l + a * .42, mmW, s * .043)')
once('s = i * ((t.cabin ? 3.28 : 2.29) + .4 * r.y',
     's = i * ((t.chalana ? i > 0 ? 4.15 : 5.95 : t.cabin ? 3.28 : 2.29) + .4 * r.y')
once('i = t.cabin ? -3.48 + r.x * 7 : -2.6 + r.x * 5.4',
     'i = t.chalana ? -5.85 + r.x * 9.95 : t.cabin ? -3.48 + r.x * 7 : -2.6 + r.x * 5.4')
# prévias (loja e personalização) enquadram o barco inteiro
once('].includes(n), l = o / (n === "boat" ? 6.4 : t.cabin ? c ? 6.21 : 3.52',
     '].includes(n), mmQ = t.chalana && t.cabin && c, l = o / (mmQ ? 7.7 : n === "boat" ? 6.4 : t.cabin ? c ? 6.21 : 3.52')
once('n === "cooler" ? .26 : .12, t.cabin ? c ? 2.42 : 2.35',
     'n === "cooler" ? .26 : .12, mmQ ? 2.62 : t.cabin ? c ? 2.42 : 2.35')
once(': c ? 1.96 : n === "pants" ? 1.48 : 2.07, t.cabin ? c ? .17 : 1.36',
     ': c ? 1.96 : n === "pants" ? 1.48 : 2.07, mmQ ? -1.05 : t.cabin ? c ? .17 : 1.36')

# ---------------------------------------------------------------- velocidade ×1,6 (×2 com vento)
once('_e = (e, t) => (e ? 1.3 : 1) * (t & 4 ? 1.25 : 1);', '_e = (e, t) => (e === 2 ? 1.6 : e ? 1.3 : 1) * (t & 4 ? 1.25 : 1);')
once('x = t ? (20 + 70 * m()) / _e(p?.[5], p?.[6]) : 0', 'x = t ? (20 + 70 * m()) / _e(p?.[5] && p.mmCh ? 2 : p?.[5], p?.[6]) : 0')
once('ve(this.seed, e.turns, e.ended + n, this.origin, !0, t, i, !0, !0, e.castAction)',
     've(this.seed, e.turns, e.ended + n, this.origin, !0, t, i, !0, !0, e.castAction && e.chFast ? Object.assign([...e.castAction], { mmCh: 1 }) : e.castAction)')
once('_e(f.fast ?? e.castAction?.[5], f.wind ?? e.castAction?.[6])',
     '_e(f.fast ?? (e.castAction?.[5] && e.chFast ? 2 : e.castAction?.[5]), f.wind ?? e.castAction?.[6])')
once('\t\t\t\t\tfast: !!t.gear.cabin,', '\t\t\t\t\tfast: t.gear.cabin ? t.gear.chalana ? 2 : 1 : 0,')
once('\t\t])[5] = 1), this.previous = this.p, e.turns++',
     '\t\t])[5] = 1), e.gear.cabin && e.gear.chalana ? e.chFast = 1 : delete e.chFast, this.previous = this.p, e.turns++')
# varas extras andam junto com o relógio do jogo (inclusive na volta de um tempo fora)
once('this.onElapsed?.(this.t - n), this.guardLine?.(this, s), s;',
     'this.onElapsed?.(this.t - n), this.guardLine?.(this, s), globalThis.mmRodsTick?.(this, s), s;')

# ---------------------------------------------------------------- bônus: moedas ×1,75 e caixinha ×2,5
once('* (o.active ?? e.active ? mmFarol : 1) * mmColl();',
     '* (o.active ?? e.active ? (o.ch ?? e.ch) ? mmChK.val : mmFarol : 1) * mmColl();')
once('function mmCapFor(e, L = e.upg?.caixa || 0, active = e.active) {\n\treturn Math.round((rd[L] || 20) * mmVisV * (active ? mmFarolCap : 1) * mmVal(e, { active }));',
     'function mmCapFor(e, L = e.upg?.caixa || 0, active = e.active, ch = active && e.ch) {\n\treturn Math.round((rd[L] || 20) * mmVisV * (active ? ch ? mmChK.cap : mmFarolCap : 1) * mmVal(e, { active, ch: ch ? 1 : 0 }));')
once('(p.active ? " (×1,5 no Farol)" : "")', '(p.ch ? " (×1,75 na Chalana)" : p.active ? " (×1,5 no Farol)" : "")')
once('(p.active ? " ×2 no Farol" : "")', '(p.ch ? " ×2,5 na Chalana" : p.active ? " ×2 no Farol" : "")')

# ---------------------------------------------------------------- barcos: estado, compra e troca
once('return e.active ? (e.companions ?? []).filter((t) => e.pets[t]).slice(0, 2) :',
     'return e.active ? (e.companions ?? []).filter((t) => e.pets[t]).slice(0, e.ch ? 3 : 2) :')
once('else if (n.length < 2) e.companions = [...n, t];', 'else if (n.length < (e.ch ? 3 : 2)) e.companions = [...n, t];')
once('''function cd(e, t, n) {
	if (n && !e.farol) return !1;
	e.active = t.gear.cabin = n;''', '''function cd(e, t, n) {
	n === 2 && !e.chalana && (n = !!e.farol);
	if (n === !0 && !e.farol) return !1;
	e.active = t.gear.cabin = !!n, n === 2 ? (e.ch = 1, t.gear.chalana = 1) : (delete e.ch, delete t.gear.chalana);
	e.rods ? (t.gear.rods = e.rods, t.gear.rodSt = [...(e.rodSt || [0, 0])]) : (delete t.gear.rods, delete t.gear.rodSt);''')
once('cd(p, S, !!(p.farol && p.active));', 'cd(p, S, p.ch && p.chalana && p.active ? 2 : !!(p.farol && p.active));')
# pets: cada um no seu lugar da Chalana; caixinha com 15 pilhas no terraço
once('Ke = (e) => p.active ? x().indexOf(e) === 0 ? [', 'Ke = (e) => p.ch ? mmChPet(e) : p.active ? x().indexOf(e) === 0 ? [')
once('''			e = Math.min(e, (p.active ? se : ce).length * 10 - 1);
			let n = p.active ? se : ce,''', '''			e = Math.min(e, (p.ch ? mmChPile : p.active ? se : ce).length * 10 - 1);
			let n = p.ch ? mmChPile : p.active ? se : ce,''')
once('let s = p.active ? se : ce, c = Math.min(p.pile, s.length * 10)', 'let s = p.ch ? mmChPile : p.active ? se : ce, c = Math.min(p.pile, s.length * 10)')
once('le(p.active ? -2.92 : -1.64, de + .3, 0)', 'le(p.ch ? -.62 : p.active ? -2.92 : -1.64, de + .3, 0)')
once('Seu barco leva <b>" + (p.active ? "2 pets" : "1 pet")', 'Seu barco leva <b>" + (p.ch ? "3 pets" : p.active ? "2 pets" : "1 pet")')
once('(p.active && !o && x().length >= 2 ? " disabled" : "") + ">" + (o ? "Retirar do barco" : p.active && x().length >= 2 ? "Sem vaga"',
     '(p.active && !o && x().length >= (p.ch ? 3 : 2) ? " disabled" : "") + ">" + (o ? "Retirar do barco" : p.active && x().length >= (p.ch ? 3 : 2) ? "Sem vaga"')
once('(p.active ? "Retire um pet para abrir espaço para outro." : "O Farol leva dois pets. Veja a aba Barcos.")',
     '(p.active ? "Retire um pet para abrir espaço para outro." : "O Farol leva dois pets e a Chalana, três. Veja a aba Barcos.")')
# aba Barcos: Chalana, Farol e Clássico (com porta-varas na Chalana)
mm_between('\t\t\t\tlet t = !!p.active, n = !p.farol, r = e >= 100 && p.coins >= nd;\n', '\t\t\t\t}, "boat"));\n',
           '''				Dt.innerHTML = mmFleetHTML(p, S, e, St, u), Dt.querySelectorAll("canvas").forEach((e) => globalThis.mmPreview(e, {
					...S.gear,
					cabin: e.dataset.k !== "0",
					chalana: e.dataset.k === "2" ? 1 : void 0,
					rods: e.dataset.k === "2" && p.rods ? p.rods : void 0,
					rodSt: e.dataset.k === "2" && p.rods ? [...(p.rodSt || [0, 0])] : void 0,
					winter: !!S.north
				}, "boat"));
''')
once('''			if (t.dataset.ship !== void 0) {
				let e = t.dataset.ship === "1";
				if (e && !p.farol && !sd(p, S)) return;
				e === p.active ? delete p.pending : p.pending = e, E(), ut(), globalThis.mmAtAnchor(), kt();
			}''', '''			if (t.dataset.rods) {
				if (!mmBuyRod(p, S)) return;
				E(), ut(), globalThis.mmHaptic?.(2), globalThis.mmDress(), kt(), Nt(t, "Porta-vara " + (p.rods > 1 ? "II" : "I") + " instalado!");
			} else if (t.dataset.rodink) mmRodInk(p, S, +t.dataset.rodink), E(), globalThis.mmDress(), kt();
			else if (t.dataset.ship !== void 0) {
				let k = +t.dataset.ship, e = k === 2 ? 2 : k === 1, cur = p.active ? p.ch ? 2 : !0 : !1;
				if (k === 1 && !p.farol && !sd(p, S)) return;
				if (k === 2 && !p.chalana && !mmBuyCh(p, S)) return;
				e === cur ? delete p.pending : p.pending = e, E(), ut(), globalThis.mmAtAnchor(), kt();
			}''')

# ---------------------------------------------------------------- moedas do peixe das varas extras: sem combo
once('w - (p.comboAt || 0) > 6e5 && (k = 0), p.comboAt = w, p.combo = c.escaped ? 0 : c.grade === 4 ? Math.min(10, k + 1) : c.grade === 3 ? k : 0;\n\t\t\tupdateBonuses(!c.escaped && c.grade === 4);',
     'c.mmRod || (w - (p.comboAt || 0) > 6e5 && (k = 0), p.comboAt = w, p.combo = c.escaped ? 0 : c.grade === 4 ? Math.min(10, k + 1) : c.grade === 3 ? k : 0, updateBonuses(!c.escaped && c.grade === 4));')
once('let t = c.grade === 4 ? 2 : c.grade === 3 ? 1.5 : 1, x = 1 + p.combo / 10, n = (p.ffrac',
     'let t = c.grade === 4 ? 2 : c.grade === 3 ? 1.5 : 1, x = c.mmRod ? 1 : 1 + p.combo / 10, n = (p.ffrac')
once('let q = p.combo > 1 ? "Combo ×"', 'let q = c.mmRod ? "Vara extra · " : p.combo > 1 ? "Combo ×"')

# ---------------------------------------------------------------- toque do "!" das varas extras (botão invisível sobre o desenho)
once('#mmCoinHit{position:absolute;', '#mmRodHit{position:absolute;z-index:3;padding:0;border:0;background:none;border-radius:50%;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}#mmRodHit[hidden]{display:none}#mmRodHit b{display:none}\n#mmCoinHit{position:absolute;')

# ---------------------------------------------------------------- cartão da captura: na Chalana vai para a direita do terraço (não cobre pets e moedas)
once('e.translate(a / 2, o * .038 - (1 - y) * o * .12)', 'e.translate(mmCardX(a, b, i), o * .038 - (1 - y) * o * .12)')
once('let d = !!ty && !$y();', 'let d = !!ty && !$y();\n\t\td && mmCardShift(Cv, xv);')

# ---------------------------------------------------------------- dica da aba Barcos: agora com a Chalana
once('fleet: "O Clássico leva um pet. No Farol, combine dois. Repetições contam para as 100 capturas necessárias à compra."',
     'fleet: "O Clássico leva um pet, o Farol dois e a Chalana três. Repetições contam nas capturas pedidas para comprar um barco."')

# ---------------------------------------------------------------- Chalana: rotina da viagem (cabine/luneta) e lanches (só desenho)
once('b = l.quaternion.clone().setFromAxisAngle(il(0, 0, 1), 1.29), mmOff = il();',
     'b = l.quaternion.clone().setFromAxisAngle(il(0, 0, 1), 1.29), mmOff = il(), mmR = null;')
once('\t\tn.mmCup = te ? (w ? h : m) : null, n.mmCupW = w;\n\t};\n}',
     '\t\tn.mmCup = te ? (w ? h : m) : null, n.mmCupW = w;\n\t\tt?.chalana && mmChMan(t, n, a, x, mmR);\n\t};\n}')
# antes: na ida às varas extras ele guarda a vara principal no suporte (como no café) — mmChPre devolve um "E" pequeno
once('\t\tlet S = t?.coffeeAge ?? -1, C = a === "wait" && S >= 0 && S < 10 && !t.sharkLine,',
     '\t\tlet mmQ = t?.chalana ? mmChPre(t, a, mmR = mmChRig(mmR, { boat: e, man: o, head: s, eyes: c, ex: u, joint: d, door: f, legs: i, arms: r, apple: h })) : void 0, S = t?.coffeeAge ?? -1, C = a === "wait" && S >= 0 && S < 10 && !t.sharkLine,')
once('E = C ? Math.min(1, S / 2.86, Math.max(0, (6.1 - S) / 2.86)) : T,', 'E = mmQ ?? (C ? Math.min(1, S / 2.86, Math.max(0, (6.1 - S) / 2.86)) : T),')

# peças vivas da Chalana: fumaça da chaminé com ele na cabine, luz do lampião só quando aceso, sino na captura, bichos na viagem
once('if (o || Y_(r, I, v, m, ge), me && ie > .01) {',
     'let mmSk = I.chalana ? Math.max(ie, globalThis.mmChSmoke || 0) : ie;\n\t\tif (o || Y_(r, I, v, m, ge), me && mmSk > .01) {')
once('.34 * ie * (1 - t) * W(t * 14), J(r, "#fffbea", -t * (1.3 * ie + I.wind.power) * 2',
     '(ie < .3 && I.chalana ? .5 : .34) * mmSk * (1 - t) * W(t * 14), J(r, I.chalana && ie < .3 ? "#a9a49e" : "#fffbea", -t * (1.3 * ie + I.wind.power) * 2')
once('Ud(r, I, m, ue + T.x * le, ve - Z_(T) * le)',
     '(!I.chalana || (globalThis.mmChLampK || 0) > .01) && Ud(r, I.chalana ? { ...I, weather: { ...I.weather, light: I.weather.light * globalThis.mmChLampK } } : I, m, ue + T.x * le, ve - Z_(T) * le)')
once('if (globalThis.mmOnCatch?.(e, t), ', 'if (globalThis.mmOnCatch?.(e, t), globalThis.mmChOnCatch?.(e, t), ')
once('ze.pose(n, a === "dog" ? t.t : r / 1e3, o, He), n.root.rotation.y = Je[a] + (a === "dog" ? .43 * o : 0);',
     'ze.pose(n, a === "dog" ? t.t : r / 1e3, o, He), n.root.rotation.y = Je[a] + (a === "dog" ? .43 * o : 0);\n\t\t\t\tp.ch && globalThis.mmChPetPose?.(a, n, t, o);')
