# Fantasias completas (21/12/2026): roupa + chapéu + barco + bandeira + vara.
# O desenho fica em fantasias/fantasias.js; aqui só ligamos no pescador (z_) e no barco (V_).
# gear.suit = 1..5 (0 ou ausente = sem fantasia). Nenhuma chave de save muda.
js = (here / 'fantasias' / 'fantasias.js').read_text(encoding='utf-8')
once('function z_(e, t) {\n\tlet n = t.crew === 1,',
     js + 'function z_(e, t) {\n\tconst mmS = mmSuitOf(t);\n\tif (mmS) t = { ...t, winter: !1, hat: 0, ink: {}, shirt: 2, pants: 1, scarf: mmSuits[mmS].scarf };\n\tlet n = t.crew === 1,')
once('\tif (mmPir) o = 9312812, s = 6950939, c = 9312812, l = 2301225, u = 1972516, d = 9312812;\n',
     '\tif (mmPir) o = 9312812, s = 6950939, c = 9312812, l = 2301225, u = 1972516, d = 9312812;\n\tif (mmS) [o, s, c, l, u, d] = mmSuits[mmS].cloth;\n')
once('\tlet p = al(e), m = al(p), h = al(p);\n\tfor (let e of [-1, 1]) {\n\t\tlet n = e > 0,',
     '\tmmS && (mmSuitBody(e, f, mmS, n), mmSuitScarf(e, mmS));\n\tlet p = al(e), m = al(p), h = al(p);\n\tfor (let e of [-1, 1]) {\n\t\tlet n = e > 0,')
once('if (y.rotation.z = -.045, y.rotation.x = -.12, t.ink?.hat) {',
     'if (y.rotation.z = -.045, y.rotation.x = -.12, mmS) mmSuitHat(y, g, mmS, n);\n\telse if (t.ink?.hat) {')
once('\tr ? h_(n, e, I_(e)) : L_(n, e), yl(n);',
     '\tr ? h_(n, e, I_(e)) : L_(n, e), mmSuitOf(e) && mmSuitBoat(n, e.suit, r), yl(n);')
once('function I_(e) {\n\tlet t = e.ink?.hull;',
     'function I_(e) {\n\tif (mmSuitOf(e)) return mmSuits[e.suit].hull;\n\tlet t = e.ink?.hull;')
once('\tR_(a, e.flag, e.ink?.flag), yl(a);',
     '\tmmSuitOf(e) ? mmSuitFlag(a, e.suit) : R_(a, e.flag, e.ink?.flag), yl(a);')
once('B_(g, e.rod, e.ink?.rod)', 'B_(g, e.rod, mmSuitOf(e) ? mmSuits[e.suit].rod : e.ink?.rod)')
once('y_(u, d, c, s, e.winter, e.hat === 3)', 'y_(u, d, c, s, e.winter && e.hood && !mmSuitOf(e), mmSuitOf(e) ? e.suit < 3 : e.hat === 3)')

# ---------- Ártico: o chapéu escolhido continua aparecendo (capuz abaixado) e 7 cores de casaco ----------
once('\t\t14765352,\n\t\t560283,\n\t\t8537517\n\t][t.parka || 0]',
     '\t\t14765352,\n\t\t560283,\n\t\t8537517,\n\t\t3046735,\n\t\t15909424,\n\t\t2833001,\n\t\t15223434\n\t][t.parka || 0]')
once('\t\tfor (let t = 0; t < 3; t++) G(e, S_, .495, .4 + .151 * t, .12, .04);\n\t}',
     '\t\tfor (let t = 0; t < 3; t++) G(e, S_, .495, .4 + .151 * t, .12, .04);\n'
     '\t\tif (!t.hood) G(e, r, -.4, .93, 0, .24, .21, .42, 18), G(e, A_, -.34, 1.06, 0, .16, .07, .36, 14);\n\t}')
once('\t} else if (r) {\n\t\tG(y, r, 0, .08, -.17,', '\t} else if (r && t.hood) {\n\t\tG(y, r, 0, .08, -.17,')

# ---------- Personalizar: abas "Fantasia" e "Casaco" (21/12/2026) ----------
once('\t\t"Blusa",\n\t\t"Calça"\n\t],', '\t\t"Blusa",\n\t\t"Calça",\n\t\t"Fantasia",\n\t\t"Casaco"\n\t],')
once('\t\t"Ameixa"\n\t],\n\thull: [',
     '\t\t"Ameixa"\n\t],\n\tsuit: ["Sem fantasia", "Boto Encantado", "Guardião da Floresta", "Pescador Viking", "Rainha das Águas", "Natal no Mar"],\n'
     '\tparka: ["Brasa", "Geleira", "Amora", "Pinheiro", "Mostarda", "Noite", "Framboesa"],\n\thull: [')
once('\t\t"9d537a 6a295c"\n\t],\n\thull: [',
     '\t\t"9d537a 6a295c"\n\t],\n\tsuit: ["d9d2c4 8a8172", "f4efe6 f58cb5", "3e8a3a e9d9b0", "9aa4ae c08a3e", "2bb3c0 f3eef5", "d8343a f4f1e8"],\n'
     '\tparka: ["e14d28 fff0b2", "088c9b fff0b2", "8245ad fff0b2", "2e7d4f fff0b2", "f2c230 fff0b2", "2b3a69 fff0b2", "e84a8a fff0b2"],\n\thull: [')
once('.filter((k) => k !== "hat-5"), cg = [...sg, ...og];',
     '.filter((k) => k !== "hat-5" && k !== "parka-1" && k !== "parka-2"), cg = [...sg, ...og];')
once('c = t, s[a.indexOf(c) < 5 ? 0 : 1] = c, u();', 'c = t, s[a.indexOf(c) < 7 ? 0 : 1] = c, u();')
once('h = a.indexOf(c) < 5 ? 0 : 1, g =', 'h = a.indexOf(c) < 7 ? 0 : 1, g =')
once('(a.slice(t * 5, t ? void 0 : 5).some(g)', '(a.slice(t * 7, t ? void 0 : 7).some(g)')
once('a.slice(h * 5, h ? void 0 : 5).map((e) =>', 'a.slice(h * 7, h ? void 0 : 7).map((e) =>')
once('let p = (t) => t === 0 || c === "bench" || c === "roof" || c === "crew" ||',
     'let p = (t) => t === 0 || c === "bench" || c === "roof" || c === "crew" || c === "parka" && t < 3 ||')
once('function Ig({ book: e, world: t, apply: n, save: r, counts: i }) {\n',
     'function Ig({ book: e, world: t, apply: n, save: r, counts: i }) {\n\te.gear.suit ??= 0, e.gear.parka ??= 0;\n')
once('<span>${d ? "Em uso" : m ? "Disponível" : "Prévia"}</span>',
     '<span>${(c === "suit" && i ? "Fantasia " + mmSuits[i].rare.toLowerCase() + " · " : "") + (d ? "Em uso" : m ? "Disponível" : "Prévia")}</span>')
once('(c === "hat" && i === 5 ? "Presente de 20 dias seguidos" : "Encontre em um baú")',
     '(c === "hat" && i === 5 ? "Presente de 20 dias seguidos" : c === "suit" && i === 5 ? "Baús de 1º/dez a 6/jan" : "Encontre em um baú")')
once('''i.className = "parka", i.innerHTML = "<strong>Casaco do Ártico</strong>" + [
				"Brasa",
				"Geleira",
				"Amora"
			].map((t, n) => "<button class=\\"waterTab\\" aria-pressed=\\"" + ((e.gear.parka || 0) === n) + "\\">" + t + "</button>").join(""), Mg("#content").prepend(i), i.querySelectorAll("button").forEach((i, a) => i.onclick = () => {
				o.parka = e.gear.parka = a, n(), r(), u(), t.preview(Mg("#fittingCanvas"), {
					...o,
					winter: !0
				}, "shirt");
			});''', '''i.className = "parka", i.innerHTML = "<strong>Casaco do Ártico</strong>" + [
				"Capuz abaixado",
				"Capuz levantado"
			].map((t, n) => "<button class=\\"waterTab\\" aria-pressed=\\"" + (!!e.gear.hood === !!n) + "\\">" + t + "</button>").join(""), Mg("#content").prepend(i), i.querySelectorAll("button").forEach((i, a) => i.onclick = () => {
				o.hood = e.gear.hood = !!a, n(), r(), u();
			});''')
once('winter: !!e.north && c !== "hat" && c !== "shirt" && c !== "scarf"\n\t\t}, c);',
     'winter: c === "parka" || !!e.north && c !== "shirt" && c !== "scarf"\n\t\t}, c);')

# ---------- Baús: Boto (lendária) sai 3 vezes menos; Natal só de 1º/dez a 6/jan ----------
once('''	let s = cg.filter((t) => !e.unlocked.includes(t) && !e.crates.some((e) => e.id === t)), c = mmFull ? "bonus" : s[Math.floor(a() * s.length)];''',
     '''	let mmD = new Date(), mmXmas = mmD.getMonth() === 11 || mmD.getMonth() === 0 && mmD.getDate() <= 6;
	let s = cg.filter((t) => !e.unlocked.includes(t) && !e.crates.some((e) => e.id === t) && (t !== "suit-5" || mmXmas));
	mmFull = !s.length;
	let c = mmFull ? "bonus" : s[Math.floor(a() * s.length)];
	if (c === "suit-1" && s.length > 1 && a() < 2 / 3) c = s.filter((t) => t !== "suit-1")[Math.floor(a() * (s.length - 1))];''')

# ---------- Brilho rosa em volta do Boto Encantado ----------
once('\t\tr.drawImage(v, ue - le * 4.5, ve - le * 6.245, le * 9, le * 7.55);\n',
     '''\t\tr.drawImage(v, ue - le * 4.5, ve - le * 6.245, le * 9, le * 7.55);
		if (mmSuitOf(c) === 1) {
			let gp = a.boat.localToWorld(il(me ? -.3 : .05, me ? 2.3 : 2, .05)), gx = ue + le * gp.x, gy = ve - le * Z_(gp), gt = p, gr = le * (1.45 + .1 * H(gt * 1.9));
			r.save(), r.globalCompositeOperation = "lighter";
			let gg = r.createRadialGradient(gx, gy, 0, gx, gy, gr);
			gg.addColorStop(0, "#ff8fc655"), gg.addColorStop(.55, "#ff7ab82a"), gg.addColorStop(1, "#ff7ab800"), r.fillStyle = gg, r.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
			for (let k = 0; k < 6; k++) {
				let q = (gt * .35 + k / 6) % 1, sx = gx + le * (.9 * H(k * 2.4 + gt * .6)), sy = gy + le * (.6 - 1.6 * q), sr = le * .05 * (1 - q);
				r.globalAlpha = .8 * H(Math.PI * q), r.fillStyle = "#ffc4e1", r.beginPath(), r.arc(sx, sy, sr, 0, tl), r.fill();
			}
			r.restore();
		}
''')

# ---------- Peças avulsas novas: 2 chapéus, bandana, camisa e casco ----------
once('\t\t"Boina de lã",\n\t\t"Capitão Pirata"\n\t],', '\t\t"Boina de lã",\n\t\t"Capitão Pirata",\n\t\t"Chapéu de seringueiro",\n\t\t"Gorro com orelhas"\n\t],')
once('\t\t"Lavanda",\n\t\t"Sol de verão"\n\t],', '\t\t"Lavanda",\n\t\t"Sol de verão",\n\t\t"Bandana de arara"\n\t],')
once('\t\t"Goiaba",\n\t\t"Jade"\n\t],', '\t\t"Goiaba",\n\t\t"Jade",\n\t\t"Folhagem"\n\t],')
once('\t\t"Pôr do sol",\n\t\t"Meia-noite"\n\t],', '\t\t"Pôr do sol",\n\t\t"Meia-noite",\n\t\t"Vitória-régia"\n\t],')
once('\t\t"1d1a24 e2b047"\n\t],', '\t\t"1d1a24 e2b047",\n\t\t"8c5a34 3b2616",\n\t\t"2b70b0 f9f0e6"\n\t],')
once('\t\t"ffe25b ff8e32"\n\t],', '\t\t"ffe25b ff8e32",\n\t\t"e0322e 2a6fd6"\n\t],')
once('\t\t"33caa5 088b7c"\n\t],', '\t\t"33caa5 088b7c",\n\t\t"3e8e41 58c53b"\n\t],')
once('\t\t"75459d 211645"\n\t],', '\t\t"75459d 211645",\n\t\t"4f9a3e f28db2"\n\t],')
# cores: blusa, cachecol e casco
once('\t\t[\n\t\t\t1425305,\n\t\t\t688762,\n\t\t\t6416564\n\t\t]\n\t][t.shirt || 0]',
     '\t\t[\n\t\t\t1425305,\n\t\t\t688762,\n\t\t\t6416564\n\t\t],\n\t\t[\n\t\t\t4099649,\n\t\t\t3046962,\n\t\t\t15325616\n\t\t]\n\t][t.shirt || 0]')
once('\t\t[16766536, 16741636]\n\t][t.scarf || 0];', '\t\t[16766536, 16741636],\n\t\t[14693934, 2781142]\n\t][t.scarf || 0];')
once('\t[\n\t\t2234700,\n\t\t1051178,\n\t\t6767270,\n\t\t15052130,\n\t\t1318977\n\t]\n];',
     '\t[\n\t\t2234700,\n\t\t1051178,\n\t\t6767270,\n\t\t15052130,\n\t\t1318977\n\t],\n\t[\n\t\t5216830,\n\t\t15896002,\n\t\t15985608,\n\t\t9071162,\n\t\t2972202\n\t]\n];')
once('\tmmS && (mmSuitBody(e, f, mmS, n), mmSuitScarf(e, mmS));\n',
     '\tmmS && (mmSuitBody(e, f, mmS, n), mmSuitScarf(e, mmS));\n\t!mmS && !r && t.shirt === 4 && mmLeafShirt(e);\n')
once('\t} else if (t.hat === 1) {\n\t\tG(y, 10298182,', '\t} else if (t.hat >= 6) mmNewHat(y, t.hat);\n\telse if (t.hat === 1) {\n\t\tG(y, 10298182,')
