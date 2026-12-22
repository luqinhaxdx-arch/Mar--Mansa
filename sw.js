// Maré Mansa · Service Worker (gerado pelo fonte12/build12.py, não edite à mão)
const IMGS = ["img/3f5df0a95789.webp", "img/6cf8c9e19ba7.webp", "img/6e869acd7b4a.webp", "img/7280bc7f8b39.webp", "img/7ab41f5092aa.webp", "img/ca740933b66a.webp", "img/d8407648254c.webp", "img/e0c8651024fb.webp", "img/e950b770958f.webp", "img/ed15bac277c3.webp"], AUDIO = "mm-audio-1", IMG = "mm-img", PAGE = "mm-page";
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
