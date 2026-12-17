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
tt('"O jogo ajusta a resolução e ativa o modo Notebook se necessário."', '"O jogo mede o desempenho do aparelho e ajusta a resolução sozinho."')
tt('"Resolução e efeitos completos. Para computadores com boa placa de vídeo."', '"Resolução e efeitos completos. Ideal para celulares recentes."')
once('Maré Mansa 11.3.7 · A coleção fica salva neste navegador. O ranking sincroniza o tempo de jogo e as capturas. Só quem escolhe um apelido aparece no placar.',
     'Maré Mansa 11.3.7 · A coleção fica salva neste navegador. ${' + SERVER + ' ? "O ranking sincroniza o tempo de jogo e as capturas. Só quem escolhe um apelido aparece no placar." : "O ranking da turma fica no link do jogo no ChatGPT."}')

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
assert '</style' not in css and '</script' not in js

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
hone('<script>globalThis.mmTouch = matchMedia("(pointer: coarse)").matches;</script>',
     '<script>globalThis.mmTouch = matchMedia("(pointer: coarse)").matches; globalThis.mmServer = /(^|\\.)chatgpt\\.site$/.test(location.hostname);</script>')
h = re.sub(r'<script type="module">import\("https://[^<]*</script>', '', h)
h = re.sub(r'<script>\(function\(\)\{function c\(\).*?</script>', '', h, flags=re.S)
assert 'chatgpt.site' not in h and 'cdn-cgi' not in h
hone('<script type="module" src="./main.js"></script>', '<script>\n' + assets + '</script>\n<script type="module">\n' + js + '\n</script>')

ver = hashlib.sha256(h.encode()).hexdigest()[:12]
h = re.sub(r'data-release="[^"]*"', 'data-release="' + ver + '"', h, count=1)
out.write_text(h, encoding='utf-8')
(here.parent / 'version.txt').write_text(ver + '\n')
print('ok', ver, len(h.encode()))
