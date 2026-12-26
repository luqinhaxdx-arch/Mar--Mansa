// ======================================================== controle: teclado, mouse e controle de videogame entram pela mesma porta
// Botões definidos pelo dono: analógico esquerdo anda ou vira o barco, direito gira a câmera, X lança e fisga, RT acelera, LT freia, B automática, Y mochila, Select mapa, Start pausa.
// Completados por necessidade: A = ação da tela (ou pulo), RT ou L3 correm a pé, LB pega e guarda a vara.
const BOTOES = { padrao: { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, SEL: 8, STA: 9, L3: 10, R3: 11, CIMA: 12, BAIXO: 13, ESQ: 14, DIR: 15 }, generico: { Y: 0, B: 1, A: 2, X: 3, LB: 4, RB: 5, LT: 6, RT: 7, SEL: 8, STA: 9, L3: 10, R3: 11, CIMA: 12, BAIXO: 13, ESQ: 14, DIR: 15 } };
const olhar = { x: 0, y: 0 }, mando = { usou: "teclado", antes: {}, x: 0, y: 0, ex: 0, ey: 0, gas: 0, freio: 0, corre: false, menu: 0, solta: false }; let pausado = false, redesenha = 0;
const tecla = (teclado, controle) => mando.usou === "controle" ? controle : teclado;
function usaAparelho(q) { if (mando.usou === q) return; mando.usou = q, document.body.classList.toggle("no-controle", q === "controle"), rotulos(); }
for (const e of ["keydown", "pointerdown"]) addEventListener(e, () => usaAparelho("teclado"), true);
const morto = (a = 0, b = 0) => { const m = Math.hypot(a, b), q = m < .18 ? 0 : min(1, (m - .18) / .77) / m; return [a * q, b * q]; };
function leControle() { // junta tudo num lugar só e devolve quais botões acabaram de ser apertados
	const m = mando, agora = {}, novos = {}; m.x = m.y = m.ex = m.ey = m.gas = m.freio = 0, m.corre = false;
	for (const c of navigator.getGamepads?.() || []) {
		if (!c?.connected || c.mapping !== "standard" && c.buttons.length < 8) continue; const p = c.mapping === "standard", N_ = p ? BOTOES.padrao : BOTOES.generico, v = (n_) => { const b = c.buttons[N_[n_]]; return b ? max(b.value || 0, b.pressed ? .01 : 0) || 0 : 0; }, cheio = (n_) => { const b = c.buttons[N_[n_]]; return !b ? 0 : b.value > 0 ? b.value : b.pressed ? 1 : 0; };
		const [a, b] = morto(c.axes[0], c.axes[1]), [e, f] = !p && c.axes.length >= 6 ? morto(c.axes[2], c.axes[5]) : morto(c.axes[2], c.axes[3]); m.x += a, m.y -= b, m.ex += e, m.ey += f; const g = cheio("RT"), h = cheio("LT"); m.gas = max(m.gas, g > .06 ? g : 0), m.freio = max(m.freio, h > .06 ? h : 0);
		for (const n_ in N_) if (n_ !== "RT" && n_ !== "LT" && (c.buttons[N_[n_]]?.pressed || v(n_) > .5)) agora[n_] = true; if (!p && c.axes.length >= 10 && abs(c.axes[9]) <= 1.01) { const d = Math.round((c.axes[9] + 1) * 3.5); if ([7, 0, 1].includes(d)) agora.CIMA = true; if ([1, 2, 3].includes(d)) agora.DIR = true; if ([3, 4, 5].includes(d)) agora.BAIXO = true; if ([5, 6, 7].includes(d)) agora.ESQ = true; }
	}
	if (agora.L3 || m.gas > .3) m.corre = true; for (const n_ in agora) if (!m.antes[n_]) novos[n_] = true; m.antes = agora; if (Object.keys(agora).length || m.x || m.y || m.ex || m.ey || m.gas || m.freio) usaAparelho("controle"); return novos;
}
const painelAberto = () => PAINEIS.map(([p]) => p).find((p) => !$(p).hidden);
// o que cada botão faz. Devolve os comandos contínuos deste quadro
function comandos(dt) {
	if (comandos.mudo || lar.troca) return { x: 0, y: 0, ox: 0, oy: 0, gas: 0, freio: 0 }; // pausado, só redesenhando
	const n_ = leControle(), aberto = painelAberto(), m = mando, c = { x: 0, y: 0, corre: false, ox: olhar.x, oy: olhar.y, pula: false, gas: 0, freio: 0 }; olhar.x = olhar.y = 0;
	if (n_.STA) return poePausa(), c; if (aberto) { navegaMenu(n_, dt); if (n_.SEL) abre(aberto === "mapa" ? undefined : "mapa"); if (n_.Y && !pausado) abre(aberto === "mochila" ? undefined : "mochila"); if (n_.B) voltaMenu(); if (!painelAberto()) m.solta = true; }
	else if (!m.solta) { if (n_.SEL) abre("mapa"), focaMenu(); if (n_.Y) abre("mochila"), focaMenu(); if (n_.B) trocaAuto(); if (n_.X) usaLinha(); if (n_.LB) pegaOuGuarda(); if (n_.A) !aPe.ligado || temConvite() ? acao() : c.pula = true; }
	if (m.solta && !m.antes.A && !m.antes.B && !m.antes.X) m.solta = false; if (aberto && (m.usou === "controle" || aberto === "trofeu" || aberto === "mapa")) return c; // com um painel aberto, o controle mexe só nele
	const t = (...l) => l.some((x) => teclas.has(x)) ? 1 : 0, pulo = !!t(" "); c.x = t("d") - t("a") + m.x, c.y = t("w") - t("s") + m.y, c.corre = !!t("shift") || m.corre, c.gas = max(t("w"), m.gas), c.freio = max(t("s"), m.freio); if (aPe.ligado) c.x += t("arrowright") - t("arrowleft"), c.y += t("arrowup") - t("arrowdown");
	if (pulo && !comandos.pulo) aPe.ligado ? c.pula = true : bordo.rota ? apressa() : usaLinha(); comandos.pulo = pulo; c.ox += m.ex * abs(m.ex) ** .5 * 2.7 * dt, c.oy += m.ey * abs(m.ey) ** .5 * 1.7 * dt;
	const q = Math.hypot(c.x, c.y); if (aPe.ligado && q > 1) c.x /= q, c.y /= q; c.x = limita(c.x, 1); return c;
}
const temConvite = () => !$("bAcao").hidden || !!aPe.senta || varaOcupa() && vara.estado === "espera";

// ---------- menus com o controle: direcional ou analógico escolhe, A confirma, B volta
const botoesDe = (p) => [...$(p).querySelectorAll("button,[data-foca]")].filter((b) => !b.disabled && b.offsetParent && !b.parentElement.closest("[data-foca]")); let focoEm = null;
function foca(b) { focoEm?.classList.remove("foco"), focoEm = b || null, b?.classList.add("foco"), b?.scrollIntoView({ block: "nearest" }); const p = b?.closest(".painel"); if (p && b === botoesDe(p.id)[0]) p.scrollTop = 0; }
function focaMenu() { const p = painelAberto(); if (!p || p === "mapa" || mando.usou !== "controle") return foca(); const l = botoesDe(p); foca(l.find((b) => b.hasAttribute("aria-current")) || l[0]); }
function navegaMenu(n_, dt) {
	const m = mando, p = painelAberto(); if (focoEm && (!focoEm.offsetParent || !$(p).contains(focoEm))) focaMenu(); if (n_.A && focoEm && p !== "trofeu" && p !== "mapa") { const b = focoEm; b.click(), redesenha = 3; if (focoEm && !focoEm.offsetParent) focaMenu(); return; }
	let dx = (m.antes.DIR ? 1 : 0) - (m.antes.ESQ ? 1 : 0), dy = (m.antes.BAIXO ? 1 : 0) - (m.antes.CIMA ? 1 : 0); if (!dx && !dy && Math.hypot(m.x, m.y) > .5) abs(m.x) > abs(m.y) ? dx = Math.sign(m.x) : dy = -Math.sign(m.y); if (p === "trofeu") return menuTrofeu(n_, dx, dy, dt); if (p === "mapa" && n_.A) return $("ctVai").disabled || partePara(papel.r); if (!dx && !dy) { m.menu = 0, m.repete = false; return; } if ((m.menu -= dt) > 0) return; m.menu = m.menu < -.001 && m.repete ? .13 : .32, m.repete = true; if (p === "mapa") return andaNaCarta(dx, dy);
	const l = botoesDe(p); if (!focoEm) return focaMenu(); const a = focoEm.getBoundingClientRect(), ax = a.x + a.width / 2, ay = a.y + a.height / 2; let bom = null, md = 1e9; for (const b of l) { if (b === focoEm) continue; const r = b.getBoundingClientRect(), x = r.x + r.width / 2 - ax, y = r.y + r.height / 2 - ay, vai = x * dx + y * dy, lado = abs(x * dy) + abs(y * dx); if (vai < 5) continue; const d = vai + lado * 2.2; if (d < md) md = d, bom = b; }
	if (bom) foca(bom); else if (dy) $(p).scrollBy({ top: dy * 60 });
}
function voltaMenu() { pausado && painelAberto() !== "pausa" ? abre("pausa") : abre(); focaMenu(); }
function poePausa() { painelAberto() === "pausa" || pausado ? abre() : abre("pausa"); mando.solta = true, focaMenu(); }

// ---------- letras que aparecem nos botões da tela: do teclado ou do controle, o que foi usado por último
function rotulos() {
	convida.txt = convidaVara.txt = null; const a = $("bAuto"); if (a) a.querySelector("kbd").textContent = "B", a.querySelector("span").textContent = "Automática: " + (pescaria.auto ? "ligada" : "desligada"), a.setAttribute("aria-pressed", pescaria.auto), a.hidden = aPe.ligado;
	for (const k_ of document.querySelectorAll("kbd[data-c]")) k_.textContent = tecla(k_.dataset.t, k_.dataset.c); avisa();
}

// ---------- mochila: o que ele pescou, catou e carrega. guarda.js é quem salva
function mostraMochila() {
	const m = mochila, L = [...m.peixes.values()].sort((a, b) => b.raro - a.raro || b.kg - a.kg), item = (cor, nome, det, n_) => `<li data-foca style="--cor:${cor}"><i></i><b>${nome}</b><span>${det}</span><em>${n_}</em></li>`, c = m.conchas;
	$("mVivConta").textContent = `Caixa do barco · ${viveiro.length} de ${CABE_VIVEIRO}`, $("mViveiro").innerHTML = listaDoViveiro() || `<p>Vazio. O que você pescar fica aqui até você vender ou levar para o aquário.</p>`; { const b = $("mVende"), txt = vendeTudoTxt(); b.hidden = !txt || soltos().length < 2, b.innerHTML = txt; }
	$("mPeixes").innerHTML = L.length ? L.map((p) => item(COR_RARO[p.raro], p.nome, `${RARO[p.raro]} · maior ${pesoTxt(p.kg)}`, "×" + p.n)).join("") : `<p>Nenhum peixe ainda. Lance a linha para começar.</p>`;
	$("mConchas").innerHTML = [["estrela", "Estrela-do-mar", "#e8876a"], ["concha", "Concha", "#f0c48c"], ["buzio", "Búzio", "#e2a56c"]].filter(([k_]) => c[k_]).map(([k_, n_, cor]) => item(cor, n_, "da praia", "×" + c[k_])).concat([...tesouros].map((i) => item("#ee7f55", NOME_TESOURO[i], `só existe em ${REGIOES[i].nome}`, ""))).join("") || `<p>Nada ainda. As conchas ficam espalhadas pela areia.</p>`;
	$("mCoisas").innerHTML = item("#e2d3a0", "Vara telescópica", lar.dentro ? "guardada enquanto ele está em casa" : "com você", "") + (rotina.cadeira.tem ? `<li data-foca data-cadeira style="--cor:#4a9aa8"><i></i><b>Cadeira de praia</b><span>${cadeiraAberta() ? "aberta" : lar.dentro ? "só abre do lado de fora" : "abre em lugar plano"}</span>${lar.dentro ? "" : `<button type="button" tabindex="-1">${cadeiraAberta() ? "Guardar" : "Abrir"}</button>`}</li>` : "") + item("#c8413b", "Barco " + B.nome, qual ? "com cabine" : "a motor, com lampião", ""); $("mTotal").textContent = m.total ? `${m.total} ${m.total === 1 ? "peixe" : "peixes"} · ${m.perfeitas} ${m.perfeitas === 1 ? "fisgada perfeita" : "fisgadas perfeitas"}` : "";
}
