# Maré Mansa · Lote 1: bugs simples (21/12/2026). Executado pelo build12.py depois de todos os outros patches.
# Nada aqui muda economia nem o formato do save.

def _all(old, new, n):
    global h
    assert h.count(old) == n, (old[:80], h.count(old))
    h = h.replace(old, new)

# ---------- 1) Ranking sem servidor: sem "ChatGPT", e só "Meus recordes" ----------
_all('"O ranking da turma fica no link do jogo no ChatGPT. Aqui ficam seus recordes pessoais."',
     '"O ranking online não está disponível nesta versão. Aqui ficam seus recordes pessoais."', 2)
once('throw Error("Use o link do jogo no ChatGPT para ver o ranking da turma. Aqui ficam seus recordes pessoais.");',
     'throw Error("O ranking online não está disponível nesta versão. Aqui ficam seus recordes pessoais.");')
once('"O ranking da turma fica no link do jogo no ChatGPT."}</p>`;', '"Ranking online: não disponível nesta versão."}</p>`;')
assert 'ChatGPT' not in h
once('function C() {\n\t\tlet t = Object.entries(e.known)', 'function C(op) {\n\t\tlet t = Object.entries(e.known)')
once('return `<details><summary style="cursor:pointer">Recordes pessoais ·',
     'return `<details${op ? " open" : ""}><summary style="cursor:pointer">${op ? "Meus recordes" : "Recordes pessoais"} ·')
once('\t\t_.innerHTML = `<div id="fleet">${C()}\n',
     '\t\tif (!globalThis.mmServer) {\n'
     '\t\t\t_.innerHTML = `<div id="fleet">${C(!0)}<p class="sub">Seus recordes ficam salvos neste aparelho.</p></div>`;\n'
     '\t\t\treturn;\n\t\t}\n'
     '\t\t_.innerHTML = `<div id="fleet">${C()}\n')
once('ym("podium") + "Ranking", l = !1, w()', 'ym("podium") + (globalThis.mmServer ? "Ranking" : "Meus recordes"), l = !1, w()')

# ---------- 2) "Aurora boreal" na Amazônia: o frio do Ártico ficava guardado ----------
# Na Amazônia o céu do Mar Aberto não é desenhado, então o mmSky (que atualiza mmCold) não roda.
once('(I.jungle >= 1 || af(_, I))', '(I.jungle >= 1 ? globalThis.mmCold = 0 : af(_, I))')

# ---------- 3) Pausa do jacaré com ícone de jacaré ----------
once('function pirate(start, clock', r'''function mmPauseIcon(p) {
	const j = globalThis.mmWorldNow === 2, s = p.querySelector("svg");
	if (!s || p.mmJ === j) return;
	p.mmShark ??= s.outerHTML, p.mmJ = j;
	s.outerHTML = j ? '<svg aria-hidden="true" viewBox="0 0 36 36"><path d="M1 21.5Q6 18.5 12.5 18.2Q14.5 15.4 17.5 16.8Q25 14.6 30.5 17.6Q33.5 19 35 16Q35.6 22 30 24.2Q22 27.4 14 25.4L12.6 24.2Q7 25.2 1 23.4Z" fill="#6f9150" stroke="#e9f3ff"/><path d="M19.5 16.2l1.4-2.2 1.4 2.2M23.5 15.8l1.4-2.2 1.4 2.2M27.5 16.6l1.3-2 1.3 2" fill="none" stroke="#e9f3ff"/><path d="M16 25.5l-1.2 3.6M25.5 25l1.2 3.4" stroke="#e9f3ff" stroke-width="2" stroke-linecap="round"/><circle cx="15.6" cy="17.6" r="1.5" fill="#0b2233"/><path d="M2 22.4H11.5" stroke="#0b2233"/><path d="M3.5 22.4l.8 1 .8-1 .8 1 .8-1 .8 1 .8-1" fill="none" stroke="#fff" stroke-width=".7"/></svg>' : p.mmShark;
	p.title = j ? "Pesca interrompida pelo jacaré" : "Pesca interrompida pelo predador";
}
function pirate(start, clock''')
once('pause.hidden = !left;', 'pause.hidden = !left; mmPauseIcon(pause);')

# ---------- 4) "Gold Fish" vira "Peixe Dourado" em todo texto ----------
h = h.replace('Gold Fish', 'Peixe Dourado')

# ---------- 5) Presente diário com fundo escuro, por cima dos avisos ----------
once('#mmDaily{position:fixed;z-index:70;', '#mmDaily{position:fixed;z-index:80;')
once('border:2px solid #ffd77e;box-shadow:0 8px 30px #000a;color:#f6ecd5;', 'border:2px solid #ffd77e;box-shadow:0 0 0 100vmax #021019b8,0 8px 30px #000a;color:#f6ecd5;')

# ---------- 6) Textos de moedas não ficam um por cima do outro nem por cima do balão do barco ----------
once('function pirate(start, clock', r'''function mmFloatFix(a) {
	try {
		// posição final do texto (a animação começa mais baixa e menor): left/top do estilo, centrado e acima do ponto
		const P = (a.offsetParent || document.body).getBoundingClientRect(), w = a.offsetWidth, hh = a.offsetHeight, x = P.left + parseFloat(a.style.left), y = P.top + parseFloat(a.style.top);
		const r = { left: x - w / 2, right: x + w / 2, top: y - hh, bottom: y }, R = (e) => e.getBoundingClientRect();
		const pill = [...document.querySelectorAll("#mmCoinHit:not([hidden]) .mmPill")].map(R).filter((e) => e.width);
		const old = [...document.querySelectorAll(".mmFloat")].filter((e) => e !== a);
		const lift = (o) => {
			let dy = 0;
			for (let k = 0; k < 8; k++) {
				const t = r.top - dy, b = r.bottom - dy, q = o.find((e) => !(r.right < e.left || r.left > e.right || b < e.top - 4 || t > e.bottom + 4));
				if (!q) break;
				dy += b - q.top + 6;
			}
			return dy;
		};
		let dy = lift([...pill, ...old.map(R)]);
		// sem espaço acima (perto do topo da tela): o texto mais antigo sai e o novo fica só acima do balão
		if (r.top - dy < 90) old.forEach((e) => e.remove()), dy = lift(pill);
		dy && (a.style.top = parseFloat(a.style.top) - dy + "px");
	} catch {}
}
function pirate(start, clock''')
once('t.append(a), setTimeout(() => a.remove(), 2e3);\n\t\t}, ht = (t, n) => {', 't.append(a), mmFloatFix(a), setTimeout(() => a.remove(), 2e3);\n\t\t}, ht = (t, n) => {')

# ---------- 7) Celular começa com 60 quadros por segundo (quem tem save guarda a escolha) ----------
once('var $ = globalThis.mmTouch ? {\n\t...rv(),\n\tlimit: 120\n} : rv(),', 'var $ = globalThis.mmTouch ? {\n\t...rv(),\n\tlimit: 60\n} : rv(),')

# ---------- 8) Exportar e importar o save inteiro (todas as chaves mare-mansa-*) ----------
once('${globalThis.mmSettings?.() || ""}<div class="mmPrefs mmReset">', '${globalThis.mmSettings?.() || ""}${mmSaveBox()}<div class="mmPrefs mmReset">')
once('.passage button{margin-left:auto;white-space:nowrap;min-height:40px}',
     '.passage button{margin-left:auto;white-space:nowrap;min-height:40px}\n'
     '.mmSaveIO textarea{width:100%;box-sizing:border-box;margin-top:6px;font:600 12px/1.3 monospace;border-radius:8px;padding:6px}\n'
     '.mmSaveIO input[type=file]{display:none}')
once('function pirate(start, clock', r'''const mmSaveSkip = /-antes-|-pre8$|-restored$/;
function mmSaveBox() {
	return `<div class="mmPrefs mmSaveIO"><b>Exportar e importar save</b><p class="sub">Leva a partida inteira deste aparelho (peixes, moedas, pets, lendas, configurações) para outro navegador. Guarde em local privado.</p>
 <div class="seg mmRow"><button type="button" data-io="code">Exportar código</button><button type="button" data-io="file">Baixar arquivo</button><button type="button" data-io="open">Importar save</button></div>
 <div class="mmIoBox" hidden><textarea id="mmIoText" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Cole aqui o código do save"></textarea>
 <div class="seg mmRow mmIoIn" hidden><button type="button" data-io="pick">Escolher arquivo</button><button type="button" data-io="apply">Importar e recarregar</button></div><input type="file" id="mmIoFile" accept=".txt,.json,text/plain,application/json"></div>
 <p class="sub" id="mmIoMsg" role="status"></p></div>`;
}
function mmSaveExport() {
	globalThis.mmSave?.(), globalThis.mmCoins?.save?.();
	const k = {};
	for (let i = 0; i < localStorage.length; i++) {
		const n = localStorage.key(i);
		n && n.startsWith("mare-mansa-") && !mmSaveSkip.test(n) && (k[n] = localStorage.getItem(n));
	}
	return "MARE-MANSA-SAVE-1:" + btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, at: Date.now(), keys: k }))));
}
function mmSaveRead(s) {
	s = String(s || "").trim();
	if (!s.startsWith("MARE-MANSA-SAVE-1:")) throw Error("Esse não é um código de save do Maré Mansa.");
	const d = JSON.parse(decodeURIComponent(escape(atob(s.slice(18).replace(/\s+/g, "")))));
	if (!d || d.v !== 1 || !d.keys || typeof d.keys !== "object") throw Error("Código incompleto.");
	const k = Object.entries(d.keys).filter(([n, v]) => n.startsWith("mare-mansa-") && typeof v === "string");
	if (!k.some(([n]) => n === Rv)) throw Error("O código não tem a partida principal.");
	JSON.parse(d.keys[Rv]);
	return { keys: k, at: d.at, total: JSON.parse(d.keys[Rv]).total || 0 };
}
document.addEventListener("click", async (ev) => {
	const b = ev.target.closest?.("[data-io]");
	if (!b) return;
	const box = b.closest(".mmSaveIO"), msg = (t) => box.querySelector("#mmIoMsg").textContent = t, area = box.querySelector(".mmIoBox"), txt = box.querySelector("#mmIoText"), io = b.dataset.io;
	if (io === "code") {
		const c = mmSaveExport();
		area.hidden = !1, box.querySelector(".mmIoIn").hidden = !0, txt.readOnly = !0, txt.value = c, txt.select();
		try { await navigator.clipboard.writeText(c), msg("Código copiado. Guarde em local privado."); } catch { msg("Selecione e copie o código acima."); }
	}
	if (io === "file") {
		const a = document.createElement("a"), d = new Date();
		a.href = URL.createObjectURL(new Blob([mmSaveExport()], { type: "text/plain" })), a.download = "mare-mansa-save-" + d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") + ".txt", document.body.append(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(a.href), 4e3), msg("Arquivo do save baixado.");
	}
	if (io === "open") area.hidden = !1, box.querySelector(".mmIoIn").hidden = !1, txt.readOnly = !1, txt.value = "", msg("Cole o código ou escolha o arquivo do save."), txt.focus();
	if (io === "pick") box.querySelector("#mmIoFile").click();
	if (io === "apply") {
		let d;
		try { d = mmSaveRead(txt.value); } catch (e) { return msg(e.message.startsWith("Esse") || e.message.startsWith("O código") || e.message.startsWith("Código") ? e.message : "Código inválido."); }
		if (b.dataset.sure !== "1") return b.dataset.sure = "1", b.textContent = "Toque de novo para confirmar", msg("Isso troca a partida deste aparelho pela do save (" + d.total + " capturas). A partida atual será substituída.");
		globalThis.mmNoSave = !0;
		const old = d.keys.map(([n]) => [n, localStorage.getItem(n)]);
		try {
			for (const [n, v] of d.keys) localStorage.setItem(n, v);
			try { localStorage.setItem(Rv + "-restored", String(Date.now())); } catch {}
			location.reload();
		} catch {
			for (const [n, v] of old) try { v == null || localStorage.setItem(n, v); } catch {}
			globalThis.mmNoSave = !1, msg("Sem espaço no navegador para importar com segurança.");
		}
	}
});
document.addEventListener("change", (ev) => {
	if (ev.target.id !== "mmIoFile" || !ev.target.files?.[0]) return;
	ev.target.files[0].text().then((t) => {
		const x = document.getElementById("mmIoText");
		x && (x.value = t.trim(), document.getElementById("mmIoMsg").textContent = "Arquivo carregado. Toque em Importar e recarregar.");
	});
});
document.addEventListener("input", (ev) => {
	if (ev.target.id !== "mmIoText") return;
	const b = document.querySelector('[data-io="apply"]');
	b && (delete b.dataset.sure, b.textContent = "Importar e recarregar");
});
function pirate(start, clock''')

# dica da Benedita no ranking: sem servidor não há placar da turma
once('ranking: "Compare os placares semanal e geral da turma e confira seus recordes pessoais.",',
     'ranking: globalThis.mmServer ? "Compare os placares semanal e geral da turma e confira seus recordes pessoais." : "Aqui ficam suas cinco maiores capturas e o seu tempo de pesca neste aparelho.",')
