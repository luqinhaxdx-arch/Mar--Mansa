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
once('</head>', (here / 'mobile.css').read_text(encoding='utf-8') + '</head>')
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
i = s.rindex('</body>')
s = s[:i] + (here / 'mobile.js').read_text(encoding='utf-8') + s[i:]
open(dst, 'w', encoding='utf-8').write(s)
print('ok', len(s.encode()))
