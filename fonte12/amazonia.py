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
Pirarara|15|60|whisker crest|ferrugem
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
Tucunaré-paca|1|7|dots crest|tucu
Pacu-galo|.5|4|round|ferrugem
Tucunaré-açu|3|12|bars crest|tucu
Apaiari|.5|2|round dots|ferrugem
Peixe-borboleta|.01|.06|fly|prata
Tucunaré-pinima|4|14|bars gold|tucu
Pirarucu|60|220|tuna crest|pirarucu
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
Tucunaré-azul|2|9|bars crest|azul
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
    "tucu": "4d5a1f c9b43a 2a2a1a f2e08a", "pirarucu": "2d3a2b 6f7a52 b5302a e7d3a0",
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
salmon 28 paddle rear ruby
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
