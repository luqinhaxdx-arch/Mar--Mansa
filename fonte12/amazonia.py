# Maré Mansa · Amazônia (3º mapa). Executado pelo build12.py depois do patches.py.
# Mundo: 0 = Mar Aberto, 1 = Ártico, 2 = Amazônia.
# - Regiões da Amazônia: ids 24 a 35 (12 lugares), peixes 257 a 376 (10 por lugar).
# - Rota automática da Amazônia: curso -3 (o Ártico é -2 e o Mar Aberto -1).
# - O livro (save) guarda o mundo em book.north (Ártico) e book.amazon (Amazônia).

# ---------------------------------------------------------------- regiões e cursos
AMZ_PLACES = ["Boca do Rio-Mar", "Encontro das Águas", "Igapó das Raízes", "Lago das Vitórias-régias",
              "Furo do Curupira", "Paraná dos Jacarés", "Remanso do Boto", "Praia das Tartarugas",
              "Cachoeira do Uirapuru", "Várzea da Piracema", "Igarapé dos Vaga-lumes", "Porto da Samaúma"]
import json as _json
once('var n = (e) => e === -2 || !!s(e)?.polar, r = (e, n = !1) => n ? t[12 + Math.floor((e % 24 + 24) % 24 / 2)] : t.find((t) => !t.polar && (e % 24 + 24) % 24 < t.end) ?? t[0]',
     _json.dumps(AMZ_PLACES, ensure_ascii=False) + '''.forEach((e, n) => t.push({
	name: e,
	amazon: !0,
	id: n + 24,
	start: n * 2,
	end: n * 2 + 2,
	mid: n * 2 + 1,
	ids: Array.from({ length: 10 }, (e, t) => 257 + n * 10 + t)
}));
function mmCW(e) {
	return e === -3 || !!s(e)?.amazon ? 2 : e === -2 || !!s(e)?.polar ? 1 : 0;
}
var mmBW = (e) => e?.amazon ? 2 : e?.north ? 1 : 0, mmSetBW = (e, t) => {
	e.north = t === 1, t === 2 ? e.amazon = !0 : delete e.amazon;
}, mmRW = (e) => e >= 24 ? 2 : e >= 12 ? 1 : 0, mmFW = (e) => e?.amazon ? 2 : e?.polar ? 1 : 0, mmWN = (e) => ["Mar Aberto", "Ártico", "Amazônia"][e] || "Mar Aberto";
var n = mmCW, r = (e, n = !1) => n === 2 ? t[24 + Math.floor((e % 24 + 24) % 24 / 2)] : n ? t[12 + Math.floor((e % 24 + 24) % 24 / 2)] : t.find((t) => !t.polar && !t.amazon && (e % 24 + 24) % 24 < t.end) ?? t[0]''')
once('if (e === -1 || e === -2) return !0;', 'if (e === -1 || e === -2 || e === -3) return !0;')

# ---------------------------------------------------------------- 120 peixes da Amazônia
# nome|kg mín|kg máx|estilo|paleta   (ordem por lugar: comum ×3, incomum ×2, raro ×2, épico, lendário, especial)
AMZ_FISH = """Sardinhão|.05|.35|stripe|prata
Mapará|.3|2.5|whisker|prata
Pescada-branca|.3|3|stripe|prata
Uritinga|1|8|whisker dots|lama
Camurim|1.5|18|stripe|oliva
Gurijuba|4|30|whisker|ouro
Pescada-amarela|3|28|tuna gold|ouro
Mero-do-estuário|40|300|round dots|lama
Dourada|10|45|whisker gold|ouro
Piraíba-ancestral|120|320|shark whisker light|negra
Jaraqui|.2|1.5|stripe|prata
Aracu|.2|2|bars|oliva
Branquinha|.1|.8|round|prata
Pacu-manteiga|.5|3|round|ouro
Matrinxã|.8|5|tuna|prata
Tambaqui|5|32|round|tamba
Surubim|5|40|whisker zebra|bagre
Pirarara|15|60|whisker|ferrugem
Filhote|20|120|whisker|bagre
Peixe-das-duas-águas|2|14|round rainbow light|duas
Acará|.08|.6|round dots|oliva
Piau|.15|1.2|bars|oliva
Peixe-lápis|.005|.03|lines|neon
Aruanã|1|5|ribbon|prata
Jatuarana|.6|4|tuna|prata
Acará-disco|.08|.4|angel lines|ferrugem
Pirapitinga|2|20|round|ferrugem
Aruanã-preta|1|6|ribbon dots|negra
Trairão|5|25|teeth bars|lama
Aruanã-celeste|4|12|ribbon gold light|celeste
Acará-bandeira|.02|.15|angel|prata
Tamoatá|.1|.6|box whisker|lama
Sardinha-papuda|.03|.2|stripe|prata
Tucunaré-paca|1|7|dots|tucu
Pacu-galo|.5|4|round|ferrugem
Tucunaré-açu|3|12|bars|tucu
Apaiari|.5|2|round dots|ferrugem
Peixe-borboleta|.01|.06|fly|prata
Tucunaré-pinima|4|14|bars gold|tucu
Pirarucu|60|220|tuna|pirarucu
Bicuda|.3|2|bill|prata
Mandi|.05|.5|whisker|bagre
Jeju|.1|.6|lines|lama
Traíra|.5|4|teeth|lama
Piranha-preta|.5|3|teeth round|negra
Cuiú-cuiú|.5|4|spines whisker|lama
Peixe-folha|.01|.08|flat|folha
Pirandirá|3|15|teeth fly|prata
Cachorra-facão|4|18|teeth bill|prata
Acará-fantasma|.1|.6|angel light|fantasma
Bodó|.2|1.5|box dots|lama
Mandubé|.3|2|whisker|bagre
Curimatã|.4|3|stripe|prata
Acari-zebra|.01|.05|zebra box|zebra
Piranha-vermelha|.3|2|teeth round|piranha
Caparari|4|20|whisker zebra|bagre
Barba-chata|5|30|whisker flat|bagre
Piramutaba|2|10|whisker|bagre
Piraíba|50|200|shark whisker|bagre
Poraquê-trovão|5|20|eel light|trovao
Pacu|.4|3|round|prata
Charuto|.05|.4|lines|prata
Sardinha-comprida|.05|.3|stripe|prata
Pescada-do-rio|.8|5|stripe|prata
Apapá|.5|4|tuna|ouro
Pacu-vermelho|1|5|round|piranha
Corvina-de-rio|.5|4|lines|prata
Peixe-agulha|.05|.5|bill|oliva
Pintado|5|35|whisker dots|bagre
Tambaqui-lua|18|45|moon light|lua
Piaba|.005|.04|stripe|prata
Lambari|.01|.08|lines|ouro
Corredora|.005|.03|box dots|lama
Cascudo|.2|1.5|box spines|lama
Arraia-motoro|2|15|ray dots|arraia
Tucunaré-borboleta|.5|3|bars|tucu
Pacu-borracha|1|5|round|lama
Arraia-tigre|5|25|ray zebra|negra
Sorubim-lima|3|12|whisker bill|bagre
Arraia-de-fogo|8|30|ray light|fogo
Tetra-neon|.001|.005|lines|neon
Cardinal|.001|.006|lines|neon
Rodóstomo|.001|.005|stripe|prata
Peixe-machadinha|.005|.03|fly|prata
Bacu-pedra|1|6|spines box|lama
Tucunaré-azul|2|9|bars|azul
Piau-de-corredeira|.2|1.5|bars|oliva
Peixe-faca|.1|1|ribbon|negra
Jaú|40|120|whisker round|lama
Guardião da Cachoeira|150|600|whisker crest horn light|cachoeira
Jandiá|.3|2|whisker|bagre
Pirambeba|.1|.5|teeth round|prata
Sardinha-da-várzea|.03|.2|stripe|prata
Piranha-caju|.3|2|teeth round|piranha
Pacu-prata|.5|3|round|prata
Matrinxã-dourado|1|6|tuna gold|ouro
Jaraqui-escama-grossa|.3|2|stripe bars|prata
Tucunaré-tigre|3|10|bars zebra|tucu
Surubim-chicote|10|40|whisker ribbon|bagre
Rei da Piracema|20|90|gold crest light|ouro
Tetra-lanterna|.001|.004|lines light|neon
Cangati|.1|.5|whisker|lama
Tuvira|.05|.4|ribbon|lama
Jacundá|.2|1|bars|oliva
Sarapó|.05|.5|ribbon|lama
Mandi-chorão|.1|.8|whisker|bagre
Acará-boari|.1|.6|round|oliva
Ituí-cavalo|.2|1.5|ribbon|negra
Arraia-cururu|3|12|ray dots|lama
Peixe-vaga-lume|.02|.12|bigeye light|vagalume
Bagrinho|.05|.4|whisker|bagre
Piau-flamengo|.2|1|bars|ferrugem
Aracu-cabeça-gorda|.3|2|bars|oliva
Acará-açu|.5|2|round dots|ferrugem
Mandi-pintado|.1|.8|whisker dots|bagre
Tucunaré-amarelo|2|8|bars gold|tucu
Arraia-pintada|2|12|ray dots|arraia
Barbado|5|20|whisker|bagre
Dourada-zebra|5|20|whisker zebra|ouro
Surubim-imperador|40|160|zebra whisker light|imperador"""
AMZ_PAL = {
    "prata": "4b5a63 b9c6c9 7e8f94 f2f5f0", "oliva": "3f4a22 8a8f46 6b5a2a e9e2b4",
    "ouro": "7a5a12 e2b33c c9861b fff0b8", "ferrugem": "5a2a14 b8653a 8e3a1c f3d3a8",
    "piranha": "4c5560 a8b1b5 b8402c ef5a3c", "negra": "141414 3a3a3a 1f1f1f 8d8d8d",
    "tucu": "4d5a1f c9b43a 2a2a1a f2e08a", "pirarucu": "1c261e 485238 b5302a c4a46e",
    "neon": "1b2a6b 2fd6ff e2333f e8f6ff", "tamba": "2b2b24 6b6a3a 3a3a2a e6d58c",
    "bagre": "4a4e52 9aa0a2 6b6f72 ecebe4", "arraia": "3b2a1a 8a6a3c d07a2a f0dcc0",
    "lama": "4a3a24 8a7550 5e4a2c dccca4", "folha": "5a3a12 b8862e 7a5a1e e8d08a",
    "zebra": "111111 eeeeee 333333 f5f5f5", "azul": "17325a 3d7fc8 223d6a cfe6ff",
    "duas": "1a1208 d6b98a 3a2a14 f6ead2", "celeste": "1c3a6a 6fd0ff f0c04a f3fbff",
    "fantasma": "6a7a8a dfe8f0 a9c3d6 ffffff", "trovao": "1e2a3a 4a6a8a ffe14a e7f7ff",
    "lua": "2a3550 c9d2e6 8fa0c8 fbfcff", "fogo": "3a120a d8481e ffb02e ffe3a6",
    "cachoeira": "0f3b4a 2fa8b8 dff6ff f0ffff", "vagalume": "10241a 2a5a3a d8ff5a f6ffd0",
    "imperador": "2a1d10 b8862e 111111 f6e2b0",
}
AMZ_RANK = [5, 6, 5, 5, 6, 6, 5, 6, 7, 5, 6, 5]
AMZ_EFFECT = {1: "rainbow", 4: "ghost", 5: "comet", 7: "aurora", 10: "comet"}
_rows = []
for k, line in enumerate(AMZ_FISH.split("\n")):
    nm, lo, hi, st, pal = line.split("|")
    _rows.append([nm, lo, hi, st, pal])
assert len(_rows) == 120, len(_rows)
# modelo 3D de cada peixe (mesma tabela "pd" dos outros mapas): tipo altura cauda crista marca
AMZ_MODEL = """dart 22 fork low silver
cat 26 fork low pearl
drum 30 spade arch silver
cat 32 fork peak freckles
bass 31 notch twin charcoal
cat 34 fork peak honey
drum 33 spade arch honey
grouper 50 paddle arch freckles
cat 33 fork peak amber
cat 36 fork peak midnight
dart 30 fork twin bars
dart 28 fork low bars
bream 50 fork low silver
disc 62 fork low honey
runner 32 fork twin silver
disc 60 notch low charcoal
cat 22 fork peak zebra
cat 34 fork comb flame
cat 30 fork peak slate
disc 58 lyre sail rainbow
bream 52 fan comb freckles
dart 30 fork low bars
needle 14 fork low rail
belt 24 fan rear silver
runner 34 fork twin silver
disc 80 fan veil maze
disc 58 fork low ruby
belt 24 fan rear charcoal
log 30 paddle rear slate
belt 26 fan plume azure
disc 90 lyre pennon zebra
cat 32 paddle low charcoal
hatchet 48 fork low silver
bass 34 fan comb rosette
disc 60 fork low ember
bass 36 fan comb bars
reef 52 fan comb flame
hatchet 38 fan wings sand
bass 35 fan comb amber
salmon 26 paddle rear slate
needle 18 fork low silver
cat 26 fork peak freckles
log 28 paddle low charcoal
log 30 paddle rear slate
bream 60 notch low charcoal
cat 34 fork thorn slate
bream 56 fan veil honey
fang 30 fork low silver
fang 26 sickle low pearl
disc 70 lyre veil mist
cat 34 fork sail marble
cat 28 fork peak silver
bream 44 fork low silver
cat 28 fork sail zebra
bream 60 notch low ruby
cat 24 fork peak zebra
cat 28 fork peak slate
cat 28 fork peak pearl
cat 34 fork peak charcoal
eel 26 whip low cobalt
disc 58 fork low silver
dart 24 fork low rail
dart 22 fork low silver
drum 30 spade arch silver
jack 44 fork low honey
disc 58 fork low ruby
drum 36 spade arch pearl
needle 14 fork low rail
cat 26 fork peak freckles
disc 64 lyre moon halo
dart 24 fork low honey
dart 28 fork low amber
cat 44 fork peak freckles
cat 32 fork sail charcoal
ray 18 whip wings rosette
bass 34 fan comb rosette
disc 56 fork low slate
ray 18 whip wings zebra
cat 22 fork peak mist
ray 20 whip wings flame
dart 26 fork low azure
dart 28 fork low ruby
dart 26 fork low rail
hatchet 66 fork low silver
cat 36 fork thorn charcoal
bass 34 fan comb cobalt
dart 30 fork low bars
belt 22 whip low charcoal
cat 40 fork peak sand
cat 40 lyre mane azure
cat 28 fork peak slate
bream 56 notch low silver
dart 24 fork low silver
bream 60 notch low ember
disc 58 fork low silver
runner 34 fork twin amber
dart 30 fork low bars
bass 35 fan comb zebra
cat 20 fork peak zebra
salmon 38 lyre mane sun
dart 26 fork low lantern
cat 30 fork peak sand
belt 18 whip low sand
log 28 fan rear bars
belt 18 whip low charcoal
cat 26 fork peak pearl
bream 50 fan comb honey
belt 22 whip low midnight
ray 18 whip wings sand
goby 40 fan veil lantern
cat 26 fork peak slate
dart 30 fork low ruby
dart 32 fork low bars
reef 52 fan comb ember
cat 26 fork peak freckles
bass 35 fan comb honey
ray 18 whip wings bead
cat 30 fork peak slate
cat 30 fork peak zebra
cat 30 lyre mane zebra"""
_mod = AMZ_MODEL.split("\n")
assert len(_mod) == 120, len(_mod)
_pdtxt = h[h.find('var pd = "') + 10:h.find('", md = {')]
_ok = [set(), set(), set(), set()]
for _r in _pdtxt.split('\\n'):
    if _r.strip():
        _a = _r.split(' | ')[0].split()
        for _q, _v in zip(_ok, (_a[0], _a[2], _a[3], _a[4])):
            _q.add(_v)
for _m in _mod:
    _a = _m.split()
    assert len(_a) == 5 and _a[1].isdigit(), _m
    for _q, _v in zip(_ok, (_a[0], _a[2], _a[3], _a[4])):
        assert _v in _q, (_m, _v)
once('eel 42 lyre plume flame | Dragão do solstício\\n", md = {',
     'eel 42 lyre plume flame | Dragão do solstício\\n' + ''.join(_m + ' | ' + _rows[_k][0] + '\\n' for _k, _m in enumerate(_mod)) + '", md = {')
once('''function b(e) {
	let t = [];
	for (let [n, r] of Object.entries(e.known)) {
		if (!p[n] || p[n].polar) continue;''',
     'var mmAmzPal = ' + _json.dumps(AMZ_PAL) + ', mmAmzFish = ' + _json.dumps(_rows, ensure_ascii=False) + ''';
for (let [e, [n, r, i, a, l]] of mmAmzFish.entries()) {
	let o = e % 10, s = Math.floor(e / 10), c = [0, 0, 0, 1, 1, 2, 2, 3, 4, ''' + _json.dumps(AMZ_RANK) + '''[s]][o], [u, d, f, h] = mmAmzPal[l].split(" ").map((e) => parseInt(e, 16)), m = /eel|ribbon/.test(a) ? .24 : /moon|puff/.test(a) ? .64 : /flat|angel|ray/.test(a) ? .55 : .3 + e * 19 % 14 / 100;
	p.push({
		id: p.length,
		name: n,
		rank: c,
		lo: +r,
		hi: +i,
		h: m,
		style: a,
		back: u,
		body: d,
		fin: f,
		belly: h,
		condition: o === 7 ? ["night", "dusk", "storm", "surge"][s % 4] : "",
		effect: c === 6 ? ''' + _json.dumps({str(k): v for k, v in AMZ_EFFECT.items()}) + '''[s] || "rainbow" : void 0,
		amazon: !0
	});
}
function b(e) {
	let t = [];
	for (let [n, r] of Object.entries(e.known)) {
		if (!p[n] || p[n].polar || p[n].amazon) continue;''')
# Pirarucu: frente cinza-oliva, escamas da traseira ficam vermelhas até a cauda
_pir = 257 + [r[0] for r in _rows].index("Pirarucu")
once("""(i = 16735779);
		}
		return i;
	}""", """(i = 16735779);
		}
		if (e === %d && t > .46) {
			let k = (t - .46) / .54;
			Math.abs(H(t * 96 + r * 9) * H(r * 23 - t * 11)) < .12 + .75 * k && (i = k > .55 ? 13781038 : k > .25 ? 11874346 : 9315352);
		}
		return i;
	}""" % _pir)
once('ee = f.map((e, t) => p.filter((e) => !e.polar && e.rank === t))', 'ee = f.map((e, t) => p.filter((e) => !e.polar && !e.amazon && e.rank === t))')
# Pesca na Amazônia usa a mesma regra do Ártico (peixes do lugar por raridade), com o lugar da Amazônia.
once('function me(e, t, n, i, a) {\n\tlet o = r(n, !0), s = c(a)', 'function me(e, t, n, i, a) {\n\tlet o = r(n, Math.max(1, mmCW(a))), s = c(a)')

# ---------------------------------------------------------------- viagem entre mundos
# Do Mar Aberto à Amazônia (e volta) o barco atravessa o Ártico inteiro: mais 24 trechos de mar.
once('''			cross: !0,
			extra: 0
		});''', '''			cross: !0,
			fromW: n(i),
			extra: 0
		});''')
once('f.cross && u < 16 && (u += 24);', 'f.cross && u < 16 && (u += 24), f.cross && Math.abs((f.fromW ?? (l === 1 ? 0 : 1)) - l) === 2 && (u += 24);')
once('o.polar = l, o.cross = !!f?.cross, o;', 'o.polar = l, o.cross = !!f?.cross, o.cross && (o.fromW = f.fromW ?? (l === 1 ? 0 : 1)), o;')
once('if (n(e) && !S(t)) throw Error("Descubra 50 espécies ou variantes primeiro.");',
     'if (n(e) === 1 && !S(t)) throw Error("Descubra 50 espécies ou variantes primeiro.");\n\t\tif (n(e) === 2 && !mmAmzOk(t)) throw Error("Pesque " + mmAmzNeed.total.toLocaleString("pt-BR") + " peixes e descubra " + mmAmzNeed.arctic + " espécies do Ártico primeiro.");')
once('cross: n(e) !== n(r),', 'cross: n(e) !== n(r),\n\t\t\t\t\tfromW: n(r),')
# Quadro (frame): mundo atual, frio (Ártico) e floresta (Amazônia), com a passagem pelo Ártico no meio.
once('T = S ? W(e.polar ? w : 1 - w) : Number(!!e.polar), E = S ? !e.polar : !!e.polar,',
     'mmF = mmFlow(e, S, w), T = mmF[0], mmJ = mmF[1], E = mmF[2],')
once('''		phase: T > .55 && n.storm > .38 ? "Nevasca" : T > .55 ? "Mar de gelo" : n.phase
	} : d(n, y)''', '''		phase: T > .55 && n.storm > .38 ? "Nevasca" : T > .55 ? "Mar de gelo" : mmJ > .55 && n.storm > .38 ? "Temporal na floresta" : mmJ > .55 ? "Rio da floresta" : n.phase
	} : d(n, y)''')
once('''		weather: O,
		polar: E,
		crossing: S,''', '''		weather: O,
		polar: E === 1,
		world: E,
		jungle: mmJ,
		crossing: S,''')
# o clima "de viagem" (sem monstro do mar) também vale parado na Amazônia
once(', D = f === "bite" || f === "reel" ? C(l.id, l.kg).effort : 0, O = T > .01 || S ? {', ', D = f === "bite" || f === "reel" ? C(l.id, l.kg).effort : 0, O = T > .01 || mmJ > .01 || S ? {')

# Requisito e helpers globais
once('var x = (e) => b(e).length, S = (e) => x(e) >= 50;', '''var x = (e) => b(e).length, S = (e) => x(e) >= 50, mmAmzNeed = { total: 1e3, arctic: 40 }, mmArcN = (e) => Object.keys(e.known).filter((e) => p[e]?.polar).length, mmAmzOk = (e) => (e.total || 0) >= mmAmzNeed.total && mmArcN(e) >= mmAmzNeed.arctic, mmCanGo = (e, t) => t === 2 ? mmAmzOk(e) : t === 1 ? S(e) : !0;
function mmFlow(e, t, n) {
	let r = e.polar === !0 ? 1 : +e.polar || 0;
	if (!t) return [+(r === 1), +(r === 2), r];
	let i = e.fromW ?? (r === 1 ? 0 : 1), a = Math.abs(i - r) === 2 ? [i, 1, r] : [i, r], o = n * (a.length - 1), s = Math.min(a.length - 2, Math.floor(o)), c = W(o - s), l = (e, t) => +(a[e] === t);
	return [l(s, 1) + (l(s + 1, 1) - l(s, 1)) * c, l(s, 2) + (l(s + 1, 2) - l(s, 2)) * c, i];
}''')

# Renda: Amazônia rende 1,7 vez o Mar Aberto (Ártico 1,25).
once('mmArtico = 1.25, mmBase = 45;', 'mmArtico = 1.25, mmAmazonia = 1.7, mmWorldMult = () => globalThis.mmGame?.book?.amazon ? mmAmazonia : globalThis.mmGame?.book?.north ? mmArtico : 1, mmBase = 45;')
h = h.replace('(globalThis.mmGame?.book?.north ? mmArtico : 1)', 'mmWorldMult()')
assert '(globalThis.mmGame?.book?.north ? mmArtico : 1)' not in h

# ---------------------------------------------------------------- mundo do livro (save) e avisos
h = h.replace('mmWN = (e) => ["Mar Aberto", "Ártico", "Amazônia"][e] || "Mar Aberto";',
              'mmWN = (e) => ["Mar Aberto", "Ártico", "Amazônia"][e] || "Mar Aberto", mmWNa = (e) => ["o Mar Aberto", "o Ártico", "a Amazônia"][e] || "o Mar Aberto";', 1)
once('if (t.diary.notes[e]?.clue || r.crossing || n(r.course) !== !!t.north) return null;', 'if (t.diary.notes[e]?.clue || r.crossing || n(r.course) !== mmBW(t)) return null;')
once('let u = o.crossing || n(a.course) !== !!i.north;', 'let u = o.crossing || n(a.course) !== mmBW(i);')
once('''let a = $.north ? "Ártico" : "Mar Aberto", o = _y.crossing || n(_y.course) !== !!$.north;
	i.textContent = o ? $.north ? "→ Mar Aberto" : "→ Ártico" : e?.name ?? a, r.title = o ? "Travessia para o " + ($.north ? "Mar Aberto" : "Ártico") : ''',
     '''let a = mmWN(mmBW($)), o = _y.crossing || n(_y.course) !== mmBW($);
	i.textContent = o ? "→ " + mmWN(n(_y.course)) : e?.name ?? a, r.title = o ? "Travessia para " + mmWNa(n(_y.course)) : ''')
once('''let r = !!$.north;
	e != null && !!p[e].polar !== r && (e = void 0), t != null && t >= 12 !== r && (t = void 0);''',
     '''let r = mmBW($);
	e != null && mmFW(p[e]) !== r && (e = void 0), t != null && mmRW(t) !== r && (t = void 0);''')
once('''if (bb(), _y.crossing || n(_y.course) !== !!$.north || n(e) && !S($)) return;
			let t = n(e) !== !!$.north;''', '''if (bb(), _y.crossing || n(_y.course) !== mmBW($) || !mmCanGo($, n(e))) return;
			let t = n(e) !== mmBW($);''')
once('(t ? r ? "Travessia para o Mar Aberto" : "Travessia para o Ártico" : ', '(t ? "Travessia para " + mmWNa(n(e)) : ')
once('!!$.north === ub.polar ? n?.crossing !== ub.crossing && (By(), ny === "map" && Vy()) : ($.north = ub.polar,',
     'mmBW($) === ub.world ? n?.crossing !== ub.crossing && (By(), ny === "map" && Vy()) : (mmSetBW($, ub.world),')
once('Hv($.north ? "Chegamos ao Ártico!" : "De volta ao Mar Aberto!"));', 'Hv(["De volta ao Mar Aberto!", "Chegamos ao Ártico!", "Chegamos à Amazônia!"][ub.world]));')

# ---------------------------------------------------------------- imagens (folhas montadas por amazonia/montar_folhas.py)
import base64 as _b64
def _webp(n):
    return 'data:image/webp;base64,' + _b64.b64encode((here / 'amazonia' / n).read_bytes()).decode()
once('globalThis.mmBiomes = {', 'globalThis.mmBiomes = {"amz": "' + _webp('folha-lugares.webp') + '", ')
once('globalThis.mmPages = {', 'globalThis.mmPages = {"amz-a": "' + _webp('folha-lendas-a.webp') + '", "amz-b": "' + _webp('folha-lendas-b.webp') + '", ')
# fundo do cartão do peixe: lugares da Amazônia (regiões 24 a 35)
once('globalThis.mmBiomes[t >= 12 ? "ice" : "open"]', 'globalThis.mmBiomes[t >= 24 ? "amz" : t >= 12 ? "ice" : "open"]')

# ---------------------------------------------------------------- mapa da Amazônia (desenho em amazonia/mapa.js)
once('function rh(e, t = !1) {', (here / 'amazonia' / 'mapa.js').read_text(encoding='utf-8') + '\nfunction rh(e, t = !1) {')
once('a = (e) => (t ? Mh : nh)[(r + e + 24) % 24];', 'a = (e) => (t === 2 ? mmAh : t ? Mh : nh)[(r + e + 24) % 24];')
once('rh(e.start + (e.end - e.start) * n / 48, e.polar)', 'rh(e.start + (e.end - e.start) * n / 48, mmRW(e.id))')
once('let [t, n] = rh(e.mid, e.polar), r = e.id === 8;', 'let [t, n] = rh(e.mid, mmRW(e.id)), r = e.id === 8;')
# janela do mapa: "north" agora é o número do mundo (0, 1, 2)
once('n.innerHTML = ym("atlas") + (s ? "Carta do Ártico" : "Carta náutica");', 'n.innerHTML = ym("atlas") + ["Carta náutica", "Carta do Ártico", "Carta da Amazônia"][s];')
once('''let l = t.filter((e) => !!e.polar === s), u = s ? Array.from({ length: 240 }, (e, t) => ({
		g: r(t / 10, !0),
		xy: rh(t / 10, !0)
	})) : Dh''', '''let l = t.filter((e) => mmRW(e.id) === s), u = s ? Array.from({ length: 240 }, (e, t) => ({
		g: r(t / 10, s),
		xy: rh(t / 10, s)
	})) : Dh''')
once('<div class="seaName" aria-hidden="true"><span>${s ? "Ártico" : "Mar Aberto"}</span>', '<div class="seaName" aria-hidden="true"><span>${mmWN(s)}</span>')
once('<polyline id="abyss" points="${Eh(t[s ? 20 : 8])}"/>', '<polyline id="abyss" points="${Eh(t[[8, 20, 32][s]])}"/>')
once('<button id="findTrench">${s ? "❄ Fenda" : Th + "Monstro"}</button>', '<button id="findTrench">${["", "❄ Fenda", "💧 Cachoeira"][s] || Th + "Monstro"}</button>')
once('<button class="back" id="sailPolar"></button></div></section>', '<button class="back" id="sailPolar"></button><button class="back" id="sailAmz"></button></div></section>')
_a = h.find('		let t = x(o), n = t >= 50, r = c || a.voyage.crossing;')
_b = h.find('	f.onclick = () => a.go(s ? -1 : -2), m();')
assert 0 < _a < _b and _b - _a < 1500, (_a, _b)
h = h[:_a] + '''		let t = x(o), n = t >= 50, r = c || a.voyage.crossing, A = mmAmzOk(o), N = mmArcN(o), M = Math.min(o.total || 0, 1e3), F = (e) => e.toLocaleString("pt-BR"), K = "Amazônia: 1.000 peixes pescados e 40 espécies do Ártico.";
		Sh("passTitle").textContent = r ? a.voyage.crossing ? "Travessia em curso" : "Embarque após a pesca" : ["Passagem do Norte", "Rota do degelo", "Rota do rio"][s], Sh("passInfo").textContent = r ? "A pesca recomeça ao chegar." : s === 0 ? n ? A ? "Ártico: 4 a 11 min · Amazônia: 11 a 17 min" : K : "Descubra 50 espécies ou variantes diferentes. Repetições não contam." : s === 1 ? A ? "Viagem de 4 a 11 min · Troca automática de roupa" : K : "Ártico: 4 a 11 min · Mar Aberto: 11 a 17 min";
		let [U, V] = s === 0 ? [1, 2] : s === 1 ? [0, 2] : [1, 0], L = (e, t) => {
			let i = mmCanGo(o, t);
			e.dataset.to = t, e.disabled = !i || r, e.textContent = r ? a.voyage.crossing ? "Navegando…" : "Aguardando…" : i ? ["Voltar ao Mar Aberto", "❄  Viajar ao Ártico", "🌿  Viajar à Amazônia"][t] : t === 1 ? "Ártico · " + x(o) + " / 50" : M < 1e3 ? "Amazônia · " + F(M) + " / 1.000" : "Amazônia · " + N + " / 40 ❄";
		};
		L(f, U), L(Sh("sailAmz"), V), Sh("sailAmz").hidden = r;
	}
	f.onclick = Sh("sailAmz").onclick = (e) => a.go([-1, -2, -3][+e.currentTarget.dataset.to]), m();''' + h[_b + len('	f.onclick = () => a.go(s ? -1 : -2), m();'):]
once('let h = Sh("mapPaper"), g = s ? Nh() : bh();', 'let h = Sh("mapPaper"), g = s === 2 ? mmAmzMap() : s ? Nh() : bh();')
once('h.dataset.polar = String(s), c &&', 'h.dataset.polar = String(s === 1), h.dataset.world = s, c &&')
once('g.setAttribute("aria-label", s ? "Ártico, doze rotas entre as geleiras"', 'g.setAttribute("aria-label", s === 2 ? "Amazônia, doze lugares ao longo do rio" : s ? "Ártico, doze rotas entre as geleiras"')
once('Sh("findTrench").onclick = () => v.choose(t[s ? 20 : 8]);', 'Sh("findTrench").onclick = () => v.choose(t[[8, 20, 32][s]]);')
# barquinho no mapa
once('function jh({ dist: e, weather: t, phase: n, crossing: i, progress: a, polar: o }, s) {', 'function jh({ dist: e, weather: t, phase: n, crossing: i, progress: a, polar: o, world: mmW }, s) {')
once('''let l = Sh("mapPaper").dataset.polar === "true", [u, d] = rh(e, l);
	if (c.hidden = l !== o && !i, i) {
		Sh("passInfo").textContent = (o ? "Mar Aberto" : "Ártico") + " · "''', '''let l = +Sh("mapPaper").dataset.world || 0, [u, d] = rh(e, l);
	if (c.hidden = l !== (mmW ?? +o) && !i, i) {
		Sh("passInfo").textContent = mmWN(mmCW(_y.course)) + " · "''')
once('let m = i ? "Travessia" : r(e, o).name', 'let m = i ? "Travessia" : r(e, mmW ?? o).name')
# planejador de rota
once('let y = g ? -2 : -1, b = a.crossing ? y : a.course, x = Hm.filter((e) => !!e.polar === g), S = t.filter((e) => !!e.polar === g)',
     'let y = [-1, -2, -3][+g], b = a.crossing ? y : a.course, x = Hm.filter((e) => mmFW(e) === +g), S = t.filter((e) => mmRW(e.id) === +g)')
once('.passage button{margin-left:auto;white-space:nowrap;min-height:40px}', '.passage button{margin-left:auto;white-space:nowrap;min-height:40px}\n.passage button+button{margin-left:0}\n.passage>div:first-child{flex:1;min-width:0}\n.mapPaper[data-world="2"] .seaName{top:60%;left:55%;color:#f4ffd8;text-shadow:0 .2cqw .1cqw #0b2a14,0 0 1.1cqw #0b2a14}\n.mapPaper[data-world="2"] .seaName span{font-size:4.6cqw}')

# ---------------------------------------------------------------- coleção em 3 mundos
# silhueta do peixe ainda não pescado: a folha só tem os 257 peixes antigos, então cada peixe
# da Amazônia usa a silhueta do peixe antigo de formato mais parecido (mesmo tipo de corpo).
_base = []
for _r in _pdtxt.split('\\n'):
    if _r.strip():
        _a = _r.split(' | ')[0].split()
        _base.append((_a[0], int(_a[1]), _a[2], _a[3]))
assert len(_base) == 257
_sil = []
for _m in _mod:
    _k, _hh, _tl, _rd = _m.split()[:4]
    _sil.append(min(range(257), key=lambda i: (_base[i][0] != _k, abs(_base[i][1] - int(_hh)) + (_base[i][2] != _tl) * 6 + (_base[i][3] != _rd) * 4)))
once('function My(e) {\n\tlet t = e.id % 16 * 100 / 15, n = Math.floor(e.id / 16) * 100 / 16;',
     'var mmAmzSil = ' + _json.dumps(_sil) + ';\nfunction My(e) {\n\tlet mmS = e.amazon ? mmAmzSil[e.id - 257] : e.id, t = mmS % 16 * 100 / 15, n = Math.floor(mmS / 16) * 100 / 16;')
once('ky = [...p].sort((e, t) => Number(!!e.polar) - Number(!!t.polar) ||', 'ky = [...p].sort((e, t) => mmFW(e) - mmFW(t) ||')
once('var Py = !!$.north;', '''var Py = mmBW($), mmCatOk = (e) => e === 0 || (e === 1 ? S($) : mmAmzOk($) || !!$.amazon), mmCatNext = () => Py === 1 && mmCatOk(2) ? 2 : Py === 0 ? 1 : 0;''')
once('let e = p.filter((e) => !!e.polar === Py), t = e.filter(', 'let e = p.filter((e) => mmFW(e) === Py), t = e.filter(')
once('''<button class="waterTab" id="swapCatalog" ${S($) ? "" : "disabled"}>${Py ? "← Mar Aberto" : "❄ Ártico"}${S($) ? "" : " · " + x($) + "/50"}</button><b class="count">${Py ? "Ártico" : "Mar Aberto"} ·''',
     '''<button class="waterTab" id="swapCatalog" ${mmCatOk(mmCatNext()) ? "" : "disabled"}>${["← Mar Aberto", "❄ Ártico", "🌿 Amazônia"][mmCatNext()]}${mmCatOk(mmCatNext()) ? "" : " · " + x($) + "/50"}</button><b class="count">${mmWN(Py)} ·''')
once('Q("#swapCatalog").onclick = () => {\n\t\tPy = !Py, cy = 0', 'Q("#swapCatalog").onclick = () => {\n\t\tPy = mmCatNext(), cy = 0')
once('e === "collection" && (Py = !!$.north),', 'e === "collection" && (Py = mmBW($)),')

# ---------------------------------------------------------------- lendas: cada mundo só dá pistas das suas lendas
once('''	let k = ru[r(t.target, !!t.polar).id];
	su(e, k, t.end, n, i, a), t.polar || su(e, "stars", t.end, n, i, a), mmLeg(e, k, t, g), t.polar || mmLeg(e, "stars", t, g), mmLeg(e, "tusk", t, g);''',
     '''	let mmWd = t.polar === !0 ? 1 : +t.polar || 0, k = ru[r(t.target, mmWd).id];
	su(e, k, t.end, n, i, a), mmWd || su(e, "stars", t.end, n, i, a), mmLeg(e, k, t, g), mmWd || mmLeg(e, "stars", t, g), mmLeg(e, "tusk", t, g);''')
once('let { dist: s, polar: c, crossing: l, weather: u, t: d } = t, f = e.diary, p = l ? "tusk" : ru[r(s, c).id];',
     'let { dist: s, polar: mmP, crossing: l, weather: u, t: d, world: mmWd } = t, c = mmWd ?? +!!mmP, f = e.diary, p = l ? "tusk" : ru[r(s, c).id];')
once('return i == null ? t.north ? -1 : null : s(r.course)?.id === i ? null : o(i);', 'return i == null ? mmBW(t) ? -1 : null : s(r.course)?.id === i ? null : o(i);')
once('if (l === null ? o.polar : r(o.dist, o.polar).id !== l) return', 'if (l === null ? (o.world ?? +!!o.polar) !== 0 : r(o.dist, o.world ?? o.polar).id !== l) return')
# cartão do peixe
once('<p class="sub">${e.polar ? "Ártico" : "Mar Aberto"} · ${i(e.id).name}', '<p class="sub">${mmWN(mmFW(e))} · ${i(e.id).name}')
once('${!!e.polar == !!$.north ? "Localizar no mapa · " + i(e.id).name : "Ver travessia no mapa"}', '${mmFW(e) === mmBW($) ? "Localizar no mapa · " + i(e.id).name : "Ver travessia no mapa"}')

# ---------------------------------------------------------------- aquário da Amazônia
once('''	}, e.iceLayout ??= {};
	let o = !!e.north, s = 1, c = () => o ? e.iceTank : e.tank, l = () => o ? e.iceLayout : e.layout,''',
     '''	}, e.iceLayout ??= {}, e.amzTank ??= {
		coral: 0,
		kelp: 0,
		rock: 0,
		relic: 0,
		pennant: 0
	}, e.amzLayout ??= {};
	let o = mmBW(e), s = 1, c = () => [e.tank, e.iceTank, e.amzTank][o], l = () => [e.layout, e.iceLayout, e.amzLayout][o],''')
once('u = Sg(e.known).filter((e) => !!p[e.id].polar === o);', 'u = Sg(e.known).filter((e) => mmFW(p[e.id]) === o);')
once('			if (Qh(e), o) {\n\t\t\t\tUp(e, {', '			if (Qh(e), o === 2 && mmAmzTank(e), o === 1) {\n\t\t\t\tUp(e, {')
once('o !== !!e.north && (o = !!e.north, h = null, k())', 'o !== mmBW(e) && (o = mmBW(e), h = null, k())')
once('e[o ? "iceLayout" : "layout"] = {};', 'e[["layout", "iceLayout", "amzLayout"][o]] = {};')
once('pg("heading").innerHTML = xg + (o ? "Aquário ártico" : "Aquário · Mar Aberto");', 'pg("heading").innerHTML = xg + ["Aquário · Mar Aberto", "Aquário ártico", "Aquário · Amazônia"][o];')
once('''		let n = document.createElement("button");
		n.className = "waterTab", n.id = "otherTank", n.textContent = o ? "Mar Aberto" : "❄ Ártico", n.disabled = !S(e), n.onclick = () => {
			T = !1, _ = v = x = void 0, o = !o,''', '''		let n = document.createElement("button"), mmN = o === 1 && (mmAmzOk(e) || e.amazon) ? 2 : o === 0 ? 1 : 0;
		n.className = "waterTab", n.id = "otherTank", n.textContent = ["Mar Aberto", "❄ Ártico", "🌿 Amazônia"][mmN], n.disabled = mmN === 1 && !S(e), n.onclick = () => {
			T = !1, _ = v = x = void 0, o = mmN,''')
once('pg("tankCount") || (o = !!e.north, h = g = null, k());', 'pg("tankCount") || (o = mmBW(e), h = g = null, k());')
once('function Og({ book: e, save: t, counts: n, quality: r, dialog: i, content: a }) {', '''function mmAmzTank(e) {
	let t = e.createLinearGradient(0, 0, 0, 600);
	t.addColorStop(0, "#7d9a3a70"), t.addColorStop(.5, "#3c5a2280"), t.addColorStop(1, "#4a3418b0"), e.fillStyle = t, e.fillRect(0, 0, 1200, 600), e.save(), e.globalCompositeOperation = "lighter";
	for (let t = 0; t < 6; t++) {
		let n = 120 + t * 190 + 40 * Math.sin(t * 2.3), r = e.createLinearGradient(0, 0, 0, 520);
		r.addColorStop(0, "#fff3a028"), r.addColorStop(1, "#fff3a000"), e.fillStyle = r, e.beginPath(), e.moveTo(n - 26, 0), e.lineTo(n + 26, 0), e.lineTo(n + 90, 520), e.lineTo(n - 10, 520), e.fill();
	}
	e.restore(), e.lineCap = "round";
	for (let [t, n] of [[-1, 0], [1, 1200]]) for (let r = 0; r < 7; r++) {
		let i = n - t * (20 + r * 26), a = 120 + r * 38 + 30 * Math.sin(r * 1.7);
		e.strokeStyle = r % 2 ? "#3a2614d0" : "#24180cd8", e.lineWidth = 14 - r * 1.4, e.beginPath(), e.moveTo(n + t * 10, -10), e.bezierCurveTo(i + t * 40, a * .35, i - t * 30, a * .7, i + t * 20 * Math.sin(r), a + 60), e.stroke();
	}
	for (let t = 0; t < 36; t++) {
		let n = (t * 337 + 61) % 1200, r = 560 + (t * 53 % 34), i = 6 + t % 4 * 2;
		e.fillStyle = ["#6b4a1c", "#8a6224", "#4f6b22", "#a0702a"][t % 4], e.beginPath(), e.ellipse(n, r, i * 1.6, i * .55, t * .7 % 3 - 1.5, 0, 6.283), e.fill();
	}
}
function Og({ book: e, save: t, counts: n, quality: r, dialog: i, content: a }) {''')

# ---------------------------------------------------------------- conquistas
once('''		] : [
			"Coleção completa",
			"Descubra todas as espécies",
			t.length,
			p.length
		],''', '''		] : [
			"Coleção completa",
			"Descubra todas as espécies do Mar Aberto e do Ártico",
			Object.keys(e.known).filter((e) => p[e] && !p[e].amazon).length,
			257
		],''')
once('''		[
			"Sob a aurora",
			"Confirme as sete lendas do Ártico",
			r(Vl),
			7
		]
	].map(([t, n, r, i], a) => ({''', '''		[
			"Sob a aurora",
			"Confirme as sete lendas do Ártico",
			r(Vl),
			7
		],
		[
			"Rio adentro",
			"Chegue à Amazônia",
			e.amazon || Object.keys(e.known).some((e) => p[e]?.amazon) ? 1 : 0,
			1
		],
		[
			"Explorador da Amazônia",
			"Encontre as 120 espécies da Amazônia",
			Object.keys(e.known).filter((e) => p[e]?.amazon).length,
			120
		]
	].map(([t, n, r, i], a) => ({''')
once('group: a >= 6 && a <= 8 || a === 11 ? "Exploração" : "Pesca"', 'group: a >= 6 && a <= 8 || a >= 11 ? "Exploração" : "Pesca"')

# ---------------------------------------------------------------- guia da Benedita
once('mmCanGo = (e, t) => t === 2 ? mmAmzOk(e) : t === 1 ? S(e) : !0;', 'mmCanGo = (e, t) => t === 2 ? mmAmzOk(e) : t === 1 ? S(e) : !0;\nglobalThis.mmAmzReq = () => {\n\tlet e = globalThis.mmGame?.book;\n\treturn e ? [Math.min(e.total || 0, 1e3), Math.min(mmArcN(e), 40), mmAmzOk(e)] : [0, 0, !1];\n};')
once('chapter("Rotas e Ártico", "atlas",', 'chapter("Rotas e viagens", "atlas",')
once('''"Passagem liberada! Selecione a travessia no mapa. ") + "A viagem leva de 4 a 11 minutos. A pesca recomeça na chegada.";
		}, "mapBtn")),''', '''"Passagem liberada! Selecione a travessia no mapa. ") + "A viagem leva de 4 a 11 minutos. A pesca recomeça na chegada.";
		}, "mapBtn"), step("Viagem à Amazônia", () => {
			const [n, a, ok] = globalThis.mmAmzReq?.() || [0, 0, false];
			return ok ? "Rota liberada! No mapa, escolha Viajar à Amazônia. Do Mar Aberto a viagem passa pelo Ártico e leva de 11 a 17 minutos. Do Ártico, leva de 4 a 11 minutos. Os peixes do rio rendem mais." : "Para liberar a Amazônia: pesque 1.000 peixes (" + n.toLocaleString("pt-BR") + "/1.000) e descubra 40 espécies do Ártico (" + a + "/40). Peixes repetidos também contam nos 1.000.";
		}, "mapBtn")),''')

# ---------------------------------------------------------------- cenário da floresta (desenho em amazonia/cena.js)
once('function Vp(e, { H: t, w: n, h: r, dist: i, t: a, cold: o, weather: s, budget: c }) {', (here / 'amazonia' / 'cena.js').read_text(encoding='utf-8') + '\n' + (here / 'amazonia' / 'ceu.js').read_text(encoding='utf-8') + '\nfunction Vp(e, { H: t, w: n, h: r, dist: i, t: a, cold: o, weather: s, budget: c }) {')
# com a Amazônia cobrindo o céu inteiro, o céu do Mar Aberto nem é desenhado (mais leve)
once('af(_, I), Vp(_, I), Gd(_, I)', '(I.jungle >= 1 || af(_, I)), Vp(_, I), mmJSky(_, I), Gd(_, I)')
once('Hp(r, I), Ff(r, I)), hm(r, I);', 'Hp(r, I), Ff(r, I)), mmJWater(r, I), hm(r, I);')
once('Hd(x, I, !0), Zf(x, I), Up(x, I), gm(x, I)', 'Hd(x, I, !0), Zf(x, I), Up(x, I), mmJUnder(x, I), gm(x, I)')
once('o || q_(r, I, m, ge), J_(r, I, m, ge)', 'o || q_(r, I, m, ge), mmJNear(r, I, ge), J_(r, I, m, ge)')
once('Wp(r, I), d && Bg(r, I, ve, d)', 'Wp(r, I), mmJAir(r, I), d && Bg(r, I, ve, d)')
# chuva tropical: um pouco mais forte na floresta
# rio: ondas mais baixas que no mar (o barco balança menos)
once('update({ t: e, dist: t, sail: n = 0, phase: r, f: i = 0, weather: a, miss: o, sharkLine: s, cabin: c }, l) {\n\t\tthis.large = c, this.miss = o, this.weather = a, this.sea = a?.sea || 0, this.exposure = 1;',
     'update({ t: e, dist: t, sail: n = 0, phase: r, f: i = 0, weather: a, miss: o, sharkLine: s, cabin: c, jungle: mmJg = 0 }, l) {\n\t\tthis.large = c, this.miss = o, this.weather = a, this.sea = (a?.sea || 0) * (1 - .55 * mmJg), this.exposure = 1 - .35 * mmJg;')
once('l = s.shower * (1 - W((t.cold - .17) / .61));', 'l = Math.min(1, s.shower * (1 - W((t.cold - .17) / .61)) * (1 + .6 * (t.jungle || 0)));')

# ---------------------------------------------------------------- bichos da Amazônia
# macaco-prego (3D, no lugar do papagaio pirata), jacaré (no lugar do tubarão), boto (golfinhos), arara/tucano (gaivota)
_AW = 'globalThis.mmWorldNow === 2'
once('t.cold >= .57 !== l && (l = !l, f(c, o)), I.wind = Gu(p, pe)', 't.cold >= .57 !== l && (l = !l, f(c, o)), globalThis.mmWorldNow = I.world || 0, I.wind = Gu(p, pe)')
once('function Gf(e, t, n, r, i, a, o, s = null, c = !1, gold = false) {', (here / 'amazonia' / 'bichos.js').read_text(encoding='utf-8') + '\nfunction Gf(e, t, n, r, i, a, o, s = null, c = !1, gold = false) {')
once('c === "pod" ? $f(e, s) : c === "orca" ? Nf(e, s, o, r, t.budget) : c === "shark" ? Gf(e, l, s.cy, d, t.t, e.globalAlpha, 1, s.angle, i.arctic, i.gold)',
     'c === "pod" ? (t.world === 2 ? mmBoto(e, s) : $f(e, s)) : c === "orca" ? Nf(e, s, o, r, t.budget) : c === "shark" ? (t.world === 2 ? mmJacare(e, l, s.cy, d, t.t, e.globalAlpha, 1, s.angle, i.gold) : Gf(e, l, s.cy, d, t.t, e.globalAlpha, 1, s.angle, i.arctic, i.gold))')
# arara / tucano pousando no barco
once('\tif (a?.kind !== "gull" || a.alpha < .01) return;\n', '\tif (a?.kind !== "gull" || a.alpha < .01) return;\n\tlet mmP = mmGullPal(t, a) || {};\n')
once('for (let t of [-1, 1]) Jd(e, "#d37523", 2,', 'for (let t of [-1, 1]) Jd(e, mmP.ft || "#d37523", 2,')
once('e.rotate(t ? .45 : -.35), Z(e, t ? "#85bacb" : "#fffbe6", "M-9 3C-13-26-28-40-52-56Q-21-48-4-30Q7-14 6 0Z"), Z(e, "#133653",',
     'e.rotate(t ? .45 : -.35), Z(e, t ? mmP.wf || "#85bacb" : mmP.wn || "#fffbe6", "M-9 3C-13-26-28-40-52-56Q-21-48-4-30Q7-14 6 0Z"), Z(e, mmP.tip || "#133653",')
once('g > .01 && x(!0), Z(e, "#d4e8ee", "M-9-3L-31-8-17 3Q3 18 14 0L14-9Q7-4-9-3"), J(e, "#fffbed", 2, -2, 14, 8, .03), Z(e, "#77a7ba", "M9-3Q2-11-24-2Q-8 2 3 3Z"), Z(e, "#17304b", "M-24-2L-13-5-11 1Z"), g > .01 && x(!1), e.translate(11, -7), e.rotate(.41 * y + .12 * H(3 * p)), J(e, "#fffef6", 0, 0, 8, 8.3), Y(e, "#ffa41f", 6, -2, 18, 1, 12, 4, 6, 3), J(e, "#142241", 3, -1, 1.72, 1.94)',
     'g > .01 && x(!0), mmP.k && (Z(e, mmP.k === 1 ? "#d42a22" : "#15151a", "M-18-5L-52 3-51 8-16 2Z"), mmP.k === 1 && Z(e, "#2c6fd1", "M-38 0L-52 3-51 8-37 4Z")), Z(e, mmP.bd || "#d4e8ee", "M-9-3L-31-8-17 3Q3 18 14 0L14-9Q7-4-9-3"), J(e, mmP.bl || "#fffbed", 2, -2, 14, 8, .03), Z(e, mmP.bk || "#77a7ba", "M9-3Q2-11-24-2Q-8 2 3 3Z"), Z(e, mmP.bs || "#17304b", "M-24-2L-13-5-11 1Z"), g > .01 && x(!1), e.translate(11, -7), e.rotate(.41 * y + .12 * H(3 * p)), J(e, mmP.hd || "#fffef6", 0, 0, 8, 8.3), mmP.k === 2 ? (J(e, "#fff4d0", 1, 3.5, 5.8, 4.6), J(e, "#5a9ad0", 3, -1, 3, 3), Z(e, "#ff9a1f", "M5-5Q20-9 31-2Q26 3 6 3Z"), Z(e, "#ffd23a", "M5-5Q20-9 31-2Q20-4 6-1Z"), J(e, "#1a1a1f", 30, -1.5, 1.6, 2.2)) : mmP.k === 1 ? (J(e, "#f6f1e6", 2.5, .5, 4.4, 3.8), Z(e, "#f1e6d0", "M5-5Q17-7 15 6Q12 2 6 3Z"), Z(e, "#26262c", "M6 2Q11 2 13 6Q9 4 6 4Z")) : Y(e, "#ffa41f", 6, -2, 18, 1, 12, 4, 6, 3), J(e, "#142241", 3, -1, 1.72, 1.94)')
# macaco-prego em 3D: mesmo sistema de peças do cachorro, gato e papagaio
once('\t\t\tlet pe = {\n\t\t\t\tdog: oe,', (here / 'amazonia' / 'macaco.js').read_text(encoding='utf-8') + '\t\t\tlet pe = {\n\t\t\t\tdog: oe,')
once('\t\t\t\tthief: (e) => de(e, !0),\n', '\t\t\t\tthief: (e) => de(e, !0),\n\t\t\t\tmonkey: (e) => mmMk(e),\n')
once('t.root.rotation.set(o ? 1.05 : 0, i * (o ? 1.25 : .75), 0, "YXZ"), ze.poseParrot(t, a, o, s);', 't.root.rotation.set(o ? t.pitch ?? 1.05 : 0, i * (o ? 1.25 : .75), 0, "YXZ"), (t.pose || ze.poseParrot)(t, a, o, s);')
once('tt(e, Ze(Ne.gold ? "goldThief" : "thief", () => ze.thief(color)), l, u, m, t / 1e3, d, f, r * 1.55);',
     'tt(e, ' + _AW + ' ? Ze(Ne.gold ? "goldMonkey" : "monkey", () => ze.monkey(color)) : Ze(Ne.gold ? "goldThief" : "thief", () => ze.thief(color)), l, u, m, t / 1e3, d, f, r * 1.55);')
# nomes nos avisos
once('const name = Ne.gold ? "Pirata Dourado" : "Papagaio do pirata";', 'const name = ' + _AW + ' ? Ne.gold ? "Macaco Dourado" : "Macaco-prego" : Ne.gold ? "Pirata Dourado" : "Papagaio do pirata";')
once('ht("Xô, papagaio!", "O gato protegeu suas moedas")', 'ht(' + _AW + ' ? "Xô, macaco!" : "Xô, papagaio!", "O gato protegeu suas moedas")')
once('"O papagaio do pirata atacou a caixinha")', '(' + _AW + ' ? "O macaco-prego atacou a caixinha" : "O papagaio do pirata atacou a caixinha"))')
once('yt("O papagaio do pirata passou por aqui",', 'yt(' + _AW + ' ? "O macaco-prego passou por aqui" : "O papagaio do pirata passou por aqui",')
once('"Espante o " + (Ne.gold ? "Pirata Dourado" : "papagaio do pirata") + " primeiro"', '"Espante o " + (' + _AW + ' ? Ne.gold ? "Macaco Dourado" : "macaco-prego" : Ne.gold ? "Pirata Dourado" : "papagaio do pirata") + " primeiro"')
once('const label = h.kind === "orca" ? h.gold ? "Orca Dourada" : "Orca" : h.gold ? "Tubarão Dourado" : "Tubarão";', 'const label = h.kind === "orca" ? h.gold ? "Orca Dourada" : "Orca" : ' + _AW + ' ? h.gold ? "Jacaré Dourado" : "Jacaré-açu" : h.gold ? "Tubarão Dourado" : "Tubarão";')
once('ht((event.kind === "orca" ? "Orca" : "Tubarão") + (event.gold ? event.kind === "orca" ? " Dourada" : " Dourado" : ""),', 'ht((event.kind === "orca" ? "Orca" : ' + _AW + ' ? "Jacaré" : "Tubarão") + (event.gold ? event.kind === "orca" ? " Dourada" : " Dourado" : ""),')
once('ht(event.kind === "orca" ? "Orca!" : "Tubarão!", "Pesca interrompida por "', 'ht(event.kind === "orca" ? "Orca!" : ' + _AW + ' ? "Jacaré!" : "Tubarão!", "Pesca interrompida por "')
once('game.book.predator.kind === "orca" ? "Orca Dourada" : "Tubarão Dourado")', 'game.book.predator.kind === "orca" ? "Orca Dourada" : ' + _AW + ' ? "Jacaré Dourado" : "Tubarão Dourado")')
once('<div><small>Papagaio do pirata</small>', '<div><small>" + (' + _AW + ' ? "Macaco-prego" : "Papagaio do pirata") + "</small>')

# ---------------------------------------------------------------- 7 lendas da Amazônia (dados e desenho em amazonia/lendas.js)
once('function Gf(', (here / 'amazonia' / 'lendas.js').read_text(encoding='utf-8') + '\nfunction Gf(')
once('})), Hl = Object.fromEntries([...Bl, ...Vl].map((e) => [e.id, e]));', '})), mmAL = mmAmzLegDefs(), Hl = Object.fromEntries([...Bl, ...Vl, ...mmAL].map((e) => [e.id, e]));')
once('\t"suns"\n], ru = Object.fromEntries([...Bl, ...Vl].filter(', '\t"suns",\n\t...mmAmzIds()\n], ru = Object.fromEntries([...Bl, ...Vl, ...mmAL].filter(')
once('var tu = {\n', 'var tu = {\n\t...mmAmzTu(),\n')
once('var Sf = {\n', 'var Sf = {\n\t...mmAmzSf(),\n')
once('var Ef = {\n', 'var Ef = {\n\t...mmAmzEf(),\n')
once('\tif (i) return o === 12 && n.night', '\tif (i === 2) return mmAmzJl(o, s, n);\n\tif (i) return o === 12 && n.night')
once('function uu(e, t, n) {\n\treturn e === "ship"', 'function uu(e, t, n) {\n\tif (mmAmzIs(e)) return mmAmzUu(e, n);\n\treturn e === "ship"')
once('\tfox: "rare"\n})[k] || "night"', '\tfox: "rare",\n\tboto: "rare",\n\tiara: "rare",\n\tonca: "rare",\n\tnaia: "rare"\n})[k] || "night"')
once('function mm(e, t, n) {\n\tlet { X: r, Y: i, H: a, w: o, h: s }', 'function mm(e, t, n) {\n\tif (mmAmzIs(n.id)) return mmAmzClue(e, t, n);\n\tlet { X: r, Y: i, H: a, w: o, h: s }')
once('\tif (!n || n.id === "whale") return;\n\tif (n.step < 4) return mm(e, t, n);', '\tif (!n || n.id === "whale") return;\n\tif (mmAmzIs(n.id)) return mmAmzLeg(e, t, n);\n\tif (n.step < 4) return mm(e, t, n);')
# replay: duração de cada aparição
once('\t\t\tsuns: 64\n\t\t}, le =', '\t\t\tsuns: 64,\n\t\t\tboto: 55,\n\t\t\tiara: 58,\n\t\t\tmula: 40,\n\t\t\tboitata: 39,\n\t\t\tonca: 60,\n\t\t\tmapinguari: 55,\n\t\t\tnaia: 62\n\t\t}, le =')
# garrafas: 7 cartas novas, e cada mundo só dá as suas (Amazônia só as da Amazônia)
once('\t\t], j = e.getElementById("bottles")', '\t\t\t, ...mmAmzBottles()\n\t\t], j = e.getElementById("bottles")')
once('let i = o.bottles.length;\n\t\t\tif (i >= A.length || A[i].north && !r()?.book?.north) return;',
     'let mmW = mmBW(r()?.book), i = A.findIndex((e, t) => !o.bottles.includes(t) && (mmW === 2 ? e.amazon : !e.amazon && (!e.north || mmW === 1)));\n\t\t\tif (i < 0) return;')
once('Algumas só aparecem nas águas do Ártico.', 'Algumas só aparecem no Ártico ou na Amazônia.')
once('n = t[e.bottles.length], r = [...e.bottles]', 'mmW = mmBW(globalThis.mmGame?.book), n = t.find((t, n) => !e.bottles.includes(n) && (mmW === 2 ? t.amazon : !t.amazon && (!t.north || mmW === 1))) || t.find((t, n) => !e.bottles.includes(n) && !t.amazon), r = [...e.bottles]')
once('${n.north ? "Pesque no Ártico" : "Continue pescando"}', '${n.amazon ? "Pesque na Amazônia" : n.north ? "Pesque no Ártico" : "Continue pescando"}')
# Diário de Bordo: volume III (Amazônia) na aba 4, mostrada entre Ártico e Garrafas
once('var Am = [Bl, Vl], jm = [...Bl, ...Vl], Mm', 'var Am = [Bl, Vl, null, null, mmAL], jm = [...Bl, ...Vl, ...mmAL], mmLV = (e) => e.amazon ? 4 : +!!e.polar, Mm')
once('\t"70°26′ N · 18°04′ E"\n], Fm', '\t"70°26′ N · 18°04′ E",\n\t"3°06′ S · 60°02′ O",\n\t"1°56′ S · 55°31′ O",\n\t"2°27′ S · 54°42′ O",\n\t"3°22′ S · 64°43′ O",\n\t"1°43′ S · 61°55′ O",\n\t"2°51′ S · 59°58′ O",\n\t"3°08′ S · 58°26′ O"\n], Fm')
once('m = (e) => e.filter((e) => f(e.id) === 4).length, h = () => !S(e);', 'm = (e) => e.filter((e) => f(e.id) === 4).length, h = () => !S(e), mmHA = () => !mmAmzOk(e);')
once('l = Number(n ? !!Hl[n].polar : !!e.north), u = n || Am[l][0].id;', 'l = n ? mmLV(Hl[n]) : [0, 1, 4][mmBW(e)], u = n || Am[l][0].id;')
once('Volume ${l ? "II" : "I"}', 'Volume ${["I", "II", "", "", "III"][l]}')
once('let e = jm.filter((e) => (!e.polar || !h()) && e.id !== s.focus && f(e.id) < 4)', 'let e = jm.filter((e) => (e.amazon ? !mmHA() : !e.polar || !h()) && e.id !== s.focus && f(e.id) < 4)')
once('Expedições · ${m(jm)} / 14', 'Expedições · ${m(jm)} / ${jm.length}')
once('l < 2 && !(l === 1 && h()) && s.notes[u]?.unread', '(l < 2 || l === 4) && !(l === 1 && h()) && !(l === 4 && mmHA()) && s.notes[u]?.unread')
once('''			!h() && p(Vl),
			c.x.bottles.some((e) => !c.x.read.includes(e)),
			!1
		];''', '''			!h() && p(Vl),
			c.x.bottles.some((e) => !c.x.read.includes(e)),
			!1,
			!mmHA() && p(mmAL)
		];''')
once('''		n.innerHTML = `<nav class="logTabs">${[
			"Mar Aberto",
			"Ártico",
			"Garrafas",
			"Expedições"
		].map((e, t) => `<button''', '''		n.innerHTML = `<nav class="logTabs">${[
			[0, "Mar Aberto"],
			[1, "Ártico"],
			[4, "Amazônia"],
			[2, "Garrafas"],
			[3, "Expedições"]
		].map(([t, e]) => `<button''')
once(': l === 1 && h() ? "<section class=\\"paperLog\\"><h3>Passagem do Norte</h3>', ': l === 4 && mmHA() ? "<section class=\\"paperLog\\"><h3>Rio adentro</h3><p>Pesque 1.000 peixes e descubra 40 espécies do Ártico para abrir o volume da Amazônia.</p><button data-locate=\\"\\">Ver mapa</button></section>" : l === 1 && h() ? "<section class=\\"paperLog\\"><h3>Passagem do Norte</h3>')
once('l = +e.dataset.volume, l < 2 && (u =', 'l = +e.dataset.volume, (l < 2 || l === 4 && !mmHA()) && (u =')
once('u = e.dataset.tale || e.dataset.openlog, l = Number(!!Hl[u].polar), C()', 'u = e.dataset.tale || e.dataset.openlog, l = mmLV(Hl[u]), C()')
# conquista
once('''			"Encontre as 120 espécies da Amazônia",
			Object.keys(e.known).filter((e) => p[e]?.amazon).length,
			120
		]''', '''			"Encontre as 120 espécies da Amazônia",
			Object.keys(e.known).filter((e) => p[e]?.amazon).length,
			120
		],
		[
			"Coração da floresta",
			"Confirme as sete lendas da Amazônia",
			r(mmAL),
			7
		]''')
# círculo dourado da pista na altura certa (margem ou água)
once('}, g = .76 * t, _ = f ? u * .59 : u + (d - u) * (a === "vortex" ? .6 : .26);', '}, g = .76 * t, _ = f ? u * .59 : u + (d - u) * (mmAmzIs(a) ? mmAmzDy(a) : a === "vortex" ? .6 : .26);')
# miniatura enquanto a pintura carrega (a pintura entra sozinha quando termina de carregar)
once('\tif (jf(r, t, n)) return;\n', '\tif (jf(r, t, n)) return;\n\tif (mmAmzIs(t)) return X(r, qd(r, 0, 252, [0, "#0e2a22"], [1, "#2f6a4a"]), 0, 0, 480, 252);\n')

# ---------------------------------------------------------------- arte detalhada (amazonia/arte.js)
# Iara em camadas: as imagens do kit (já limpas pelo iara-rig/preparar.py) entram no arquivo como dados
_rig = _json.loads((here / 'amazonia' / 'iara-rig' / 'iara-rig.json').read_text(encoding='utf-8'))
_rig['src'] = {l['id']: _webp('iara-rig/' + l['id'] + '.webp') for l in _rig['camadas']}
once('function Gf(', 'globalThis.mmIaraRig = ' + _json.dumps(_rig) + ';\nfunction Gf(')
# Mapinguari em camadas (mapinguari-rig/preparar.py)
_mrig = _json.loads((here / 'amazonia' / 'mapinguari-rig' / 'mapinguari-rig.json').read_text(encoding='utf-8'))
_mrig['src'] = {l['id']: _webp('mapinguari-rig/' + l['id'] + '.webp') for l in _mrig['camadas']}
once('function Gf(', 'globalThis.mmMapRig = ' + _json.dumps(_mrig) + ';\nfunction Gf(')
once('function Gf(', (here / 'amazonia' / 'arte.js').read_text(encoding='utf-8') + '\n' + (here / 'amazonia' / 'arte-lendas.js').read_text(encoding='utf-8') + '\nfunction Gf(')
# ---------------------------------------------------------------- eventos do rio (amazonia/eventos.js)
once('function Gf(', (here / 'amazonia' / 'eventos.js').read_text(encoding='utf-8') + '\nfunction Gf(')
# pororoca balança o barco quando a onda passa
once('this.sea = (a?.sea || 0) * (1 - .55 * mmJg),', 'this.sea = (a?.sea || 0) * (1 - .55 * mmJg) + mmJg * mmPoroSea(e, t),')
# Piracema = Fishing Rush da Amazônia
once('\t\tif (left !== last) {\n\t\t\tlast = left;', '\t\tglobalThis.mmRushOn = left > 0 && globalThis.mmWorldNow === 2;\n\t\tif (left !== last) {\n\t\t\tlast = left, timer.title = (globalThis.mmWorldNow === 2 ? "Piracema" : "Fishing Rush") + " · até 75% menos espera e peixe valendo ×2";')
once('q = "Fishing Rush ×" + mmFr + " · " + q);', 'q = (' + _AW + ' ? "Piracema ×" : "Fishing Rush ×") + mmFr + " · " + q);')
once('(event.gold ? "para ativar Fishing Rush!" : "para espantar!")', '(event.gold ? ' + _AW + ' ? "para ativar a Piracema!" : "para ativar Fishing Rush!" : "para espantar!")')
once('globalThis.mmLegToast?.("Fishing Rush!", "Até 75% menos espera', 'globalThis.mmLegToast?.(' + _AW + ' ? "Piracema!" : "Fishing Rush!", (' + _AW + ' ? "Os cardumes sobem o rio. " : "") + "Até 75% menos espera')
# Amazônia: o papagaio de estimação vai embora voando e o macaco-prego toma o lugar dele no barco
# (e é o macaco que sai e volta com moedas). Ao sair da Amazônia, o macaco pula fora e o papagaio volta.
_MK = '(globalThis.mmWorldNow === 2)'
once('\t\t\t\tparrot: (e, t, n) => fe(e, t, 0, !1)\n', '\t\t\t\tparrot: (e, t, n) => fe(e, t, 0, !1),\n\t\t\t\tmonkey: (e, t, n) => mmMkPose(e, t, 0, !1)\n')
once('Ye = /* @__PURE__ */ new Map(), Xe = /* @__PURE__ */ new Map(),',
     'Ye = /* @__PURE__ */ new Map(), mmSw = null, mmSwWas = null, Xe = /* @__PURE__ */ new Map(),')
once('for (let [t, r] of Ye) (!n.includes(t) || r.skin !== p.pets[t].skin || r.root.parent !== e) && (',
     'let mmK = ' + _MK + ';\n\t\t\tif (n.includes("parrot")) mmSwWas !== null && mmSwWas !== mmK && (mmSw = { at: r, mk: mmK }), mmSwWas = mmK;\n\t\t\telse mmSwWas = null, mmSw = null;\n\t\t\tmmSw && r - mmSw.at > 2600 && (mmSw = null);\n\t\t\tfor (let [t, r] of Ye) (!n.includes(t) || r.skin !== p.pets[t].skin || r.root.parent !== e || t === "parrot" && !!r.mk !== mmK) && (')
once('n || (n = ze.build(a, D(a)), n.skin = p.pets[a].skin, Ye.set(a, n), e.add(n.root)), n.root.position.set(...Ke(a)), n.root.scale.setScalar(qe[a] * (p.active ? .84 : 1)), n.root.visible = !(a === "parrot" && Be);',
     'n || (n = a === "parrot" && mmK ? Object.assign(ze.monkey({}), { mk: 1 }) : ze.build(a, D(a)), n.skin = p.pets[a].skin, Ye.set(a, n), e.add(n.root)), n.root.position.set(...Ke(a)), n.root.scale.setScalar(qe[a] * (n.mk ? 1.12 : 1) * (p.active ? .84 : 1)), n.root.visible = !(a === "parrot" && (Be || mmSw));')
once('mmP && xe(mmP) && !e.hidden && t < 1 && n < 1 && ht("+" + mmP, mmP > 1 ? "O papagaio trouxe moedas" : "O papagaio trouxe uma moeda");',
     'mmP && xe(mmP) && !e.hidden && t < 1 && n < 1 && ht("+" + mmP, ' + _MK + ' ? mmP > 1 ? "O macaco trouxe moedas" : "O macaco trouxe uma moeda" : mmP > 1 ? "O papagaio trouxe moedas" : "O papagaio trouxe uma moeda");')
once('\t\t\tif (i === "parrot" && Be) {\n\t\t\t\tnt(e, a, r, le(c[0], c[1] + .3, c[2]), u);',
     '\t\t\tif (i === "parrot" && mmSw && ze) {\n\t\t\t\tmmSwap(e, a, r, le(c[0], c[1] + .3, c[2]));\n\t\t\t\treturn;\n\t\t\t}\n\t\t\tif (i === "parrot" && Be) {\n\t\t\t\tnt(e, a, r, le(c[0], c[1] + .3, c[2]), u);')
once('tt(e, Ze("trip:" + (p.pets.parrot?.skin || 0), () => ze.build("parrot", t)), l, u, d, n / 1e3, 1, f, o * qe.parrot);',
     _MK + ' ? tt(e, Ze("tripMk", () => ze.monkey({})), l, u, d, n / 1e3, 1, f, o * qe.parrot * 1.12) : tt(e, Ze("trip:" + (p.pets.parrot?.skin || 0), () => ze.build("parrot", t)), l, u, d, n / 1e3, 1, f, o * qe.parrot);')
# a troca: quem sai voa/pula pra direita e some; quem chega vem da direita e pousa no lugar
once('\t\tfunction nt(e, t, n, r, i) {',
     '''\t\tfunction mmSwap(e, t, n, r) {
\t\t\tlet a = (n - mmSw.at) / 1e3, o = ue, c = [e.canvas.width + o * 2, r[1] - o * 3.2];
\t\t\tlet go = (k, from, to, w, d) => {
\t\t\t\tlet q = k * k * (3 - 2 * k), x = from[0] + (to[0] - from[0]) * q, y = from[1] + (to[1] - from[1]) * q - Math.sin(q * Math.PI) * o * w;
\t\t\t\treturn [x, y, d];
\t\t\t};
\t\t\tlet mkOut = !mmSw.mk, P = (mk) => mk ? Ze("tripMk", () => ze.monkey({})) : Ze("trip:" + (p.pets.parrot?.skin || 0), () => ze.build("parrot", t)), S = (mk) => o * qe.parrot * (mk ? 1.12 : 1);
\t\t\tif (a < 1.3) {
\t\t\t\tlet k = Math.min(1, a / 1.3), [x, y] = go(k, r, c, mkOut ? .9 : .5);
\t\t\t\ttt(e, P(mkOut), x, y, 1, n / 1e3, 1, !1, S(mkOut));
\t\t\t}
\t\t\tif (a > 1) {
\t\t\t\tlet k = Math.min(1, (a - 1) / 1.5), [x, y] = go(k, c, r, mkOut ? .4 : .9);
\t\t\t\ttt(e, P(!mkOut), x, y, -1, n / 1e3, k < .97 ? 1 : 0, !1, S(!mkOut));
\t\t\t}
\t\t}
\t\tfunction nt(e, t, n, r, i) {''')
# mapa do Ártico: os nomes desenhados são só os 12 lugares do Ártico (antes "slice(12)" pegava também os da Amazônia)
once('\tfor (let e of t.slice(12)) {\n\t\tlet [t, r] = rh(e.mid, !0);', '\tfor (let e of t.slice(12, 24)) {\n\t\tlet [t, r] = rh(e.mid, !0);')
# ---------- Macaco pula em vez de voar (21/12/2026) ----------
# O macaco usava o caminho e a pose de voo do papagaio (braços abertos batendo como asas).
# Agora ele dá pulos de verdade: agacha, salta num arco alto (braços para a frente, rabo para trás)
# e cai amortecendo. Ladrão: pula de fora da tela para cima das moedas, rouba e pula de volta.
# Estimação: pula alto para fora da tela, volta pulando nas moedas, deixa a moeda e pula de volta no barco.
once('\t\tfunction nt(e, t, n, r, i) {', '''\t\tfunction mmArc(A, B, k, h) {
\t\t\treturn [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k - h * 4 * k * (1 - k)];
\t\t}
\t\tfunction mmMkDraw(e, M, x, y, dir, t, j, carry, c) {
\t\t\tif (x < -c * 1.5 || x > e.canvas.width + c * 1.5) return;
\t\t\tlet k = j.k || 0, q = j.sq || 0;
\t\t\tM.pose(M, t, 0, carry);
\t\t\tM.root.rotation.set(j.air ? .15 + .7 * Math.sin(k * Math.PI) + .2 * k : .3 * q, dir * (j.air ? 1.3 : .95), 0, "YXZ");
\t\t\tif (j.air) {
\t\t\t\tlet a = -2.5 + 1.1 * k;
\t\t\t\tM.wL.rotation.set(a, 0, -.25), M.wR.rotation.set(a + .15, 0, .25);
\t\t\t\tM.head.rotation.set(-.3 + .6 * k, 0, 0), M.tail.rotation.set(.7 - .5 * k, 0, 0), M.jaw.rotation.x = .25;
\t\t\t\tlet s = k < .5 ? 1 + .1 * (1 - k * 2) : 1;
\t\t\t\tM.root.scale.set(2 - s, s, 2 - s);
\t\t\t} else {
\t\t\t\tM.wL.rotation.x += -.5 * q, M.wR.rotation.x += -.5 * q, M.head.rotation.x += .2 * q;
\t\t\t\tM.root.scale.set(1 + .1 * q, 1 - .18 * q, 1 + .1 * q);
\t\t\t}
\t\t\tlet l = ze.render(M.root, 176, 176, 1.1, .3), u = c * 1.1;
\t\t\tM.root.scale.set(1, 1, 1);
\t\t\te.drawImage(l, x - u / 2, y - u * .77, u, u);
\t\t}
\t\tfunction mmMkRaid(n, r, c, now) {
\t\t\tlet S = [-r * 1.4, c[1] - r * 2.4], O = [-r * 1.6, c[1] - r * 3.4], off = { l: -1e4, u: 0, d: 1, m: 1, j: { air: 1 } };
\t\t\tlet jump = (A, B, k, m, h) => { let [l, u] = mmArc(A, B, k, h); return { l, u, d: 1, m, j: { air: 1, k } }; };
\t\t\tlet sit = (P, sq, m, d) => ({ l: P[0], u: P[1], d, m, j: { air: 0, sq } });
\t\t\tif (Ne.fled) {
\t\t\t\tlet q = (now - Ne.fled.at) / .85;
\t\t\t\treturn q >= 1 ? off : jump([r * Ne.fled.x, r * Ne.fled.y], O, q, -1, r * 1.5);
\t\t\t}
\t\t\tlet L = Ne.cat ? [c[0] - r * .9, c[1]] : c, back = Ne.cat ? 2.2 : 3.6;
\t\t\tif (Ne.cat && n > 2 && !Ne.said) Ne.said = 1, ht("Xô, macaco!", "O gato protegeu suas moedas");
\t\t\tif (n < .3) return off;
\t\t\tif (n < 1.25) return jump(S, L, (n - .3) / .95, 1, r * 1.3);
\t\t\tif (n < back) return sit(L, Math.max(0, 1 - (n - 1.25) / .25) + (n > back - .22 ? (n - back + .22) / .22 : 0), n > back - .22 ? -1 : 1, Ne.cat ? 1 : 0);
\t\t\tif (n < back + .95) return jump(L, O, (n - back) / .95, -1, r * 1.4);
\t\t\treturn off;
\t\t}
\t\tfunction mmMkTrip(e, n, r, c) {
\t\t\tlet a = Be.age, o = ue, R = [e.canvas.width + o * 2, r[1] - o * 2.6], P = ye(p.pile), M = Ze("tripMk", () => ze.monkey({})), sz = o * qe.parrot * 1.12, J = (j, x, y, d, carry) => mmMkDraw(e, M, x, y, d, n / 1e3, j, carry, sz);
\t\t\tif (a < .25) return J({ air: 0, sq: a / .25 }, r[0], r[1], 1, !1);
\t\t\tif (a < 1.25) { let k = (a - .25), [x, y] = mmArc(r, R, k, o * 1.6); return J({ air: 1, k }, x, y, 1, !1); }
\t\t\tif (a < 5.2) return;
\t\t\tif (a < 6.15) { let k = (a - 5.2) / .95, [x, y] = mmArc(R, P, k, o * 1.3); return J({ air: 1, k }, x, y, -1, !0); }
\t\t\tif (a > 7.2 && !Be.drop) Be.drop = 1, be([P[0], P[1] - o * .3], { dur: 320, h: o * .1 });
\t\t\tif (a < 7.75) return J({ air: 0, sq: Math.max(0, 1 - (a - 6.15) / .25) + (a > 7.5 ? (a - 7.5) / .25 : 0) }, P[0], P[1], -1, !Be.drop);
\t\t\tif (a < 8.7) { let k = (a - 7.75) / .95, [x, y] = mmArc(P, r, k, o * 1.1); return J({ air: 1, k }, x, y, 1, !1); }
\t\t\tJ({ air: 0, sq: Math.max(0, 1 - (a - 8.7) / .3) }, r[0], r[1], 1, !1);
\t\t}
\t\tfunction nt(e, t, n, r, i) {''')
# ladrão: o caminho vira pulos na Amazônia
once('let i = ye(Math.max(0, p.pile - 1)), o = [-r * 1.5, i[1] - r * 4.2], c = [i[0], i[1] - r * .02], l, u, d = 1, f = Ne.took, m = 1;\n\t\t\tif (Ne.fled) {',
     'let i = ye(Math.max(0, p.pile - 1)), o = [-r * 1.5, i[1] - r * 4.2], c = [i[0], i[1] - r * .02], l, u, d = 1, f = Ne.took, m = 1, mmJ = null;\n\t\t\tif (' + _AW + ' && ze) ({ l, u, d, m, j: mmJ } = mmMkRaid(n, r, c, a().t));\n\t\t\telse if (Ne.fled) {')
once('tt(e, ' + _AW + ' ? Ze(Ne.gold ? "goldMonkey" : "monkey", () => ze.monkey(color)) : Ze(Ne.gold ? "goldThief" : "thief", () => ze.thief(color)), l, u, m, t / 1e3, d, f, r * 1.55);',
     'mmJ ? mmMkDraw(e, Ze(Ne.gold ? "goldMonkey" : "monkey", () => ze.monkey(color)), l, u, m, t / 1e3, mmJ, f, r * 1.55) : tt(e, Ze(Ne.gold ? "goldThief" : "thief", () => ze.thief(color)), l, u, m, t / 1e3, d, f, r * 1.55);')
# estimação: a viagem das moedas vira pulos
once('\t\t\tif (i === "parrot" && Be) {\n\t\t\t\tnt(e, a, r, le(c[0], c[1] + .3, c[2]), u);',
     '\t\t\tif (i === "parrot" && Be && ze && ' + _MK + ') {\n\t\t\t\tmmMkTrip(e, r, le(c[0], c[1] + .3, c[2]));\n\t\t\t\treturn;\n\t\t\t}\n\t\t\tif (i === "parrot" && Be) {\n\t\t\t\tnt(e, a, r, le(c[0], c[1] + .3, c[2]), u);')
# troca papagaio/macaco: o macaco sai e chega pulando (o papagaio continua voando)
once('''\t\t\tif (a < 1.3) {
\t\t\t\tlet k = Math.min(1, a / 1.3), [x, y] = go(k, r, c, mkOut ? .9 : .5);
\t\t\t\ttt(e, P(mkOut), x, y, 1, n / 1e3, 1, !1, S(mkOut));
\t\t\t}
\t\t\tif (a > 1) {
\t\t\t\tlet k = Math.min(1, (a - 1) / 1.5), [x, y] = go(k, c, r, mkOut ? .4 : .9);
\t\t\t\ttt(e, P(!mkOut), x, y, -1, n / 1e3, k < .97 ? 1 : 0, !1, S(!mkOut));
\t\t\t}''', '''\t\t\tlet MJ = (j, x, y, d) => mmMkDraw(e, P(1), x, y, d, n / 1e3, j, !1, S(1));
\t\t\tif (mkOut) {
\t\t\t\tif (a < .25) MJ({ air: 0, sq: a / .25 }, r[0], r[1], 1);
\t\t\t\telse if (a < 1.25) { let k = a - .25, [x, y] = mmArc(r, c, k, o * 1.6); MJ({ air: 1, k }, x, y, 1); }
\t\t\t\tif (a > 1) {
\t\t\t\t\tlet k = Math.min(1, (a - 1) / 1.5), [x, y] = go(k, c, r, .4);
\t\t\t\t\ttt(e, P(0), x, y, -1, n / 1e3, k < .97 ? 1 : 0, !1, S(0));
\t\t\t\t}
\t\t\t} else {
\t\t\t\tif (a < 1.3) {
\t\t\t\t\tlet k = Math.min(1, a / 1.3), [x, y] = go(k, r, c, .5);
\t\t\t\t\ttt(e, P(0), x, y, 1, n / 1e3, 1, !1, S(0));
\t\t\t\t}
\t\t\t\tif (a > 1.4 && a < 2.35) { let k = (a - 1.4) / .95, [x, y] = mmArc(c, r, k, o * 1.4); MJ({ air: 1, k }, x, y, -1); }
\t\t\t\telse if (a >= 2.35) MJ({ air: 0, sq: Math.max(0, 1 - (a - 2.35) / .25) }, r[0], r[1], -1);
\t\t\t}''')
# ---------- Pouso do macaco no lugar certo (21/12/2026) ----------
# Com o gato no barco, o ladrão pousava ao lado das moedas, para trás e no ar: agora pousa nas moedas.
once('let L = Ne.cat ? [c[0] - r * .9, c[1]] : c, back', 'let L = c, back')
# Na volta da viagem e na troca papagaio/macaco, o macaco pousa no convés (o papagaio fica um pouco acima).
once('mmMkTrip(e, r, le(c[0], c[1] + .3, c[2]));', 'mmMkTrip(e, r, le(c[0], c[1], c[2]));')
once('sz = o * qe.parrot * 1.12, J =', 'sz = o * qe.parrot * 1.12 * (p.active ? .84 : 1), J =')
once('mmSwap(e, a, r, le(c[0], c[1] + .3, c[2]));', 'mmSwap(e, a, r, le(c[0], c[1] + .3, c[2]), le(c[0], c[1], c[2]));')
once('function mmSwap(e, t, n, r) {', 'function mmSwap(e, t, n, r, R0 = r) {')
once('S = (mk) => o * qe.parrot * (mk ? 1.12 : 1);', 'S = (mk) => o * qe.parrot * (mk ? 1.12 : 1) * (p.active ? .84 : 1);')
once('MJ({ air: 0, sq: a / .25 }, r[0], r[1], 1);', 'MJ({ air: 0, sq: a / .25 }, R0[0], R0[1], 1);')
once('mmArc(r, c, k, o * 1.6); MJ(', 'mmArc(R0, c, k, o * 1.6); MJ(')
once('mmArc(c, r, k, o * 1.4); MJ(', 'mmArc(c, R0, k, o * 1.4); MJ(')
once('MJ({ air: 0, sq: Math.max(0, 1 - (a - 2.35) / .25) }, r[0], r[1], -1);', 'MJ({ air: 0, sq: Math.max(0, 1 - (a - 2.35) / .25) }, R0[0], R0[1], -1);')
