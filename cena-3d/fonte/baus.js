// ======================================================== baús: o do pé da cama e o do porão. Os dois mostram o mesmo baú por dentro
// Ele chega na frente, se abaixa, levanta a tampa e o painel abre. O que ele guarda aparece lá dentro, junto com as moedas dele.
// bau.t é a tampa (0 fechada, 1 aberta). A geometria da tampa está no lugar do cenário e gira na dobradiça com a matriz feita à mão, como as portas do guarda-roupa.
const bau = { t: 0, A: null, coisas: { estrela: 0, concha: 0, buzio: 0, maca: 0, banana: 0, caneca: [], cadeira: false }, chave: "" };
const NOME_COISA = { estrela: "Estrela-do-mar", concha: "Concha", buzio: "Búzio", maca: "Maçã", banana: "Banana", caneca: "Caneca", cadeira: "Cadeira de praia" };
const BAU_CASA = { x: -5, z: -2.35, y: .4, fundo: .27, frente: .28, w: 1.05, d: .5, chao: .06, abre: 1.32 }; // y: altura da dobradiça; fundo e frente: do meio até a dobradiça e até a cara da frente
const bauDoPorao = () => ({ x: -.7, z: -PORAO.meio[1] + .88, y: .5, fundo: .345, frente: .35, w: 1.5, d: .66, chao: .06, abre: 1.32 }), bauDaqui = () => lar.porao ? bauDoPorao() : BAU_CASA;
const concha_ = (t) => mochila.conchas[t] + bau.coisas[t]; // as da prateleira contam também as que estão no baú

// ---------- modelos: caixa oca, cintas de ferro, tampa em arco e o recheio
function caixaDeBau(m, w, h, d, c) { const e = .05, c2 = "#5f3f29"; for (const s of [-1, 1]) m.em(0, 0, s * (d - e) / 2, () => m.bloco(w, h, e, c, .018)), m.em(s * (w - e) / 2, 0, 0, () => m.bloco(e, h, d - .02, c, .018)); m.em(0, -h / 2 + e / 2, 0, () => m.bloco(w - .04, e, d - .04, c2, .004, { q: 0 })); }
function cintaDeBau(m, w, h, d) { for (const s of [-1, 1]) m.em(0, 0, s * (d / 2 - .012), () => m.bloco(w, h, .024, TOM.ferro, .01)); }
function tampaDeBau(m, B, c, cintas) { // meia cana deitada, com a cara oca para baixo
	const r = B.fundo, l = B.w / 2 + .02; m.em(B.x, B.y, B.z, () => { m.em(0, 0, 0, () => m.em(0, 0, 0, () => { m.torno([[.001, -l], [r, -l], [r, l], [.001, l]], c, 18, { arco: PI }), m.torno([[r - .035, -l + .04], [r - .035, l - .04]], "#6f4a30", 18, { arco: PI }); for (const x of cintas) m.torno([[r, x - .042], [r + .014, x - .04], [r + .014, x + .04], [r, x + .042]], TOM.ferro, 18, { arco: PI }); }, { rz: PI / 2 }), { rx: -PI / 2 });
		for (const s of [-1, 1]) m.em(0, .012, s * (r - .018), () => m.bloco(2 * l, .03, .036, TOM.madeiras[2], .008)); m.em(0, -.02, r + .012, () => { m.bloco(.14, .17, .035, TOM.latao, .015), m.em(0, -.02, .02, () => m.bloco(.018, .06, .01, TOM.escura, .003)); }); });
}
function recheioDoBau(m, B) { // as moedas num monte à esquerda, as coisas à direita
	const W = B.w - .12, D = B.d - .12, topo = B.y - .05, C = bau.coisas; m.em(B.x, 0, B.z, () => { const n_ = semFim() ? 99999 : bolsa.moedas, cheio = n_ ? min(1, .22 + Math.log10(n_) * .2) : 0, mx = -W * .26, rx = W * .24, rz = D * .48, alto = (topo - B.chao - .05) * cheio;
		m.em(0, B.chao + .035, 0, () => m.bloco(W, .02, D, "#8d4038", .004, { q: 0 })); // forro
		if (n_) { const y0 = B.chao + .045; if (cheio > .4) m.em(mx, y0, 0, () => m.bola(rx * .9, alto * .86, rz * .9, "#e59a2b", { n: 9, q: .1 })); for (let i = 0, N_ = min(54, 3 + Math.round(cheio * 52), n_); i < N_; i++) { const a = i * 2.4, q = sqrt((i + .5) / N_), h = alto * sqrt(max(0, 1 - q * q)); m.em(mx + cos(a) * q * rx, y0 + h + .012, sin(a) * q * rz, () => moldaMoeda(m, i % 5 > 0), { s: .05, rx: sin(a) * q * .9 + m.vai(-.3, .3), rz: -cos(a) * q * .9 + m.vai(-.3, .3), ry: a }); } }
		if (C.cadeira) m.em(-.42 * W, topo - .06, -D * .3, () => cadeiraFechada(m), { rz: -PI / 2, s: W * .74 });
		const L = []; for (const [k_, cores] of FILAS) for (let i = 0; i < min(4, C[k_]); i++) L.push(() => m.em(0, .02, 0, () => ACHADOS[k_](m, cores[i]), { s: .42, rx: k_ === "buzio" ? 0 : .3 })); for (let i = 0; i < min(3, C.maca); i++) L.push(() => m.em(0, .06, 0, () => maca(m, 0))); for (let i = 0; i < min(3, C.banana); i++) L.push(() => m.em(0, .05, 0, () => banana(m, 0), { rx: PI / 2 })); for (const c of C.caneca) L.push(() => m.em(0, .0, 0, () => caneca(m, CORES_CANECA[c])));
		const porFila = 4, passo_ = W * .5 / porFila; L.forEach((f, i) => { const fila = floor(i / porFila) % 3, andar_ = floor(i / porFila / 3); m.em(W * .06 + passo_ * (i % porFila), B.chao + .05 + (2 - fila) * .035 + andar_ * .1, (fila - 1) * D * .32, f, { ry: i * 1.3 % .8 - .4 }); }); });
}
// põe ou refaz o que está dentro, só quando mudou
function arrumaBau() { const P = lar.porao, onde = P ? porao : lar.coisas, G = lar.aqui?.modelo; if (!onde || !G || !lar.dentro) return; const chave = (P ? "p" + porao.nivel : "c") + JSON.stringify(bau.coisas) + Math.round(Math.log10(1 + (semFim() ? 99999 : bolsa.moedas)) * 6); if (onde.recheio?.chave === chave) return; if (onde.recheio) onde.recheio.removeFromParent(), onde.recheio.geometry.dispose(); const m = massa(431); recheioDoBau(m, bauDaqui()); const q = onde.recheio = poe(m.geo(), P ? pelePorao : peleLar, 2.13, G); q.layers.enable(3), q.chave = chave; }
function giraTampa(q, B, a) { const c = cos(a), s = -sin(a), y = B.y, z = B.z - B.fundo; q.matrixAutoUpdate = false, q.matrix.set(1, 0, 0, 0, 0, c, -s, y - y * c + z * s, 0, s, c, z - y * s - z * c, 0, 0, 0, 1), q.matrixWorldNeedsUpdate = true; }

// ---------- abrir, mexer e fechar
function bauPerto() {
	if (!lar.dentro || aPe.ar || aPe.senta || rotina.A || rotina.sono || painelAberto() || varaOcupa()) return null; const B = bauDaqui(), dx = B.x + limita(aPe.x - B.x, B.w * .3) - aPe.x, dz = B.z + B.frente - aPe.z, d = Math.hypot(dx, dz);
	return d > 1.05 || aPe.z < B.z + B.frente || abs(volteia(Math.atan2(dx, dz) - aPe.giro)) > 1.3 ? null : { bau: B, d, txt: "Abrir o baú", marca: [B.x, B.y + .3, B.z + .1] };
}
function abreBau(P) { const B = P.bau; rotina.A = { faz: "bau", mao: 1, t: 0, fase: "vai", f: 0, B, el: aPe.el, em: V3(B.x, B.y, B.z), anda: andaNoBau, pose: poseNoBau }, corpo.gesto = null, arrumaBau(); }
function andaNoBau(c, dt) {
	const A = rotina.A, B = A.B, x = B.x - aPe.x, z = B.z + B.frente + .33 - aPe.z, d = Math.hypot(x, z), forca = Math.hypot(c.x, c.y), vira = (v) => { aPe.giro = volteia(aPe.giro + limita(volteia(PI - aPe.giro) * (1 - exp(-dt * v)), dt * 8)); }; aPe.querPular = 0; A.f += dt;
	if (A.fase === "vai") { if (forca > .5 && A.f > .2 || A.f > 3) { rotina.A = null; return; } if (d < .05) { caminha(0, 0, false, dt), vira(12); if (abs(volteia(PI - aPe.giro)) < .15 && aPe.ritmo < .2) A.fase = "abre", A.f = 0; } else { const v = min(1, .25 + d * 2.4) / d; caminha(x * v, z * v, false, dt); } return; }
	caminha(0, 0, false, dt), vira(9); if (!c.ox && !c.oy && A.fase !== "fecha") { A.lado ??= chaoLivre(aPe.pivo, .8, 2.4) >= chaoLivre(aPe.pivo, -.8, 2.4) ? .8 : -.8; const l = 1 - exp(-dt * 2.6); aPe.az = volteia(aPe.az + volteia(A.lado - aPe.az) * l), aPe.el += (.62 - aPe.el) * l; } if (A.fase === "fecha") aPe.el += (A.el - aPe.el) * (1 - exp(-dt * 3));
	if (A.fase === "abre" && A.f > 1.15) A.fase = "usa", A.f = 0, abre("bau"), focaMenu(); else if (A.fase === "usa") { if (forca > .5 || c.pula) abre(); if ($("bau").hidden) A.fase = "fecha", A.f = 0; } else if (A.fase === "fecha" && A.f > .85) rotina.A = null;
}
function poseNoBau() { // agachado, com as mãos na beira da tampa e depois na beira do baú
	const A = rotina.A, B = A.B, G = aPe.gente, u = A.f, w = A.w = A.fase === "vai" ? 0 : A.fase === "abre" ? suave(0, .4, u) : A.fase === "usa" ? 1 : 1 - suave(.4, .85, u), a = suave(0, 1, bau.t) * B.abre, segue = 1 - suave(.5, .8, bau.t), r = 2 * B.fundo, y = entre(B.y + .03, B.y + r * sin(a), segue), z = entre(B.z + B.frente - .03, B.z - B.fundo + r * cos(a) + .02, segue);
	rotina.baixa = -.2 * w, G.tronco.rotation.x += .5 * w, G.cabeca.rotation.x -= .06 * w; G.raiz.updateWorldMatrix(true, true); for (const i of rotina.item ? [1] : [0, 1]) levaMao(G.bracos[i], G.tronco.worldToLocal(G.raiz.parent.localToWorld(V3(B.x + (i ? 1 : -1) * -.17, y, z))), V3(i ? -1 : 1, -.4, -.5), w, .3);
}
function mexeTampas(dt) { // a tampa sobe e desce sozinha atrás do que ele está fazendo
	const A = rotina.A?.faz === "bau" ? rotina.A : null, quer_ = A && (A.fase === "abre" && A.f > .34 || A.fase === "usa") ? 1 : 0; if (!A) rotina.baixa = 0; if (!A && !$("bau").hidden) abre(); const q = lar.porao ? porao.tampaBau : lar.coisas?.tampaBau; if (!q) return; if (bau.t === quer_ && q.pos === quer_) return; bau.t = dt ? bau.t + limita(quer_ - bau.t, dt * 1.7) : quer_, q.pos = bau.t, giraTampa(q, bauDaqui(), suave(0, 1, bau.t) * bauDaqui().abre);
}

// ---------- o painel: o que está no baú e o que está com ele. Um toque passa um de cada vez
function comEle() { const I = rotina.item, L = ["estrela", "concha", "buzio"].filter((k_) => mochila.conchas[k_]).map((k_) => ({ id: k_, n: mochila.conchas[k_] })); if (I && I.tipo === "caneca") L.push({ id: "caneca" + I.cor, n: 1, nao: I.resta ? "Tome o café antes" : I.cor > 2 ? "É da ilha" : "" }); else if (I) L.push({ id: I.tipo, n: 1, nao: I.resta < GOLES[I.tipo] ? "Já mordida" : "" }); if (rotina.cadeira.tem) L.push({ id: "cadeira", n: 1 }); return L; }
function noBau() { const C = bau.coisas, L = ["estrela", "concha", "buzio", "maca", "banana"].filter((k_) => C[k_]).map((k_) => ({ id: k_, n: C[k_], nao: GOLES[k_] && rotina.item ? "Mão ocupada" : "" })); for (const c of C.caneca) L.push({ id: "caneca" + c, n: 1, nao: rotina.item ? "Mão ocupada" : "" }); if (C.cadeira) L.push({ id: "cadeira", n: 1 }); return L; }
const tipoDe = (id) => id.startsWith("caneca") ? "caneca" : id, iconeDe = (id) => id.startsWith("caneca") ? ICONE.caneca.replaceAll("VAR", CORES_CANECA[+id.slice(6)]) : ICONE[id];
const coisaCard = (o, acao_) => `<button type="button" class="coisa" data-${acao_}="${o.id}"${o.nao ? " disabled" : ""}>${iconeDe(o.id)}<b>${NOME_COISA[tipoDe(o.id)]}</b>${o.nao ? `<small>${o.nao}</small>` : ""}${o.n > 1 ? `<em>×${o.n}</em>` : ""}</button>`;
function pintaBau() { const vagas = (L, n_, a) => L.map((o) => coisaCard(o, a)).join("") + Array.from({ length: max(0, n_ - L.length) }, () => `<span class="coisa vaga"></span>`).join(""), F = comEle(); $("bDentro").innerHTML = vagas(noBau(), 8, "tira"), $("bFora").innerHTML = vagas(F, 4, "poe"), $("bGuardaTudo").disabled = !F.some((o) => !o.nao); pintaContador(); }
function passaCoisa(id, entra, n_ = 1) { // entra = vai para o baú
	const C = bau.coisas, R = rotina; if (id in mochila.conchas) { const q = min(n_, entra ? mochila.conchas[id] : C[id]); C[id] += entra ? q : -q, mochila.conchas[id] += entra ? -q : q; return; }
	if (id === "cadeira") { if (entra) fechaCadeira(); C.cadeira = entra, R.cadeira.tem = !entra; return; }
	if (entra) { if (tipoDe(id) === "caneca") C.caneca.push(R.item.cor); else C[id]++; R.item = null, R.gole = R.some = 0; } else { if (R.item) return; if (tipoDe(id) === "caneca") { const c = +id.slice(6); C.caneca = C.caneca.filter((q) => q !== c), R.item = novoItem("caneca", c); } else C[id]--, R.item = novoItem(id); R.g = 1, R.gole = R.some = R.quieto = 0, R.nivel = null; }
}
function mexeNoBau(e) {
	const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset, onde = [...$("bau").querySelectorAll("button")].indexOf(b); if (d.tira) passaCoisa(d.tira, false); else if (d.poe) passaCoisa(d.poe, true); else if (b.id === "bGuardaTudo") { for (const o of comEle()) if (!o.nao) passaCoisa(o.id, true, 1e9); } else return;
	arrumaCasa(), lar.porao || arrumaConchas(), arrumaBau(), mostraMochila(), pintaBau(), GUARDA.falta = min(GUARDA.falta, .5); if (mando.usou === "controle") { const l = botoesDe("bau"); foca(l[min(l.length - 1, onde)]); }
}
function lembraBau(g) { if (!g || typeof g !== "object") return; const C = bau.coisas; for (const k_ of ["estrela", "concha", "buzio", "maca", "banana"]) C[k_] = Number.isFinite(g[k_]) ? floor(min(1e9, max(0, g[k_]))) : 0; C.caneca = Array.isArray(g.caneca) ? [...new Set(g.caneca)].filter((c) => [0, 1, 2].includes(c) && ![rotina.item, rotina.barco].some((I) => I?.tipo === "caneca" && I.cor === c)) : []; C.cadeira = g.cadeira === true && !rotina.cadeira.tem; }
