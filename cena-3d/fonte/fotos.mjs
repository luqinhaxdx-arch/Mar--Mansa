// Fotos sempre iguais da cena, três por vez: node cena-3d/fonte/fotos.mjs [pasta de saída]
// Usa o Chrome instalado, com um perfil novo e vazio (não encosta no save de ninguém).
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const pasta = process.argv[2] || "cena-3d/fotos/ultra", pagina = pathToFileURL(resolve("cena-3d/ABRIR-CENA-3D.html")), porta = 9300 + Math.floor(Math.random() * 500);
const nomes = ["ilhas-do-norte", "enseada-das-velas", "porto-do-sol", "costa-leste", "arcos-de-coral", "ilhas-do-sul", "baia-dos-farois", "costa-da-bruma", "fossa-das-sombras", "passagem-das-rochas", "enseada-verde", "recifes-do-norte"];
const fotos = [...nomes.map((n, i) => [`regiao-${String(i + 1).padStart(2, "0")}-${n}`, `r=${i}&clima=limpo`]), ["hora-amanhecer", "h=6.3&r=6&clima=limpo"], ["hora-entardecer", "h=17.6&clima=limpo"], ["hora-noite", "h=21.5&clima=limpo"], ["hora-noite-porto", "h=21&r=2&clima=limpo"],
	["clima-tempestade", "clima=tempestade"], ["clima-mar-agitado", "clima=agitado&r=1"], ["clima-neblina", "clima=neblina"], ["viagem", "clima=limpo&r=9&indo=17.5&az=-75&el=4&dist=26"], ["angulo-tras", "clima=limpo&az=190&r=5"], ["angulo-cima", "clima=limpo&el=40&dist=34&az=-30&r=5"], ["barco-2", "clima=limpo&barco=1"], ["barco-3", "clima=limpo&barco=2"], ["nivel-leve", "clima=limpo&r=10&q=leve"], ["nivel-medio", "clima=limpo&r=10&q=medio"], ["nivel-alto", "clima=limpo&r=10&q=alto"], ["graficos", "ui&clima=limpo&r=4"]];
const chrome = spawn(process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=" + porta, "--user-data-dir=" + mkdtempSync(join(tmpdir(), "fotos")), "--no-first-run", "--hide-scrollbars", "--use-angle=d3d11", "--mute-audio", "about:blank"], { stdio: "ignore" });
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 80; i++) { await espera(150); try { await fetch(`http://127.0.0.1:${porta}/json`); break; } catch { } }
mkdirSync(pasta, { recursive: true }); const erros = new Set(), fila = [...fotos];
await Promise.all([1, 2, 3].map(async () => {
	const aba = await (await fetch(`http://127.0.0.1:${porta}/json/new?about:blank`, { method: "PUT" })).json(), ws = new WebSocket(aba.webSocketDebuggerUrl), voltas = new Map(); let id = 0;
	await new Promise((r) => ws.onopen = r);
	ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) voltas.get(m.id)?.(m.result); else if (m.method === "Runtime.exceptionThrown" || m.method === "Runtime.consoleAPICalled" && m.params.type === "error") erros.add(JSON.stringify(m.params).slice(0, 600)); };
	const pede = (method, params = {}) => new Promise((r) => { voltas.set(++id, r), ws.send(JSON.stringify({ id, method, params })); });
	await pede("Page.enable"), await pede("Runtime.enable"), await pede("Emulation.setFocusEmulationEnabled", { enabled: true }), await pede("Emulation.setDeviceMetricsOverride", { width: 1366, height: 768, deviceScaleFactor: 1, mobile: false });
	while (fila.length) {
		const [nome, q] = fila.shift(); await pede("Page.navigate", { url: `${pagina}?parado&t=14&${q.includes("ui") ? "" : "limpo&"}${q}` }), await espera(4800);
		if (q.includes("ui")) await pede("Runtime.evaluate", { expression: "document.getElementById('bGraficos').click()" }), await espera(200);
		writeFileSync(join(pasta, nome + ".jpg"), Buffer.from((await pede("Page.captureScreenshot", { format: "jpeg", quality: 86 })).data, "base64"));
	}
}));
console.log(fotos.length, "fotos em", pasta, erros.size ? "\nERROS:\n" + [...erros].join("\n") : "| sem erro no console");
chrome.kill(), process.exit(0);
