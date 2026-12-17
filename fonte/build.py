import sys, pathlib

here0 = pathlib.Path(__file__).parent
src = sys.argv[1] if len(sys.argv) > 1 else str(here0 / 'original.html')
dst = sys.argv[2] if len(sys.argv) > 2 else str(here0.parent / 'index.html')
here = pathlib.Path(__file__).parent
s = open(src, encoding='utf-8').read()

def once(old, new):
    global s
    n = s.count(old)
    assert n == 1, (old[:60], n)
    s = s.replace(old, new)

once('<title>Maré Mansa 7.1.0 · Passagem do Norte · Offline</title>',
     '<title>Maré Mansa 7.1.0 · Passagem do Norte</title>\n'
     '<meta name="claude:search" content="Jogo de pesca relaxante em que um barquinho pesca sozinho em alto-mar enquanto você acompanha. '
     'Monte a coleção de espécies, decore o aquário, personalize o pescador e navegue pela carta náutica até o Ártico. '
     'Visual ilustrado de mar azul-turquesa, feito para jogar no celular deitado ou no computador. Jogo idle, incremental, de coleção.">')
once('</head>', (here / 'mobile.css').read_text(encoding='utf-8') + (here / 'extras.css').read_text(encoding='utf-8') + (here / 'moedas.css').read_text(encoding='utf-8') + '</head>')
once('<main>', (here / 'turn.html').read_text(encoding='utf-8') + '<main>')
once('Edição portátil. Para continuar esta partida, abra o mesmo arquivo na mesma pasta e use o mesmo perfil do navegador.',
     'Edição para celular e computador. A partida fica salva neste navegador: para continuar, abra sempre pelo mesmo link e no mesmo navegador.')
T = 'globalThis.mmTouch'
once('<meta name="viewport"', '<script>globalThis.mmTouch = matchMedia("(pointer: coarse)").matches;</script>\n<meta name="viewport"')
once('"Passe o mouse sobre um peixe ou clique para acompanhá-lo."', '(' + T + ' ? "Toque em um peixe para acompanhá-lo." : "Passe o mouse sobre um peixe ou clique para acompanhá-lo.")')
once('"Clique em Usar para confirmar."', '(' + T + ' ? "Toque em Usar para confirmar." : "Clique em Usar para confirmar.")')
once('"Clique no baú para abrir",', '(' + T + ' ? "Toque no baú para abrir" : "Clique no baú para abrir"),')
once('"Mais três cliques",', '(' + T + ' ? "Mais três toques" : "Mais três cliques"),')
once('"Faltam dois cliques",', '(' + T + ' ? "Faltam dois toques" : "Faltam dois cliques"),')
once('"Último clique!",', '(' + T + ' ? "Último toque!" : "Último clique!"),')
once('"Você pescou um baú do mar. Clique no baú para abrir."', '"Você pescou um baú do mar. " + (' + T + ' ? "Toque" : "Clique") + " no baú para abrir."')
once('Abra com 4 cliques para liberar', 'Abra com 4 ${' + T + ' ? "toques" : "cliques"} para liberar')
# Correção do modo Automático: o Safari do iPhone esconde o número real de núcleos,
# e o jogo achava que todo iPhone era fraco (modo Notebook, 24 FPS). No celular,
# quem decide é o ajuste em tempo real, que mede o FPS e só reduz se precisar.
once('var Sg = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2,',
     'var Sg = !globalThis.mmTouch && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2),')
once('limit: 60,', 'limit: globalThis.mmTouch ? 120 : 60,')
# App na tela de início (iPhone/Android): abre em tela cheia, sem barra do navegador.
once('<meta name="theme-color"', """<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Maré Mansa">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<meta name="theme-color\"""")
# Carta náutica no toque: coordenadas certas com zoom, toque mais tolerante e nome ao tocar.
once('let n = h.getBoundingClientRect(), r = (e.clientX - n.left) * Xf / n.width',
     'let n = (h.querySelector(".mapZoom") || h).getBoundingClientRect(), r = (e.clientX - n.left) * Xf / n.width')
once('a.filter((e) => e.d <= 1.08)', 'a.filter((e) => e.d <= (globalThis.mmTouch ? 1.45 : 1.08))')
once('let l = 1444, d;', 'let l = globalThis.mmTouch ? 7200 : 1444, d;')
once('t && v.choose(t.g), C(null);',
     't && v.choose(t.g), C(null), globalThis.mmTouch && t && (t.site ? C(t.site) : (() => { let r = (h.querySelector(".mapZoom") || h).getBoundingClientRect(); _.textContent = t.g.name, _.dataset.site = "", _.style.left = (e.clientX - r.left) * 100 / r.width + "%", _.style.top = (e.clientY - r.top) * 100 / r.height + "%", _.classList.remove("below"), _.hidden = !1; })(), clearTimeout(h.mmT), h.mmT = setTimeout(() => C(null), 2600));')
# Desempenho: com uma janela aberta, o mar 3D atrás dela fica coberto; desenha só ~15 vezes
# por segundo em vez de 60-120 (o aquário continua liso). Economiza bateria e esquenta menos.
once('k_ !== t || e || og !== sg', '(k_ !== t && (!fg.open || performance.now() - (globalThis.mmD || 0) > 66 && (globalThis.mmD = performance.now()))) || e || og !== sg')
once('"O jogo ajusta a resolução e ativa o modo Notebook se necessário."', '(globalThis.mmTouch ? "O jogo mede o desempenho do aparelho e ajusta a resolução sozinho." : "O jogo ajusta a resolução e ativa o modo Notebook se necessário.")')
# Vibração leve quando aparece peixe novo ou baú (onde o aparelho permitir).
once('Hg(Ag.data), k_ = -1', 'Hg(Ag.data), globalThis.mmHaptic?.(2), k_ = -1')
# Configurações no celular: nomes certos e opções do celular (tela acesa, vibração, janela flutuante, tela cheia).
once('["eco", "Notebook"]', '["eco", globalThis.mmTouch ? "Econômica" : "Notebook"]')
once('(Eg() === "eco" ? "Notebook · " : "")', '(Eg() === "eco" ? (globalThis.mmTouch ? "Econômico · " : "Notebook · ") : "")')
once('"Resolução e efeitos completos. Para computadores com boa placa de vídeo."', '(globalThis.mmTouch ? "Resolução e efeitos completos. Ideal para celulares recentes." : "Resolução e efeitos completos. Para computadores com boa placa de vídeo.")')
once('value="${Math.round($.volume * 100)}"></div>', 'value="${Math.round($.volume * 100)}"></div>${globalThis.mmSettings?.() || ""}')
# Backup da partida: o código de backup precisa salvar na hora e, ao restaurar, impedir que a
# partida antiga (ainda aberta) grave por cima antes de recarregar.
once('function xg() {\n', 'function xg() {\n\tif (globalThis.mmNoSave) return !0;\n')
once('lm($), $.grain ??= !0;', 'globalThis.mmSave = xg, lm($), $.grain ??= !0;')
# HUD mais limpo: o aquário vira um botão na barra de baixo (sem miniatura ao vivo) e o botão de pausa sai.
once(""" <button id="aquarium" title="Expandir aquário" aria-label="Abrir aquário">
  <canvas id="miniTank" width="480" height="240"></canvas>
  <span class="tankLabel"><strong>Aquário</strong><span id="residents"></span><i data-icon="full"></i></span>
  <b id="newDecor" hidden></b>
 </button>
""", "")
once('<span>Conquistas</span><b id="logDot" hidden></b></button>',
     '<span>Conquistas</span><b id="logDot" hidden></b></button>\n   <button id="aquarium" class="entry" title="Aquário" aria-label="Abrir aquário"><i data-icon="tank"></i><span>Aquário</span><canvas id="miniTank" width="480" height="240" hidden></canvas><span class="sr" id="residents"></span><b id="newDecor" hidden></b></button>')
once('var vf = {\n', 'var vf = {\n\ttank: "<path d=\\"M6.5 4.5h11l-.3 2.6Q21.8 9.5 21.4 14.6Q20.6 21 12 21.4Q3.4 21 2.6 14.6Q2.2 9.5 6.8 7.1Z\\" fill=\\"#c9f3f5\\" stroke=\\"#0b4a5c\\" stroke-width=\\".9\\"/><path d=\\"M3.1 11.2Q12 9.6 20.9 11.2Q21.6 14.8 20 17.6Q17 21 12 21Q7 21 4 17.6Q2.4 14.8 3.1 11.2Z\\" fill=\\"#26a4bb\\" stroke=\\"none\\"/><path d=\\"M4.4 18.3Q12 16.5 19.6 18.3Q17 20.9 12 21Q7 20.9 4.4 18.3Z\\" fill=\\"#ffd673\\" stroke=\\"none\\"/><path d=\\"M7.4 18.2Q6.5 15.6 7.9 13.4M8.6 18q1.1-2.5-.2-4.3\\" stroke=\\"#3fc77e\\" stroke-width=\\"1.2\\"/><path d=\\"M11 14.4q2.3-2.3 4.7 0-2.4 2.3-4.7 0Zm4.7 0 1.9-1.4v2.8Z\\" fill=\\"#ff8a3d\\" stroke=\\"#a5401a\\" stroke-width=\\".6\\"/><circle cx=\\"17.4\\" cy=\\"12.6\\" r=\\".7\\" stroke=\\"#e8fcff\\" stroke-width=\\".6\\"/><path d=\\"M5 12.6q.2 2.8 1.9 4.8\\" stroke=\\"#e8fcff\\" stroke-width=\\".9\\" opacity=\\".7\\"/><ellipse cx=\\"12\\" cy=\\"4.8\\" rx=\\"5.6\\" ry=\\"1.3\\" fill=\\"#e8fcff\\" stroke=\\"#0b4a5c\\" stroke-width=\\".9\\"/>",\n')
# Sem miniatura na tela, o aquário só é desenhado quando está aberto (economiza bateria).
once('let n = e ? fm("tankScene") : E;', 'let n = e ? fm("tankScene") : null;')
# ===== Novidades: clima e céu, garrafas com história e fisgada no tempo certo (código em extras.js) =====
# Ganchos pequenos no jogo; toda a lógica nova fica em extras.js e o save original não muda.
once('f = Cl(e, t), p = ', 'f = globalThis.mmSky ? globalThis.mmSky(e, t, Cl(e, t)) : Cl(e, t), p = ')
once('let d = wc(.63 * l + .27 * o.dusk + .24 * s);', 'let d = wc(.63 * l + .27 * o.dusk + .24 * s + (globalThis.mmMist?.(o) || 0));')
once(', Ml(r, P, !1), P.cold', ', Ml(r, P, !1), globalThis.mmFog?.(r, P), P.cold')
once('Z(e, "#cbeaf4", "M.38 -.925C.975 -.33 .72 .51 .19 .72Q-.15 .9 -.68 .72A1 1 0 0 0 .38 -.925");',
     '(globalThis.mmMoon ? globalThis.mmMoon(e) : Z(e, "#cbeaf4", "M.38 -.925C.975 -.33 .72 .51 .19 .72Q-.15 .9 -.68 .72A1 1 0 0 0 .38 -.925"));')
once('e.phase !== I_ && (I_ = e.phase, Q("#conditions").innerHTML = yf(e.icon), Q("#forecast").textContent = e.phase);',
     '(globalThis.mmPhase?.(e) || e.phase) !== I_ && (I_ = globalThis.mmPhase?.(e) || e.phase, Q("#conditions").innerHTML = yf(e.icon), Q("#forecast").textContent = I_);')
once('Vh(e, t, C, w, T, v), a && a(', 'Vh(e, t, C, w, T, v), globalThis.mmBob = [C, w, f], a && a(')
once('var Gg = new Zh($, (e, t) => {\n\tif (Ug.check()', 'var Gg = new Zh($, (e, t) => {\n\tif (globalThis.mmOnCatch?.(e, t), Ug.check()')
once('}, Og);', '}, Og);\nglobalThis.mmGame = Gg, globalThis.mmSpecies = p, globalThis.mmSay = vg, globalThis.mmIcon = yf, globalThis.mmLegends = du;')
once('var vf = {\n', 'var vf = {\n\tbottle: "<path d=\\"M9.6 1.6h4.8v2.7H9.6Z\\" fill=\\"#c98a4b\\" stroke=\\"#6b3d1c\\" stroke-width=\\".8\\"/><path d=\\"M10.2 4.3h3.6v3.6q4.6 1.7 4.6 6.7v5.6q0 1.6-1.6 1.6H7.2q-1.6 0-1.6-1.6v-5.6q0-5 4.6-6.7Z\\" fill=\\"#9fe3d9\\" stroke=\\"#0b4a5c\\" stroke-width=\\".9\\"/><path d=\\"M8.4 12.6h7.2v6.2H8.4Z\\" fill=\\"#fff1bc\\" stroke=\\"#a5401a\\" stroke-width=\\".6\\"/><path d=\\"M8.4 15.7h7.2\\" stroke=\\"#f15633\\" stroke-width=\\"1.1\\"/><path d=\\"M7.5 12.9q0-2.6 2.1-4\\" stroke=\\"#effffd\\" stroke-width=\\".9\\"/>",\n')
once('<button class="entry" id="ranking"  aria-label="Recordes"><i data-icon="podium"></i><span>Recordes</span></button>',
     '<button class="entry" id="ranking"  aria-label="Recordes"><i data-icon="podium"></i><span>Recordes</span></button>\n    <button class="entry" id="bottles" aria-label="Garrafas" title="Garrafas com mensagem" hidden><i data-icon="bottle"></i><span>Garrafas</span><b id="bottleDot" hidden></b></button>')
# Botão do mapa na barra de baixo (antes só dava para abrir tocando no nome do mar).
once('  <div class="right">\n', '  <div class="right">\n   <button id="mapBtn" class="entry" aria-label="Abrir mapa" title="Mapa"><i data-icon="atlas"></i><span>Mapa</span></button>\n')
# Lendas: replay no mar a partir do Diário e aviso quando uma lenda começa com uma janela aberta (extras.js).
once('O_ = Gg.tick(t, _g()), !!$.north', 'O_ = globalThis.mmLegend ? globalThis.mmLegend(Gg.tick(t, _g())) : Gg.tick(t, _g()), !!$.north')
once('<button class="back" id="trackLegend">', '${u ? `<button class="back mmReplay" data-replay="${r}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/></svg>Rever no mar</button>` : ""}<button class="back" id="trackLegend">')
# ===== Grande atualização: moedas, melhorias e pets (moedas.js / moedas.css) =====
# Bichos do mar a cada 40 s em vez de 23 s (menos moedas por hora, ritmo mais calmo).
once('u = Math.floor(r / 23), d = Au(u), f = r - u * 23 - 1.48', 'u = Math.floor(r / 40), d = Au(u), f = r - u * 40 - 1.48')
once('ku(s % 23, 17.36, 21.67, 1.21, 1.13)', 'ku(s % 40, 27.36, 31.67, 1.21, 1.13)')
# Visita pode ser ajustada (cachorro espanta o tubarão).
once('b.alpha *= ku(f, 0, h === "gull" ? 12.4 : 16.89, 1.35, 1.13), b;', 'b.alpha *= ku(f, 0, h === "gull" ? 12.4 : 16.89, 1.35, 1.13), globalThis.mmVisit ? globalThis.mmVisit(b) : b;')
# Pilha de moedas na caixa térmica e pets no convés: desenhados logo depois do barco.
once('r.drawImage(v, de - ue * 4.5, I - ue * 6.245, ue * 9, ue * 7.55), id(', 'r.drawImage(v, de - ue * 4.5, I - ue * 6.245, ue * 9, ue * 7.55), globalThis.mmDeck?.(r, P, (x, y, z) => { let q = a.boat.localToWorld(T.clone().set(x, y, z)); return [de + ue * q.x, I - ue * Bh(q)]; }, ue, c.cooler === 1 ? 1.975 : c.cooler ? 1.774 : 1.649), id(')
# Por cima de tudo: moedas voando, papagaio do pirata, "!" do tubarão.
once('d && Jm(r, P, I, d), me.flash', 'd && Jm(r, P, I, d), globalThis.mmTop?.(r, P, I, a.expression), me.flash')
once('return (C.sleep || C.surprise) && a.localToWorld(C.origin.set(0, 0, 0)), m.rotation.y', 'return a.localToWorld(C.origin.set(0, 0, 0)), m.rotation.y')
# Gaivota chega com a moeda no bico.
once('J(e, "#142241", 3, -1, 1.72, 1.94), e.restore();', 'J(e, "#142241", 3, -1, 1.72, 1.94), globalThis.mmBeak?.(e, a), e.restore();')
# Baú: às vezes vem um saquinho de moedas ou uma cor nova de pet.
once('let f = im(d);', 'let f = im(d); globalThis.mmChest?.(o);')
once('function Ah(e = {}) {', 'globalThis.mmRig = { Dc, Pc, K, Fc, Ic, Lc, Rc, Hc, Gc, kc, Oc, low: () => jc, T: { Vector2: L, Vector3: z, Color: B, Shape: xi, Lathe: li, Extrude: Qi, Tube: la, Sphere: aa, CatmullRom: Yr, Bezier3: ei, Geometry: Qn, F32: Wn, Mesh: ur } };\nfunction Ah(e = {}) {')
once('w.copy(a.update(p, ie, ae, oe, m, ne, se, t.napAge, t.elapsed, d, t.legend, t.load, t.cold, P)),', 'w.copy(a.update(p, ie, ae, oe, m, ne, se, t.napAge, t.elapsed, d, t.legend, t.load, t.cold, P)), globalThis.mmPose?.(a.boat, P),')
once('Ag && t - Ag.at >= 4.8 && (Ag = null);', 'Ag && t - Ag.at >= 4.8 && (Ag = null); globalThis.mmCardOn = !!Ag;')
i = s.rindex('</body>')
s = s[:i] + (here / 'mobile.js').read_text(encoding='utf-8') + (here / 'extras.js').read_text(encoding='utf-8') + (here / 'pets3d.js').read_text(encoding='utf-8') + (here / 'moedas.js').read_text(encoding='utf-8') + (here / 'tutorial.js').read_text(encoding='utf-8') + s[i:]
import hashlib
ver = hashlib.sha256(s.encode()).hexdigest()[:12]
s = s.replace('const BUILD = "__BUILD__";', 'const BUILD = "' + ver + '";', 1)
open(dst, 'w', encoding='utf-8').write(s)
open(pathlib.Path(dst).parent / 'version.txt', 'w').write(ver + '\n')
print('ok', len(s.encode()))
