# Monta o Maré Mansa 11.3.7 (versão feita no ChatGPT) num arquivo único: ../index.html
# Tudo fica dentro do HTML (código, estilos, imagens e fontes), então funciona:
#  - no link do GitHub Pages;
#  - abrindo o index.html direto do zip, sem servidor.
# Uso: python3 fonte11/build11.py
import base64, hashlib, pathlib, re

here = pathlib.Path(__file__).parent
out = here.parent / 'index.html'

def data_uri(name, mime):
    return 'data:' + mime + ';base64,' + base64.b64encode((here / name).read_bytes()).decode()

MIME = {'.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2'}
def uri(name):
    return data_uri(name, MIME[pathlib.Path(name).suffix])

js = (here / 'main.js').read_text(encoding='utf-8')

def once(old, new):
    global js
    n = js.count(old)
    assert n == 1, (old[:80], n)
    js = js.replace(old, new)

# 1) Mesmo save da versão do GitHub (7.1.0): quem já joga pelo link continua de onde parou.
once('Rv = "mare-mansa-v6-r2", zv = "mare-v4-device"',
     'Rv = "mare-mansa-portatil-71", zv = "mare-mansa-portatil-71-semente"')

# 2) Fora do site do ChatGPT não existe servidor (/api). Sem ele:
#    - relógio do mar usa o relógio do aparelho;
#    - aviso de atualização lê version.txt (igual à versão anterior do GitHub);
#    - ranking online explica que só funciona pelo link do ChatGPT (recordes pessoais continuam).
SERVER = 'globalThis.mmServer'
once('''	async function n() {
		if (document.hidden) return;
		let n = Date.now();
		try {
			let r = await fetch("/api/mar", {''',
     '''	async function n() {
		if (document.hidden || !''' + SERVER + ''') return;
		let n = Date.now();
		try {
			let r = await fetch("/api/mar", {''')
once('''				let e = await fetch("/api/versao", {
					cache: "no-store",
					signal: AbortSignal.timeout(1e4)
				});
				if (!e.ok) return !1;
				let { release: t } = await e.json();''',
     '''				if (location.protocol === "file:") return !1;
				let e = await fetch(''' + SERVER + ''' ? "/api/versao" : "version.txt", {
					cache: "no-store",
					signal: AbortSignal.timeout(1e4)
				});
				if (!e.ok) return !1;
				let { release: t } = ''' + SERVER + ''' ? await e.json() : { release: (await e.text()).trim() };''')
once('''	async function y(e) {
		let t = await fetch("/api/frota?v=7", {''',
     '''	async function y(e) {
		if (!''' + SERVER + ''') throw Error("Use o link do jogo no ChatGPT para ver o ranking da turma. Aqui ficam seus recordes pessoais.");
		let t = await fetch("/api/frota?v=7", {''')
once('''			o = "Ranking indisponível no momento. A pesca continua neste navegador.";''',
     '''			o = ''' + SERVER + ''' ? "Ranking indisponível no momento. A pesca continua neste navegador." : "O ranking da turma fica no link do jogo no ChatGPT. Aqui ficam seus recordes pessoais.";''')
once('''			o = "Sem conexão. Vamos sincronizar assim que possível.", v() && S();''',
     '''			o = ''' + SERVER + ''' ? "Sem conexão. Vamos sincronizar assim que possível." : "O ranking da turma fica no link do jogo no ChatGPT. Aqui ficam seus recordes pessoais.", v() && S();''')
# Sem servidor, a fila de lances para o ranking nunca é enviada: guarda só as últimas 400.
once('e.castAction?.some(Boolean) && (e.actions ??= []).push([e.turns, ...e.castAction]),',
     'e.castAction?.some(Boolean) && (e.actions ??= []).push([e.turns, ...e.castAction]), !' + SERVER + ' && e.actions?.length > 400 && e.actions.splice(0, e.actions.length - 400),')

# 2b) Textos de "clique" viram "toque" no celular (a versão do ChatGPT perdeu alguns ajustes).
T = 'globalThis.mmTouch'
def tt(pc, cel):
    once(pc, '(' + T + ' ? ' + cel + ' : ' + pc + ')')
tt('"Gold Fish! Clique quando o aro ficar dourado."', '"Gold Fish! Toque quando o aro ficar dourado."')
tt('"Gold Fish! Clique nos papagaios para coletar até "', '"Gold Fish! Toque nos papagaios para coletar até "')
tt('"Gold Fish · Clique nos papagaios"', '"Gold Fish · Toque nos papagaios"')
tt('"Clique agora no círculo dourado!"', '"Toque agora no círculo dourado!"')
tt('"Clique · "', '"Toque · "')
tt('"Passe o mouse sobre um peixe ou clique para acompanhá-lo."', '"Toque em um peixe para acompanhá-lo."')
tt('"Clique em Usar para confirmar."', '"Toque em Usar para confirmar."')
once('Abra com 4 cliques para liberar', 'Abra com 4 ${' + T + ' ? "toques" : "cliques"} para liberar')
tt('"Inicie uma expedição, navegue até a região e clique nas pistas brilhantes no mar para confirmar a lenda."',
   '"Inicie uma expedição, navegue até a região e toque nas pistas brilhantes no mar para confirmar a lenda."')
tt('"Volte ao jogo e clique no momento certo."', '"Volte ao jogo e toque no momento certo."')
tt('"Clique para voltar à fisgada no Maré Mansa."', '"Toque para voltar à fisgada no Maré Mansa."')
tt('"Volte ao Maré Mansa e clique no círculo dourado antes que ele desapareça."',
   '"Volte ao Maré Mansa e toque no círculo dourado antes que ele desapareça."')
tt('"Você tem 30 segundos para clicar no círculo dourado. O aviso abre a aba atual do jogo."',
   '"Você tem 30 segundos para tocar no círculo dourado. O aviso abre o jogo."')
tt('"Você pescou um baú do mar. Clique no baú para abrir."', '"Você pescou um baú do mar. Toque no baú para abrir."')
tt('"Clique agora!"', '"Toque agora!"')
tt('" em “Agora!” para a fisgada perfeita. Acertar perto também aumenta a chance de raro ou variante. Sem clicar, a pesca continua sozinha."',
   '" em “Agora!” para a fisgada perfeita. Acertar perto também aumenta a chance de raro ou variante. Sem tocar, a pesca continua sozinha."')
tt('"O jogo ajusta a resolução e ativa o modo Notebook se necessário."', '"O jogo mede o desempenho do aparelho e ajusta a resolução sozinho."')
tt('"Resolução e efeitos completos. Para computadores com boa placa de vídeo."', '"Resolução e efeitos completos. Ideal para celulares recentes."')
once('Maré Mansa 11.3.7 · A coleção fica salva neste navegador. O ranking sincroniza o tempo de jogo e as capturas. Só quem escolhe um apelido aparece no placar.',
     'Maré Mansa 11.3.7 · A coleção fica salva neste navegador. ${' + SERVER + ' ? "O ranking sincroniza o tempo de jogo e as capturas. Só quem escolhe um apelido aparece no placar." : "O ranking da turma fica no link do jogo no ChatGPT."}')

# 2c) Pistas das expedições (círculo dourado):
#  - no celular a área de toque fica maior (raio mínimo de 34 px na tela), porque o círculo
#    desenhado tem só ~16 px de raio e alguns se movem;
#  - a pista do Kraken (e outras perto do rodapé) fica por baixo dos botões da barra
#    (ex.: "Fossa das Sombras") e o toque abria o mapa. Agora um toque/clique na pista vale
#    mesmo por cima de um botão ou aviso, e o clique desse toque não chega ao botão.
once('if (wf(Ty, r, i)) {',
     'if (wf(Ty, r, i) || ' + T + ' && Ty && Math.hypot(Ty.x - r, Ty.y - i) <= Math.max(Ty.r, 34 / n)) {')
once('xv.addEventListener("pointerdown", Ey, !0)',
     'xv.addEventListener("pointerdown", Ey, !0), window.addEventListener("pointerdown", (e) => {'
     ' if (!Ty || e.target === xv || e.button || e.target.closest?.("dialog")) return;'
     ' let t = xv.getBoundingClientRect(), n = Math.min(t.width / xv.width, t.height / xv.height), r = (e.clientX - t.left - t.width / 2) / n + xv.width / 2, i = (e.clientY - t.top - t.height / 2) / n + xv.height / 2;'
     ' if (!(wf(Ty, r, i) || ' + T + ' && Math.hypot(Ty.x - r, Ty.y - i) <= Math.max(Ty.r, 34 / n))) return;'
     ' let a = 0; Ey({ button: 0, currentTarget: xv, clientX: e.clientX, clientY: e.clientY, preventDefault() {}, stopImmediatePropagation() { a = 1; } });'
     ' a && (e.preventDefault(), e.stopImmediatePropagation(), globalThis.mmClueTap = performance.now());'
     ' }, !0), window.addEventListener("click", (e) => {'
     ' performance.now() - (globalThis.mmClueTap || -1e9) < 700 && (globalThis.mmClueTap = 0, e.preventDefault(), e.stopImmediatePropagation());'
     ' }, !0)')

# 2d) Diário: as duas colunas rolam cada uma por si (layout do celular deitado). Quando o
#     diário se redesenha (nova captura, troca de lenda), mantém a rolagem de cada coluna e,
#     ao abrir em outra lenda, mostra o item escolhido na lista.
once('\t\tn.innerHTML = `<nav class="logTabs">',
     '\t\tlet mmS = [n.querySelector(".indexLeaf")?.scrollTop || 0, n.querySelector(".inkLeaf")?.scrollTop || 0, n.dataset.mmTale];\n'
     '\t\tn.innerHTML = `<nav class="logTabs">')
once('\t\tlet a = (e, t) => n.querySelectorAll(e).forEach((e) => e.onclick = () => t(e));',
     '\t\t{ let e = n.querySelector(".indexLeaf"), t = n.querySelector(".inkLeaf"), r = l + u, i = e?.querySelector("[aria-pressed=true]");'
     ' e && (e.scrollTop = mmS[0]), t && mmS[2] === r && (t.scrollTop = mmS[1]);'
     ' e && i && mmS[2] !== r && requestAnimationFrame(() => { let t = e.getBoundingClientRect(), n = i.getBoundingClientRect(); (n.top < t.top || n.bottom > t.bottom) && (e.scrollTop += n.top - t.top - 30); });'
     ' n.dataset.mmTale = r; }\n'
     '\t\tlet a = (e, t) => n.querySelectorAll(e).forEach((e) => e.onclick = () => t(e));')

# 2e) Expedição iniciada durante a travessia: o botão não consegue traçar a rota (o barco
#     ainda está cruzando) e, ao chegar, o barco seguia o roteiro normal. Agora, ao chegar no
#     mar da lenda, o barco segue sozinho para a região dela.
once('$.diary.focus = e, t !== null && _y.steer(t)',
     '$.diary.focus = e, globalThis.mmPendingSteer = t === null && _y.crossing && e !== "tusk" ? e : null, t !== null && _y.steer(t)')
once('($.north = ub.polar, By(), gy.arrive(), Kv(),',
     '($.north = ub.polar, globalThis.mmArriveSteer?.(), By(), gy.arrive(), Kv(),')
once('globalThis.mmExtras.follow = yy,',
     'globalThis.mmArriveSteer = () => {'
     ' let e = globalThis.mmPendingSteer;'
     ' if (globalThis.mmPendingSteer = null, !e || $.diary.focus !== e || !!Hl[e].polar !== !!ub.polar || _y.gold.animating) return;'
     ' try { let t = ku(e, $, _y); t !== null && _y.steer(t); } catch (e) {}'
     ' }, globalThis.mmExtras.follow = yy,')

# 2f) Balanceamento (Etapa 1: economia de moedas).
exec((here / 'balanceamento.py').read_text(encoding='utf-8'))
# Relógio do jogo (dia de 1 h) e lendas mais dinâmicas.
exec((here / 'lendas.py').read_text(encoding='utf-8'))
# Ritmo (Maré de principiante e próximos ajustes de ritmo).
exec((here / 'ritmo.py').read_text(encoding='utf-8'))

# 3) Imagens que o código carrega pelo nome viram dados embutidos.
pages = {n: uri(n + '.webp') for n in ('boreal', 'sea-a', 'sea-b', 'sea-c')}
biomes = {n: uri(n + '-biomes.webp') for n in ('open', 'ice')}
once('a.src = "./" + i + ".webp"', 'a.src = globalThis.mmPages[i]')
once('url(./" + (t >= 12 ? "ice" : "open") + "-biomes.webp)', 'url(" + globalThis.mmBiomes[t >= 12 ? "ice" : "open"] + ")')
once('icon: "/icon-180.png",', 'icon: "icon-180.png",')

assets = ('globalThis.mmPages = ' + repr(pages).replace("'", '"') + ';\n'
          'globalThis.mmBiomes = ' + repr(biomes).replace("'", '"') + ';\n')

# 4) Estilos com fontes e textura embutidas.
css = ''
for name in ('style.css', 'port.css', 'diary.css'):
    c = (here / name).read_text(encoding='utf-8')
    c = c.replace('url(./outlines.webp)', 'url(' + uri('outlines.webp') + ')')
    for f in ('fraunces', 'nunito', 'paytone'):
        c = c.replace('url(lib/' + f + '.woff2)', 'url(' + uri('lib/' + f + '.woff2') + ')')
    assert 'url(./' not in c and 'url(lib/' not in c, name
    css += c + '\n'
# Telas de 1111 a 1350 px (ex.: notebook 1280x720): os botões da esquerda com nome ficavam
# por baixo do botão "Mar Aberto" e o Aquário não abria. Usa os botões compactos, como já
# acontecia em telas menores.
css += ('@media(min-width:1111px) and (max-width:1350px){#dock .entry span{display:none}#dock .entry,#dock #collection{padding:0;width:53px;margin:0}'
        '#dock .entry i,#dock #achievements i{width:43px;left:4px}#quantity{position:absolute;top:-13px;right:-8px;background:#073245;border:1px solid #e9c38a;padding:1px 5px;font-size:.78rem;border-radius:8px}}\n')
# Diário no celular deitado (até 520 px de altura): lista e página lado a lado, cada uma com
# rolagem própria, e a gravura menor. Antes o botão "Iniciar e navegar" ficava fora da tela e,
# em telas de até 830 px de largura, a página da lenda inteira ficava abaixo da lista.
css += ('@media (orientation:landscape) and (max-height:520px){'
        '.ledger #content:has(>.spread){display:flex;flex-direction:column;overflow:hidden}'
        '.ledger #content>.spread{flex:1 1 auto;min-height:0;grid-template-columns:36% 64%}'
        '.ledger .spread>.indexLeaf{display:flex;overflow-y:auto;overscroll-behavior:contain;padding:8px 10px 8px 9px}'
        '.ledger .spread>.inkLeaf{overflow-y:auto;overscroll-behavior:contain;padding:9px 12px 10px 15px}'
        '.ledger .indexLeaf .folio{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 8px;white-space:nowrap}'
        '.ledger .indexLeaf button{flex:0 0 auto;min-height:44px;padding:4px 6px;gap:8px}'
        '.ledger .indexLeaf .etch{width:22%}.ledger .indexLeaf b{font-size:14px}'
        '.ledger .seascape{height:104px}.ledger .inkLeaf ol{margin:7px 0 5px}'
        '.ledger .nextTask{font-size:15px;margin:4px 0 7px}.ledger .logActions,.ledger .rewardLine{margin-top:5px}}\n')
# Loja do Porto no celular: o X ficava no meio do cabeçalho, entre o título e as moedas.
# Agora fica no canto superior direito; até 800 px, moedas, peixes e abas vão numa linha
# abaixo do título.
css += ('@media (max-width:1100px){.mmShop .heading{position:relative;padding-right:62px!important}'
        '.mmShop .heading .mmClose{position:absolute;top:8px;right:12px;margin:0}}'
        '@media (max-width:800px){.mmShop .heading{flex-wrap:wrap!important;row-gap:6px!important;padding-right:14px!important}'
        '.mmShop .heading h2{padding-right:50px}.mmShop .mmShopTop{order:3;flex:1 1 100%;flex-wrap:nowrap;justify-content:flex-start;gap:6px}'
        '.mmShop .mmShopTop .mmTabs{flex:1 1 auto;min-width:0;display:flex;flex-wrap:nowrap;gap:4px;margin:0 0 0 auto}'
        '.mmShop .mmShopTop .mmTabs button{flex:1 1 0;padding:5px 6px}}\n')
# Celulares de até 720 px deitados: o botão do mar ("Mar Aberto · hora · clima") tinha 264 px
# de área de toque e cobria o botão do Aquário. Fica mais estreito (o texto já cabia).
css += '@media (max-width:720px) and (orientation:landscape){#map{width:196px!important;padding:6px 4px 2px!important}}\n'
# Contador de moedas (alterna moedas / por hora) e botão próprio da Loja (balanceamento).
css += ('#tools #shop.mmRateMode #coinCount{color:#ffe08a;text-transform:none}#tools #shop.mmRateMode.mmBoost #coinCount{color:#9ff5c9}'
        '.mmCoinHint{position:fixed;z-index:60;transform:translateX(-50%);padding:4px 10px;border-radius:999px;background:#062536ee;'
        'border:1.5px solid #ffd77e;color:#ffe9be;font:900 13px/1 Nunito,sans-serif;white-space:nowrap;pointer-events:none;animation:mmHint 1.6s ease-out forwards}'
        '@keyframes mmHint{0%{opacity:0}12%{opacity:1}75%{opacity:1}100%{opacity:0}}'
        '#mmShopBtn{position:relative}'
        '@media (max-width:1180px) and (min-height:521px){#tools #mmShopBtn{width:58px;padding:0!important}#tools #mmShopBtn span{display:none}#tools #mmShopBtn i{left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%)}}\n')
# Botão de zerar a partida (Configurações).
css += '.mmReset .mmDanger{background:#a8321f!important;border-color:#ffb199!important;color:#fff!important}.mmReset .mmWarn{color:#ffb199}\n'
# Relógio do jogo: sem "BRT"; aviso das lendas.
css += ('#clock::after{content:none}'
        '#mmLegToast{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 92px);transform:translateX(-50%);z-index:70;display:flex;flex-direction:column;gap:3px;'
        'padding:9px 18px;border-radius:16px;background:#062536f2;border:2px solid #ffd77e;color:#ffe9be;font:800 15px/1.2 Nunito,sans-serif;text-align:center;'
        'max-width:min(92vw,440px);cursor:pointer;box-shadow:0 8px 24px #0006}'
        '#mmLegToast small{color:#ffd77e;font-size:11px;letter-spacing:.1em;text-transform:uppercase}#mmLegToast span{font-weight:700;font-size:13px;color:#cfe8f0}'
        '#mmLegToast[hidden]{display:none}@media (orientation:landscape) and (max-height:520px){#mmLegToast{top:calc(env(safe-area-inset-top,0px) + 58px);font-size:13px;padding:6px 14px}}\n')
assert '</style' not in css and '</script' not in js
import os
if os.environ.get('MM_DEBUG'):
    # Só para testes (nunca publicado): expõe o estado interno do jogo.
    js += '\nglobalThis.__mm = { get save() { return $; }, game: _y, get ub() { return ub; }, get Ty() { return Ty; }, canvas: xv, F, area: r, Jl, uu, Au, tu, Hl, nu, vy, Tb, bb, Kv, yy, lu, gu, pu, Yu, Qu, Gu, mmRate, mmCapFor, mmVal, mmFishH, mmDisc, mmColl, mmIce, Cl: typeof Cl !== "undefined" ? Cl : null, wl: typeof wl !== "undefined" ? wl : null };\n'
    out = pathlib.Path(os.environ['MM_DEBUG'])

# 5) Página: sem base do ChatGPT, sem widget e sem scripts externos.
h = (here / 'pagina.html').read_text(encoding='utf-8')
def hone(old, new):
    global h
    assert h.count(old) == 1, old
    h = h.replace(old, new)
hone('<base href="/mare-1797534795030/">\n', '')
hone('<link rel="manifest" href="/manifest.webmanifest">', '<link rel="manifest" href="manifest.webmanifest">')
hone('<link rel="apple-touch-icon" href="/icon-180.png">', '<link rel="apple-touch-icon" href="icon-180.png">')
hone('<link rel="icon" href="icon.svg" type="image/svg+xml">', '<link rel="icon" href="' + uri('icon.svg') + '" type="image/svg+xml">')
hone('<link rel="preload" href="lib/paytone.woff2" as="font" type="font/woff2" crossorigin>\n', '')
hone('<link rel="modulepreload" href="./main.js">\n', '')
hone('<link rel="stylesheet" href="./style.css">\n<link rel="stylesheet" href="./port.css">\n<link rel="stylesheet" href="./diary.css">\n',
     '<style>\n' + css + '</style>\n')
h = h.replace('src="marca.svg"', 'src="' + uri('marca.svg') + '"')
hone('<a href="/">Recarregar o jogo</a>', '<a href="./">Recarregar o jogo</a>')
hone('<time id="clock" title="Horário de Brasília">', '<time id="clock" title="Hora do mar: um dia inteiro a cada 1 hora">')
hone('<script>globalThis.mmTouch = matchMedia("(pointer: coarse)").matches;</script>',
     '<script>globalThis.mmTouch = matchMedia("(pointer: coarse)").matches; globalThis.mmServer = /(^|\\.)chatgpt\\.site$/.test(location.hostname);</script>')
h = re.sub(r'<script type="module">import\("https://[^<]*</script>', '', h)
h = re.sub(r'<script>\(function\(\)\{function c\(\).*?</script>', '', h, flags=re.S)
assert 'chatgpt.site' not in h and 'cdn-cgi' not in h
hone('<script type="module" src="./main.js"></script>', '<script>\n' + assets + '</script>\n<script type="module">\n' + js + '\n</script>')

ver = hashlib.sha256(h.encode()).hexdigest()[:12]
h = re.sub(r'data-release="[^"]*"', 'data-release="' + ver + '"', h, count=1)
out.write_text(h, encoding='utf-8')
if not os.environ.get('MM_DEBUG'):
    (here.parent / 'version.txt').write_text(ver + '\n')
print('ok', ver, len(h.encode()))
