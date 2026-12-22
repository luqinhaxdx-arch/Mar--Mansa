# Maré Mansa · jogo mais leve (Lote 2, 21/12/2026). Executado pelo build12.py no fim, depois dos patches.
# 1) Imagens grandes embutidas (páginas do Diário, fundos dos lugares, silhuetas da coleção) viram arquivos
#    em img/ com o hash no nome. O jogo já carrega essas imagens só quando precisa (new Image() / url()).
# 2) Service Worker (sw.js): guarda o jogo no aparelho. index.html vem da rede primeiro (atualização chega
#    na hora); version.txt nunca é guardado; imagens e sons vêm do aparelho depois da 1ª vez.
# Nada aqui toca no save (localStorage).
import base64 as _b64, re as _re

_img = out.parent / 'img'
_img.mkdir(exist_ok=True)
_keep = []

def _ext(m):
    mime, data = m.group(1), m.group(2)
    if len(data) < 100_000:
        return m.group(0)
    raw = _b64.b64decode(data)
    name = 'img/' + hashlib.sha256(raw).hexdigest()[:12] + '.' + mime.split('/')[1]
    (out.parent / name).write_bytes(raw)
    _keep.append(name)
    return name

h = _re.sub(r'data:(image/(?:webp|png|jpeg));base64,([A-Za-z0-9+/=]+)', _ext, h)
assert len(_keep) >= 10, _keep
for _f in _img.iterdir():
    if 'img/' + _f.name not in _keep:
        _f.unlink()

# Service Worker: registra depois que a página carregou (não atrasa a abertura).
once('<script>globalThis.mmTouch = matchMedia("(pointer: coarse)").matches; globalThis.mmServer = false;</script>',
     '<script>globalThis.mmTouch = matchMedia("(pointer: coarse)").matches; globalThis.mmServer = false;'
     'if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));</script>')

import json as _json
_sw = r'''// Maré Mansa · Service Worker (gerado pelo fonte12/build12.py, não edite à mão)
const IMGS = __IMGS__, AUDIO = "mm-audio-1", IMG = "mm-img", PAGE = "mm-page";
self.addEventListener("install", (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
	for (const k of await caches.keys()) if (![AUDIO, IMG, PAGE].includes(k)) await caches.delete(k);
	const c = await caches.open(IMG), keep = new Set(IMGS.map((n) => new URL(n, self.registration.scope).href));
	for (const r of await c.keys()) keep.has(r.url) || await c.delete(r);
	await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
	const r = e.request, u = new URL(r.url);
	if (r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("/version.txt") || u.pathname.includes("/api/") || r.headers.has("range")) return;
	// página: rede primeiro (pega a versão nova), aparelho se estiver sem internet
	if (r.mode === "navigate") return e.respondWith(fetch(r).then((res) => {
		const c = res.clone();
		res.ok && caches.open(PAGE).then((k) => k.put("./", c));
		return res;
	}).catch(() => caches.open(PAGE).then((k) => k.match("./")).then((x) => x || Response.error())));
	// imagens: o nome muda quando a imagem muda, então vêm do aparelho depois da 1ª vez
	// sons e ícones: vêm do aparelho e são atualizados por trás (se o arquivo mudar, vale na próxima vez)
	const img = u.pathname.includes("/img/");
	if (img || /\/audio\/|icon-\d+\.png$|manifest\.webmanifest$/.test(u.pathname)) e.respondWith((async () => {
		const k = await caches.open(img ? IMG : AUDIO), hit = await k.match(r);
		if (hit && img) return hit;
		const net = fetch(r).then((res) => (res.ok && res.status === 200 && k.put(r, res.clone()), res));
		if (hit) return e.waitUntil(net.catch(() => {})), hit;
		return net;
	})());
});
'''.replace('__IMGS__', _json.dumps(sorted(_keep)))
(out.parent / 'sw.js').write_text(_sw, encoding='utf-8', newline='\n')
