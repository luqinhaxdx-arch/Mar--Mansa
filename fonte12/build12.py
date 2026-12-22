# Monta o Maré Mansa 11.5.2 para o GitHub Pages: ../index.html e ../version.txt
#
# A base (`base-11.5.2.html`) é o arquivo "Jogar.html" do pacote exportado do ChatGPT
# (Mare-Mansa-11.5.2-Completo.zip, revisão 9ff0bc8). Ele já traz tudo da nossa versão
# (balanceamento Etapas 1 a 4, relógio do mar, lendas, celular) e as novidades da 11.5.2.
# Aqui só entram os ajustes do GitHub. Uso: python3 fonte12/build12.py
import hashlib, os, pathlib, re

here = pathlib.Path(__file__).parent
out = here.parent / 'index.html'
h = (here / 'base-11.5.2.html').read_text(encoding='utf-8')

def once(old, new):
    global h
    n = h.count(old)
    assert n == 1, (old[:80], n)
    h = h.replace(old, new)

# 1) Save: mesmas chaves da versão do GitHub, para quem já joga pelo link continuar de onde parou.
#    (No ChatGPT as chaves são outras; o botão "Zerar partida" apaga as duas famílias.)
once('Rv = "mare-mansa-v6-r2", zv = "mare-v4-device"',
     'Rv = "mare-mansa-portatil-71", zv = "mare-mansa-portatil-71-semente"')

# 2) Atalho na tela inicial do iPhone/Android (o pacote do ChatGPT não traz o manifest).
once('<meta name="theme-color" content="#177b87">',
     '<meta name="theme-color" content="#177b87">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">')

# 3) Patches nossos feitos depois da 11.5.2 (balanceamento, correções): ficam em patches.py.
p = here / 'patches.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3b) Amazônia (3º mapa): fica em amazonia.py.
p = here / 'amazonia.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3c) Fantasias completas: ficam em fantasias.py (+ fantasias/fantasias.js).
p = here / 'fantasias.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3d) Animações do pescador (suavidade e pontos de ligação): animacoes.py.
p = here / 'animacoes.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3e) Chalana (barco 3): chalana.py (+ chalana/chalana.js).
p = here / 'chalana.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3f) Trilha sonora híbrida e efeitos dos bichos/moedas: audio.py (+ audio.js).
p = here / 'audio.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3g) Lote 1 de correções (ranking, aurora, jacaré, Peixe Dourado, presente, moedas, FPS, exportar save): lote1.py.
p = here / 'lote1.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))

if os.environ.get('MM_DEBUG'):
    # Só para testes (nunca publicado): expõe o estado interno do jogo.
    dbg = ('\nglobalThis.__mm = { get save() { return $; }, game: _y, get ub() { return ub; }, get Ty() { return Ty; }, canvas: xv, F, area: r, Jl, uu, Au, tu, Hl, nu, vy, Tb, bb, Kv, yy, lu, gu, pu, Yu, Qu, Gu, '
           'cg: typeof cg !== "undefined" ? cg : null, dg: typeof dg !== "undefined" ? dg : null, V_: typeof V_ !== "undefined" ? V_ : null, Sl: typeof Sl !== "undefined" ? Sl : null, mmRate, mmCapFor, mmVal, mmFishH, mmDisc, mmColl, mmIce, mmLeg, cu, uf, Cl: typeof Cl !== "undefined" ? Cl : null, wl: typeof wl !== "undefined" ? wl : null, mmRodPick: typeof mmRodPick !== "undefined" ? mmRodPick : null, mmChTrip: typeof mmChTrip !== "undefined" ? mmChTrip : null, mmChSpy: typeof mmChSpy !== "undefined" ? mmChSpy : null, mmChCabin: typeof mmChCabin !== "undefined" ? mmChCabin : null };\n')
    assert h.count('\t\tcoffeeAge: k,') == 1
    h = h.replace('\t\tcoffeeAge: k,', '\t\tcoffeeAge: globalThis.__cofAt != null ? Math.max(-1, t - globalThis.__cofAt) : k,')
    _u = '\t\tupdate(n, i, u, d, p, j, M = 0, N = 0, P = 0, F = null, ee = null, te = 0, ne = 0, re = null) {\n'
    assert h.count(_u) == 1
    h = h.replace(_u, _u + '\t\t\tglobalThis.__updArgs = [...arguments], globalThis.__fx = this;\n')
    i = h.rindex('</script>')
    h = h[:i] + dbg + h[i:]
    out = pathlib.Path(os.environ['MM_DEBUG'])

# 3g2) Som num motor só, pets e dourados, salvar a sequência do presente: lote2.py.
p = here / 'lote2.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3g3) Medidor de desempenho (só com ?medir no endereço): medir.py.
p = here / 'medir.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))
# 3h) Jogo mais leve: imagens grandes viram arquivos em img/ e o Service Worker (sw.js) é gerado: leve.py.
p = here / 'leve.py'
if p.exists():
    exec(p.read_text(encoding='utf-8'))

# 4) Aviso de "nova versão": data-release = hash da página, igual ao version.txt.
assert h.count('data-release="v4"') == 1
ver = hashlib.sha256(h.encode()).hexdigest()[:12]
h = h.replace('data-release="v4"', 'data-release="' + ver + '"')
out.write_text(h, encoding='utf-8', newline='\n')
if not os.environ.get('MM_DEBUG'):
    (here.parent / 'version.txt').write_text(ver + '\n', newline='\n')
print('ok', ver, len(h.encode()))
