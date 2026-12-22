# Maré Mansa · Etapa 6 (21/12/2026): medidor de desempenho para testar no iPhone.
# Só liga quando o endereço tem ?medir (ex.: .../Mar--Mansa/?medir). Os jogadores não veem nada.
# Mostra uma caixinha com o tempo de abertura, os quadros por segundo (média e por minuto), as travadas
# e o tamanho da imagem do jogo. O botão "Copiar" copia tudo em texto para mandar ao Claude.
# Não grava nada no save (nenhuma chave de localStorage).

MEDIR = r'''<script>
(() => {
	if (!/[?&]medir\b/.test(location.search)) return;
	const R = { abriu: 0, desenhou: 0, quadros: 0, travadas: 0, piores: 0, porMin: [], inicio: 0 };
	let ult = 0, minQ = 0, minT = 0, ativo = true, box = null;
	const css = "#mmMedir{position:fixed;left:max(6px,env(safe-area-inset-left));top:max(6px,env(safe-area-inset-top));z-index:9999;" +
		"background:#021019e6;color:#eaf6ff;font:600 11px/1.35 ui-monospace,Menlo,monospace;padding:6px 8px;border-radius:8px;" +
		"border:1px solid #ffd77e;pointer-events:none;max-width:46vw;white-space:pre-wrap}" +
		"#mmMedir button{pointer-events:auto;font:700 11px Nunito,sans-serif;margin:4px 4px 0 0;padding:3px 8px;border-radius:6px;border:0;background:#ffd77e;color:#2b1a00}";
	const fmt = (n, d = 0) => Number.isFinite(n) ? n.toFixed(d).replace(".", ",") : "?";
	function cfg() {
		let s = {};
		try { s = JSON.parse(localStorage.getItem("mare-mansa-portatil-71") || "{}"); } catch {}
		const eco = document.querySelector("main")?.classList.contains("economy");
		return (s.quality || "auto") + (eco ? " (modo econômico ligado)" : "") + " · limite " + (s.limit || "?") + " qps";
	}
	function texto() {
		const c = document.getElementById("game"), seg = (performance.now() - R.inicio) / 1e3;
		const nav = performance.getEntriesByType?.("navigation")?.[0];
		const baixou = performance.getEntriesByType?.("resource")?.reduce((s, e) => s + (e.transferSize || 0), nav?.transferSize || 0) || 0;
		return [
			"MEDIDOR Maré Mansa " + (document.querySelector("[data-release]")?.dataset.release || ""),
			"Aparelho: " + screen.width + "x" + screen.height + " · pixel " + devicePixelRatio + " · " + (innerWidth > innerHeight ? "deitado" : "em pé"),
			"Abriu (HTML pronto): " + fmt(R.abriu / 1e3, 1) + " s",
			"1º desenho do mar: " + (R.desenhou ? fmt(R.desenhou / 1e3, 1) + " s" : "ainda não"),
			"Baixado: " + (baixou ? fmt(baixou / 1048576, 1) + " MB" : "(o iPhone não informa)"),
			"Tempo medindo: " + fmt(seg / 60, 1) + " min",
			"Quadros por segundo (média): " + fmt(R.quadros / Math.max(seg, 1), 0),
			"Por minuto: " + (R.porMin.length ? R.porMin.map((x) => fmt(x, 0)).join(" · ") : "esperando 1 min"),
			"Travadas (quadro > 0,1 s): " + R.travadas + " · grandes (> 0,5 s): " + R.piores,
			"Imagem do jogo: " + (c ? c.width + "x" + c.height : "?") + " · mapa " + (globalThis.mmWorldNow ?? "?"),
			"Qualidade: " + cfg()
		].join("\n");
	}
	function quadro(t) {
		if (!ativo) return;
		if (!R.desenhou && globalThis.mmDrawn) R.desenhou = performance.now();
		if (R.inicio && !document.hidden) {
			const dt = ult ? t - ult : 0;
			if (dt > 0 && dt < 3e3) {
				R.quadros++, minQ++;
				dt > 100 && R.travadas++;
				dt > 500 && R.piores++;
			}
			if (t - minT >= 6e4) R.porMin.push(minQ / ((t - minT) / 1e3)), minQ = 0, minT = t;
		}
		ult = document.hidden ? 0 : t;
		requestAnimationFrame(quadro);
	}
	function montar() {
		R.abriu = performance.now();
		const st = document.createElement("style");
		st.textContent = css, document.head.append(st);
		box = document.createElement("div"), box.id = "mmMedir", document.body.append(box);
		const pre = document.createElement("div"), b1 = document.createElement("button"), b2 = document.createElement("button");
		b1.textContent = "Copiar", b2.textContent = "Esconder";
		b1.onclick = (e) => {
			e.stopPropagation();
			const s = texto();
			(navigator.clipboard?.writeText(s) || Promise.reject()).then(() => b1.textContent = "Copiado!", () => prompt("Copie o texto:", s));
		};
		b2.onclick = (e) => { e.stopPropagation(); pre.hidden = !pre.hidden; b2.textContent = pre.hidden ? "Mostrar" : "Esconder"; };
		box.append(pre, b1, b2);
		setTimeout(() => { R.inicio = minT = performance.now(); }, 3e3);
		setInterval(() => { pre.hidden || (pre.textContent = texto()); }, 1e3);
		requestAnimationFrame(quadro);
	}
	document.readyState === "loading" ? addEventListener("DOMContentLoaded", montar) : montar();
	addEventListener("visibilitychange", () => { ult = 0; });
})();
</script>'''
assert h.count('</body>') == 1
h = h.replace('</body>', MEDIR + '\n</body>')
