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
