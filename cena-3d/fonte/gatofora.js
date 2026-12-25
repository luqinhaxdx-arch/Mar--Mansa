// ======================================================== gatinho fora de casa: perdido na ilha, adotado, seguindo o pescador e viajando no barco
// Ele nunca é comprado. Está escondido num canto da ilha; quem não achar até o 12º dia encontra ele sentado na porta de casa.
// Adotado, a pergunta ao sair de casa decide se ele vai junto. Fora, ele segue o rastro do pescador, então passa por onde o pescador passou.
// onde: "casa", "porao", "ilha" (medidas da ilha) ou "barco" (medidas do convés, veja tripula.js). As medidas têm todas o mesmo tamanho.
Object.assign(gato, { meu: true, junto: false, desde: 0, canto: 0, naPorta: false, comeu: -99, regiao: null, nave: null, fora: 0, chuvaNele: 0, ele: V3(), segue: { on: false, espera: 0, refaz: 0, lado: 1, preso: 0, aim: null, resta: 0 } });
const DIA_DA_PORTA = 12, rastroDele = [], foraDeCasa = () => gato.onde === "ilha" || gato.onde === "barco";
// cantos onde ele pode estar perdido: [x, z, para onde olha, de onde vêm as patinhas na areia]
const CANTOS_GATO = [[7.6, -107.4, 1.2, [17.6, -102.6]], [58.2, -122.6, 2.6, [47, -123.4]], [70.4, -72.6, -.6, [66.5, -80.4]], [89.6, -97.4, -1.9, [81, -96.6]]];

// ---------- o chão da ilha para ele: longe de parede, da água e das beiradas altas. É feito aos poucos, junto com o resto da ilha
function* folgaDaIlha(M) {
	const { nx, nz, chao, tipo, sobre, terra } = M, D = new Float32Array(nx * nz).fill(9);
	for (let i = 0; i < nx; i++) { if (i % 24 === 23) yield; for (let j = 0; j < nz; j++) { const q = i * nz + j; if (i < 2 || j < 2 || i >= nx - 2 || j >= nz - 2 || tipo[q] & 1 || sobre[q] > .16) { D[q] = 0; continue; } if (!(tipo[q] & 2) && terra.aguaEm(M.x0 + (i + .5) * CELULA, M.z0 + (j + .5) * CELULA) < .14) { D[q] = 0; continue; } const h = chao[q]; if (abs(h - chao[q + 1]) > .17 || abs(h - chao[q - 1]) > .17 || abs(h - chao[q + nz]) > .17 || abs(h - chao[q - nz]) > .17) D[q] = 0; } }
	for (const s of [1, -1]) for (let a = 1; a < nx - 1; a++) { if (a % 60 === 59) yield; for (let b = 1; b < nz - 1; b++) { const i = s > 0 ? a : nx - 1 - a, j = s > 0 ? b : nz - 1 - b, q = i * nz + j; D[q] = min(D[q], D[q - s] + .1, D[q - s * nz] + .1, D[q - s * nz - s] + .1414, D[q - s * nz + s] + .1414); } } M.folgaGato = D;
}
const pisoFirme = (x, z) => { const h = mapaDoGato().alturaEm(x, z), b = gato.base; return b != null && h < b - .2 ? b : h; }; // na beirada, a pata que passaria do cais não afunda
const mapaDoGato = () => gato.onde === "ilha" ? gato.cima && gato.regiao.chaoAPe.cima || gato.regiao.chaoAPe.mapa : lar.aqui.chaoAPe.mapa;
let fazendoGato; function fazGato(prazo) { if (gato.pronto) return true; fazendoGato ??= criaGato(); const fim = performance.now() + prazo; while (!gato.pronto && !fazendoGato.next().done && performance.now() < fim); return gato.pronto; }
const retoFora = (ax, az, bx, bz, f) => { const n_ = Math.ceil(Math.hypot(bx - ax, bz - az) / .08), f0 = folgaEm(ax, az) - .03; for (let i = 1; i <= n_; i++) if (folgaEm(entre(ax, bx, i / n_), entre(az, bz, i / n_)) < min(f, max(.02, f0) + i * .03)) return false; return true; }; // quem já está encostado numa beirada pode sair dela
const naVista = (x, y, z, pai) => { const p = V3(x, y + .2, z).applyMatrix4(pai.matrixWorld), d = p.distanceTo(camera.position); p.project(camera); return p.z < 1 && abs(p.x) < 1.12 && abs(p.y) < 1.2 && d < 90; };

// ---------- os lugares dele em cada barco, nas medidas do desenho do barco. No Clássico ele vai em cima da proa; nos de cabine passeia pelo convés da frente
const LUGAR_NO_BARCO = [{ proa: [1.5, 0] }, { caixa: [.98, 2.3, -.78, .06], pousa: [1.2, -.6], fica: [2.05, -.42] }, { caixa: [1.08, 2.75, -.92, .06], pousa: [1.3, -.72], fica: [2.45, -.52] }];
const escDoBarco = () => B.tam / ESCALA, chaoDoBarco = (x, z) => { const e = escDoBarco(); return pisoDoBarco(x / e, z / e) * e; };
const PROA_GATO = { nome: "proa", x: 0, y: 0, z: 0, giro: PI / 2, de: [0, 0], alto: () => PROA_GATO.y };
function medeProa() { // a altura da tábua da frente do Clássico sai do próprio desenho
	const [px, pz] = LUGAR_NO_BARCO[0].proa, v = V3(), inv = barco.boat.matrixWorld.clone(), T = [V3(), V3(), V3()]; barco.boat.updateMatrixWorld(true), inv.copy(barco.boat.matrixWorld).invert(); let y = .6;
	barco.boat.traverse((o) => { if (!o.isMesh || o.parent && aPe.gente && [o, o.parent].includes(aPe.gente.raiz)) return; let p = o, meu_ = false; while (p && p !== barco.boat) meu_ ||= p === conves || p === barco.homem || p === barco.varaDele || !p.visible, p = p.parent; if (meu_) return; const a = o.geometry.attributes.position, ix = o.geometry.index, n_ = ix ? ix.count : a.count, M = inv.clone().multiply(o.matrixWorld);
		for (let i = 0; i < n_; i += 3) { T.forEach((q, e) => q.fromBufferAttribute(a, ix ? ix.getX(i + e) : i + e).applyMatrix4(M)); const [A, B_, C] = T, d = (B_.x - A.x) * (C.z - A.z) - (C.x - A.x) * (B_.z - A.z); if (abs(d) < 1e-7) continue; const u = ((px - A.x) * (C.z - A.z) - (C.x - A.x) * (pz - A.z)) / d, w = ((B_.x - A.x) * (pz - A.z) - (px - A.x) * (B_.z - A.z)) / d; if (u < 0 || w < 0 || u + w > 1) continue; const h = A.y + u * (B_.y - A.y) + w * (C.y - A.y); if (h > y && h < 1.5) y = h; } });
	const e = escDoBarco(); Object.assign(PROA_GATO, { x: px * e, z: pz * e, y: y * e, barco });
}
const naNave = () => { if (conves.parent !== barco.boat) barco.boat.add(conves); if (!qual && PROA_GATO.barco !== barco) medeProa(); return LUGAR_NO_BARCO[qual]; };
function poeNoBarco() { const L = naNave(), e = escDoBarco(); qual ? mudaGato("barco", L.fica[0] * e, L.fica[1] * e, PI / 2) : mudaGato("barco", PROA_GATO.x, PROA_GATO.z, PI / 2, PROA_GATO); gato.nave = barco, gato.fila = [{ jeito: "senta", por: 6 }]; }

// ---------- passa de um cenário para o outro no meio do movimento, sem sair do lugar
function trocaDeChao(onde) {
	const G = gato, de = G.raiz.parent, para = onde === "barco" ? conves : G.regiao.modelo; de.updateWorldMatrix(true, false), para.updateWorldMatrix(true, false); const inv = para.matrixWorld.clone().invert(), leva = (x, y, z) => V3(x, y, z).applyMatrix4(de.matrixWorld).applyMatrix4(inv), a = leva(0, 0, 0), b = leva(0, 0, 1), dg = Math.atan2(b.x - a.x, b.z - a.z);
	for (const o of [G, ...PATAS]) { const p = leva(o.x, o.y, o.z); o.x = p.x, o.y = p.y, o.z = p.z; } for (const p of PATAS) p.de.copy(leva(p.de.x, p.de.y, p.de.z)), p.g = volteia(p.g + dg), p.dg = volteia(p.dg + dg); G.giro = volteia(G.giro + dg), G.gq = volteia(G.gq + dg), G.onde = onde, G.nave = onde === "barco" ? barco : null, para.add(G.raiz);
}
const doConves = (x, z, y) => { const p = V3(x, y ?? (qual ? chaoDoBarco(x, z) : PROA_GATO.y), z); return gato.regiao.modelo.worldToLocal(conves.localToWorld(p)); };
const TABUA = { nome: "convés", giro: 0, alto: (x, z) => { const p = conves.worldToLocal(gato.regiao.modelo.localToWorld(V3(x, 1, z))); return doConves(p.x, p.z).y; } }; // o convés visto da ilha, com o barco balançando
function beiraDoCais() { // onde ele pula para o barco, e onde cai lá dentro
	const L = naNave(), e = escDoBarco(), [dx, dz] = L.proa || L.pousa; conves.updateWorldMatrix(true, false); const D = doConves(dx * e, dz * e), V = aPe.regiao.chaoAPe.vaga, [px, pz, py] = portaDe(), g = V.giro + bordo.lado * PI / 2, ax = sin(g), az = cos(g); let s = limita((D.x - px) * ax + (D.z - pz) * az, 1.3); if (abs(s) < .55) s = s < 0 ? -.55 : .55;
	let x = px + ax * s, z = pz + az * s; for (let i = 0; i < 8 && folgaEm(x, z) < .2; i++) x -= sin(V.giro) * .08, z -= cos(V.giro) * .08; return { x, z, y: py, D };
}
const faltaGato = () => { const G = gato; return G.pronto && G.meu && G.junto && G.onde === "ilha"; }; // o barco espera ele entrar

// ---------- seguir: vai direto quando dá; se não, pelo rastro do pescador, pulando os degraus que ele pulou
function anotaPassos() {
	const R = rastroDele, u = R.at(-1), a = aPe; if (!a.ligado || lar.dentro || bordo.fase || a.ar || a.senta) return; const d = u ? Math.hypot(a.x - u.x, a.z - u.z) : 9; if (d < .2) return; if (d > 2) R.length = 0; R.push({ x: a.x, z: a.z, y: a.y, ok: folgaNoMapa(a.mapa, a.x, a.z) > .15 }); if (R.length > 90) R.shift();
}
function voltaPerto() { // ficou preso ou muito longe: reaparece no rastro, atrás do pescador, só fora da vista
	const G = gato, R = rastroDele, pai = G.regiao.modelo, andar_ = G.cima; if (naVista(G.x, G.y, G.z, pai)) return false; G.cima = noAltoDaLoja(); const boa = (x, z) => { const d = Math.hypot(x - aPe.x, z - aPe.z); return d > 1.8 && d < 9 && folgaEm(x, z) > .2 && !naVista(x, mapaDoGato().alturaEm(x, z), z, pai); }; let q = null; for (let i = R.length - 1; i >= 0 && !q; i--) if (R[i].ok && abs(R[i].y - aPe.y) < 1.6 && boa(R[i].x, R[i].z)) q = R[i];
	for (let i = 0; i < 24 && !q; i++) { const a = i * 2.4, r = 2.2 + i * .2, x = aPe.x + sin(a) * r, z = aPe.z + cos(a) * r; if (boa(x, z) && retoFora(x, z, aPe.x, aPe.z, .1)) q = { x, z }; } if (!q) { G.cima = andar_; return false; } const m = G.molhado; mudaGato("ilha", q.x, q.z, Math.atan2(aPe.x - q.x, aPe.z - q.z)); G.molhado = m, G.segue.on = true, G.segue.preso = 0; return true;
}
function chegouPerto() { // o pescador parou: ele escolhe o que fazer ali do lado
	const G = gato, q = Math.random(), s = (n_, a, b) => ({ jeito: n_, por: sorteia(a, b) }), olha = { vira: Math.atan2(aPe.x - G.x, aPe.z - G.z) }; if (aPe.senta || varaOcupa()) return [{ vira: aPe.giro + sorteia(-.3, .3) }, s("senta", 9, 18), ...(q < .5 ? [s("deita", 14, 30)] : [{ jeito: "lambe", por: LIMPEZA - .1 }, s("senta", 6, 14)])];
	return q < .3 ? [{ espera: sorteia(1.5, 3) }, olha, s("senta", 4, 9)] : q < .8 ? [olha, s("senta", 4, 10)] : [{ espera: sorteia(3, 5) }];
}
function segueEle(dt, d, anda_) { // devolve true enquanto está indo atrás dele
	const G = gato, S = G.segue, R = rastroDele, nivel = abs(aPe.y - G.y) < .45 || aPe.ar; if (!S.on) { S.espera = d > (anda_ > .5 ? 1.35 : 2.5) || !nivel ? S.espera - dt : .22; if (S.espera > 0) return false; S.on = true, S.refaz = 0, S.preso = 0, G.fila = []; }
	if (anda_ < .3 && d < 1.3 && nivel && !S.salta) { S.on = false, S.espera = .3, G.fila = chegouPerto(); return false; }
	if ((S.refaz -= dt) <= 0) { // escolhe para onde olhar agora
		S.refaz = .12; S.aim = null; S.agua = false; const f = anda_ > .3 ? [aPe.vx / anda_, aPe.vz / anda_] : [(aPe.x - G.x) / d, (aPe.z - G.z) / d], lado = (G.x - aPe.x) * f[1] - (G.z - aPe.z) * f[0]; if (abs(lado) > .35) S.lado = Math.sign(lado); const c = anda_ > .3 ? [[-.5, .55 * S.lado], [-.5, -.55 * S.lado], [-.9, 0]] : [[-.95, 0], [-.8, .5 * S.lado]];
		if (nivel && d < 7) for (const [a, b] of c) { const x = aPe.x + f[0] * a + f[1] * b, z = aPe.z + f[1] * a - f[0] * b; if (folgaEm(x, z) > .16 && retoFora(G.x, G.z, x, z, .12)) { S.aim = [x, z], S.resta = Math.hypot(x - G.x, z - G.z), S.direto = true; break; } }
		if (!S.aim) { S.direto = false; let j = -1; for (let a = R.length - 1; a >= 0; a--) if (R[a].ok && Math.hypot(R[a].x - G.x, R[a].z - G.z) < 5 && abs(R[a].y - G.y) < 1.2 && retoFora(G.x, G.z, R[a].x, R[a].z, .12)) { j = a; break; }
			const perto = j >= 0 && Math.hypot(R[j].x - G.x, R[j].z - G.z) < .3; if (j >= 0 && !perto) S.aim = [R[j].x, R[j].z], S.resta = Math.hypot(R[j].x - G.x, R[j].z - G.z) + (R.length - 1 - j) * .22;
			else { let b = -1; for (let a = R.length - 1; a > j; a--) { const q = R[a], l = Math.hypot(q.x - G.x, q.z - G.z); if (q.ok && l > .25 && l < 1.5 && abs(q.y - G.y) < 1.15) { b = a; break; } }
				const outro = !!G.cima !== noAltoDaLoja() && G.regiao.chaoAPe.loja, ult = outro ? { x: outro.passa[+!G.cima][0], z: outro.passa[+!G.cima][1] } : R.filter((q) => q.ok).at(-1), via = (b < 0 || abs(R[b].y - G.y) < .25) && ult && Math.hypot(ult.x - G.x, ult.z - G.z) > .4 && (S.tenta = (S.tenta || 0) - .12) <= 0 ? caminhoDoGato([G.x, G.z], [ult.x, ult.z]) : null; if (via) G.fila = [], S.via = via, S.vi = 0; else if (b >= 0) { const q = R[b]; if (Math.hypot(q.x - aPe.x, q.z - aPe.z) > .45) { G.jq = null; if (emPe()) comecaPulo(V3(q.x, chaoDoGato(q.x, q.z, null), q.z), null, Math.atan2(q.x - G.x, q.z - G.z)), G.pulo.rapido = true; else G.pressa_ = true; return true; } S.agua = true; }
				else if (!S.via) S.agua = true, S.tenta = max(S.tenta, 1); } }
		if (S.aim) S.via = null; }
	if (S.via) { const V = S.via; while (S.vi < V.length - 1 && Math.hypot(V[S.vi][0] - G.x, V[S.vi][1] - G.z) < .22) S.vi++; S.aim = V[S.vi], S.resta = 1 + V.length - S.vi; if (S.vi === V.length - 1 && Math.hypot(S.aim[0] - G.x, S.aim[1] - G.z) < .25) S.via = null, S.tenta = 1; }
	if (d > 11 || S.preso > 2.4 && d > 2.4) { S.sumiu = (S.sumiu || 0) + dt; if (S.sumiu > .2 && voltaPerto()) { S.sumiu = 0; return true; } } else S.sumiu = 0;
	if (!S.aim) { S.preso += dt; if (S.agua) { G.gq = Math.atan2(aPe.x - G.x, aPe.z - G.z); if (abs(volteia(G.gq - G.giro)) < .2 || G.jq) G.jq = "senta", G.gq = G.giro; } return true; } // o pescador entrou na água ou subiu onde ele não vai: espera sentado, olhando
	G.jq = null; if (!emPe()) { G.pressa_ = true, G.gq = G.giro; return true; }
	const ex = S.aim[0] - G.x, ez = S.aim[1] - G.z, l = Math.hypot(ex, ez), junto_ = S.direto && l < .4 && anda_ > .3; G.gq = junto_ ? Math.atan2(aPe.vx + ex * .8, aPe.vz + ez * .8) : Math.atan2(ex, ez); { const dx = aPe.x - G.x, dz = aPe.z - G.z; if (d < .85 && dx * sin(G.gq) + dz * cos(G.gq) > .25 && !junto_) G.gq += (dx * cos(G.gq) - dz * sin(G.gq) > 0 ? -1 : 1) * suave(.85, .4, d) * 1.1; } // não passa por baixo dos pés dele
	const e = volteia(G.gq - G.giro), quer_ = junto_ ? max(.2, anda_ + (ex * sin(G.gq) + ez * cos(G.gq)) * 1.2) : anda_ * .9 + (S.resta - .1) * 1.7; G.vq = max(.25, min(PASSO_FORA.corre, quer_, anda_ < .3 ? sqrt(2 * 2.6 * max(0, S.resta - .03)) + .1 : 9)) * max(abs(e) < 1.2 ? .22 : .04, cos(e)) ** 1.2; S.preso = G.v < .1 ? S.preso + dt : max(0, S.preso - dt * 2); return true;
}
const PASSO_FORA = { corre: 4.5, acelera: 5.5, freia: 7.5 };

// ---------- entrar e sair do barco junto com ele
function embarcaGato(dt) {
	const G = gato, F = bordo.fase, C = beiraDoCais(), l = Math.hypot(C.x - G.x, C.z - G.z), pode = F === "chega" || F === "senta" || F === "casa" || F === "firma" && !qual; G.jq = null; if (!emPe()) { G.pressa_ = true, G.gq = G.giro; return; } G.fila = [], G.segue.on = false;
	if (l > .17) { const S = G.segue; if ((S.refaz -= dt) <= 0 || !S.via) S.refaz = .6, S.via = retoFora(G.x, G.z, C.x, C.z, .12) ? [[C.x, C.z]] : caminhoDoGato([G.x, G.z], [C.x, C.z]) || [[C.x, C.z]], S.vi = 0; const V = S.via; while (S.vi < V.length - 1 && Math.hypot(V[S.vi][0] - G.x, V[S.vi][1] - G.z) < .22) S.vi++; const [x, z] = V[S.vi]; G.gq = Math.atan2(x - G.x, z - G.z); const e = volteia(G.gq - G.giro); if (S.vi === V.length - 1 && l < .3 && G.v < .12) return pode && pulaPraDentro(C); G.vq = min(PASSO_FORA.corre, sqrt(2 * 2.4 * max(0, l - .1)) + .16) * max(abs(e) < 1.2 ? .2 : 0, cos(e)); return; }
	G.gq = Math.atan2(C.D.x - G.x, C.D.z - G.z); if (pode && G.v < .15) pulaPraDentro(C);
}
function pulaPraDentro(C) { const G = gato; G.segue.via = null; comecaPulo(C.D.clone(), TABUA, Math.atan2(C.D.x - G.x, C.D.z - G.z)); G.pulo.alto = .16, G.pulo.vivo = () => beiraDoCais().D, G.pulo.fim = () => { trocaDeChao("barco"), G.em = qual ? null : PROA_GATO, G.fila = qual ? [{ espera: .5 }, { vai: LUGAR_NO_BARCO[qual].fica.map((v) => v * escDoBarco()), v: PASSO_GATO.anda }, { vira: PI / 2 }, { jeito: "senta", por: 9 }] : [{ espera: .4 }, { vira: PI / 2 }, { jeito: "senta", por: 9 }]; }; }
function desembarcaGato(dt) { // o pescador já está no cais
	const G = gato, L = naNave(), e = escDoBarco(); if (qual) { const [x, z] = L.pousa.map((v) => v * e), l = Math.hypot(x - G.x, z - G.z); if (l > .2) { if (!G.fila[0]?.sai) G.fila = [{ vai: [x, z], v: PASSO_GATO.trota, sai: 1 }]; return filaDoGato(dt, 9, 0, 0, 0); } }
	G.fila = [], G.jq = null, G.gq = G.giro; if (!emPe()) { G.pressa_ = true; return; } if (G.v > .1) return; G.regiao = aPe.regiao; const onde_ = G.onde; G.onde = "ilha"; const C = beiraDoCais(); G.onde = onde_; if (Math.hypot(aPe.x - C.x, aPe.z - C.z) < .5) return;
	G.cima = false, trocaDeChao("ilha"), G.em = TABUA; comecaPulo(V3(C.x, G.regiao.chaoAPe.mapa.alturaEm(C.x, C.z), C.z), null, Math.atan2(C.x - G.x, C.z - G.z)), G.pulo.alto = .16, G.pulo.rapido = true;
}

// ---------- o que ele faz no barco: olha a boia, vai de cara no vento, se lambe, dorme. Nunca atrapalha
let vez_barco = 0;
function vontadeNoBarco() {
	const G = gato, F = G.fila, s = (n_, a, b) => F.push({ jeito: n_, por: sorteia(a, b) }), L = naNave(), e = escDoBarco(), anda_ = abs(leme.v) > 2.5 || !!bordo.rota, ruim = tempo.chuva > .3, q = ["olha", "banho", "olha", "passeia", "deita", "olha", "cochila"][vez_barco++ % 7];
	if (anda_) { if (qual && Math.hypot(G.x - L.fica[0] * e, G.z - L.fica[1] * e) > .25) F.push({ vai: L.fica.map((v) => v * e), v: PASSO_GATO.anda }); F.push({ vira: PI / 2 }), s(ruim || q === "deita" || q === "cochila" ? "deita" : "senta", 8, 16); return; }
	if (qual && (q === "passeia" || q === "olha" && Math.random() < .5)) { const [a, b, c, d] = L.caixa; F.push({ vai: q === "olha" ? L.fica.map((v) => v * e) : [sorteia(a, b) * e, sorteia(c, d) * e], v: PASSO_GATO.anda }); }
	if (q === "cochila" && !ruim) return s("deita", 2, 4), s("enrola", 20, 45), s("deita", .6, 1.4), F.push({ jeito: "estica", por: 2.2 }); if (q === "deita") return F.push({ vira: PI / 2 + sorteia(-.4, .4) }), s("deita", 12, 24); if (q === "banho" && !ruim) return s("senta", 1.5, 2.5), F.push({ jeito: "lambe", por: LIMPEZA * 2 - .1 }), s("senta", 2, 4);
	F.push({ vira: "boia" }, { jeito: "senta", por: sorteia(9, 18), boia: 1 });
}
const rumoDaBoia = () => { const p = conves.worldToLocal(boia.getWorldPosition(V3())); return [Math.atan2(p.x - gato.x, p.z - gato.z), Math.hypot(p.x - gato.x, p.z - gato.z)]; };

// ---------- perdido: fica no cantinho dele, e olha quando alguém chega perto
const cantinhoDele = () => { const G = gato; if (G.naPorta) { const P = G.regiao.chaoAPe.porta, a = P.giro; return [P.x + sin(a) * .62 + cos(a) * .62, P.z + cos(a) * .62 - sin(a) * .62, a + PI + .35]; } return CANTOS_GATO[G.canto % CANTOS_GATO.length]; };
function vontadePerdido(d) {
	const G = gato, F = G.fila, [x, z, g] = cantinhoDele(), s = (n_, a, b) => F.push({ jeito: n_, por: sorteia(a, b) }); if (Math.hypot(G.x - x, G.z - z) > .5) F.push({ vai: [x, z], v: PASSO_GATO.anda }); if (d < 4.5) return F.push({ vira: Math.atan2(aPe.x - G.x, aPe.z - G.z) }), s("senta", 3, 5);
	F.push({ vira: g + sorteia(-.4, .4) }); const q = Math.random(); if (q < .45) s("senta", 5, 11); else if (q < .75) s("senta", 1, 2), F.push({ jeito: "lambe", por: LIMPEZA - .1 }), s("senta", 1, 3); else s("deita", 8, 16);
}
function vontadeNaIlha() { // o pescador parou: ele explora ali em volta, sem se afastar
	const G = gato, F = G.fila, P = PASSO_GATO, s = (n_, a, b) => F.push({ jeito: n_, por: sorteia(a, b) }), q = Math.random(), chove = tempo.chuva > .3, perto = () => { for (let i = 0; i < 20; i++) { const a = sorteia(-PI, PI), r = sorteia(.9, 2.1), x = G.ele.x + sin(a) * r, z = G.ele.z + cos(a) * r; if (folgaEm(x, z) > .25 && abs(mapaDoGato().alturaEm(x, z) - G.y) < .5 && retoFora(G.x, G.z, x, z, .15)) return [x, z]; } return null; };
	if (!aPe.senta && !varaOcupa() && cacaDoGato()) return;
	if (aPe.senta || varaOcupa()) { if (q < .3) { const p = perto(); p && F.push({ vai: p, v: P.anda }); } F.push({ vira: aPe.giro + sorteia(-.5, .5) }); return q < .6 || chove ? s("senta", 8, 18) : q < .8 ? (s("deita", 3, 6), s("enrola", 20, 40), s("deita", 1, 2), F.push({ jeito: "estica", por: 2.2 })) : (s("senta", 1, 2), F.push({ jeito: "lambe", por: LIMPEZA * 2 - .1 })); }
	if (q < .45) { const p = perto(); if (p) F.push({ vai: p, v: Math.random() < .3 ? P.trota : P.anda }); F.push({ espera: sorteia(.8, 2) }); } else if (q < .7 || chove) s("senta", 4, 10); else if (q < .85) s("senta", 1, 2), F.push({ jeito: "lambe", por: LIMPEZA - .1 }), s("senta", 1, 3); else if (q < .93) F.push({ salto: 1 }), F.push({ espera: 1.5 }); else s("deita", 8, 16);
}
function poseFora(c, dt) { // o corpo acompanha a ladeira, se equilibra no balanço do barco e se encolhe na chuva
	const G = gato, l = 1 - exp(-dt * 9); let sobe = 0, lado = 0; if (G.onde === "ilha" && !G.pulo) { const f = (a) => PATAS.filter((p) => p.frente === a).reduce((s, p) => s + chaoDoGato(p.x, p.z), 0) / 2; sobe = limita(Math.atan2(f(true) - f(false), .2), .6); }
	else if (G.onde === "barco" && conves.parent) { const u = V3(0, 1, 0).applyMatrix4(conves.matrixWorld.clone().setPosition(0, 0, 0).transpose()).normalize(), s = sin(G.giro), q = cos(G.giro); lado = (u.x * q - u.z * s) * .6, sobe = -(u.x * s + u.z * q) * .6; }
	G.ladeira = (G.ladeira || 0) + (sobe - (G.ladeira || 0)) * (dt ? l : 1), G.banda = (G.banda || 0) + (lado - (G.banda || 0)) * (dt ? l : 1); c.inc -= G.ladeira * (G.onde === "ilha" ? .88 : 1), c.rola -= G.banda; const e = G.encolhe; c.alt -= .012 * e, c.pesc += .16 * e, c.queixo = (c.queixo || 0) + .1 * e; if (G.sacode?.corpo && G.sacode.t) c.alt -= .012, c.pesc += .12;
}
function pensaFora(dt, d, anda_) { // devolve true quando já decidiu tudo
	const G = gato; if (G.sacode?.corpo && !G.pulo) { G.jq = null, G.gq = G.giro; return true; }
	if (!G.meu) { if (d < 4 && !G.viu && G.fila[0]?.jeito !== "senta") G.viu = true, G.fila = [{ vira: Math.atan2(aPe.x - G.x, aPe.z - G.z) }, { jeito: "senta", por: 6 }]; if (d > 6) G.viu = false; return false; }
	if (G.onde === "barco") { if (aPe.ligado && !bordo.fase && !trocando) { desembarcaGato(dt); return true; } return false; } if (bordo.fase && G.junto) { embarcaGato(dt); return true; } return segueEle(dt, d, anda_);
}
function adota() {
	const G = gato; G.meu = G.junto = true, G.naPorta = false, G.segue.on = false, G.fila = [{ espera: .6 }, { jeito: "senta", por: 2.5 }], patinhas.dica = 0, limpaPatinhas(); recado("O gatinho agora é seu. Ele vai com você"), sente("feliz", 3), dizTeste(), guarda();
}

// ---------- onde ele tem que estar: entra e sai junto, sem nunca ficar para trás
function poePerdido() { const G = gato, R = G.regiao; if (!R?.chaoAPe?.pronta) return false; G.onde = "ilha", G.cima = false; let [x, z, g] = cantinhoDele(); for (let r = .1, a = 0; folgaEm(x, z) < .24 && r < 3; a += 1.1, r += .03) x = cantinhoDele()[0] + sin(a) * r, z = cantinhoDele()[1] + cos(a) * r; mudaGato("ilha", x, z, g); G.fila = [{ jeito: "senta", por: 5 }]; G.posto = R, G.naPorta || espalhaPatinhas(); return true; }
function poePertoDele(lado = 1) { // do lado do pescador, no chão livre mais perto
	const G = gato; G.regiao = lar.dentro ? lar.ilha : aPe.regiao, G.onde = "ilha", G.cima = noAltoDaLoja(); const g = aPe.giro; let bom = [aPe.x, aPe.z]; for (const [a, r] of [[1.35 * lado, .75], [-1.35 * lado, .75], [2 * lado, .8], [-2 * lado, .8], [PI, .85], [.9, .9], [-.9, .9], [PI, 1.3], [1.6, 1.2], [-1.6, 1.2]]) { const x = aPe.x + sin(g + a) * r, z = aPe.z + cos(g + a) * r; if (folgaEm(x, z) > .18 && abs(mapaDoGato().alturaEm(x, z) - aPe.y) < .3) { bom = [x, z]; break; } }
	mudaGato("ilha", ...bom, g), G.fila = [{ espera: 1.2 }], G.segue.on = false, G.segue.espera = .4, rastroDele.length = 0;
}
function arrumaGato(dt) { // chamado a cada quadro, em qualquer lugar
	const G = gato, R = G.regiao ||= REGIOES.find((r) => r.chaoAPe?.porta); G.fora -= dt;
	if (!G.meu) { if (!G.naPorta && tempo.dia - G.desde >= DIA_DA_PORTA - 1 && G.pronto && R?.chaoAPe.pronta && !(rotina.A && noCarinho())) { const P = R.chaoAPe.porta; if (lar.dentro || !aPe.ligado && bordo.cais > 60 || aPe.ligado && !naVista(P.x, P.y, P.z, R.modelo) && (G.posto !== R || !naVista(G.x, G.y, G.z, R.modelo))) G.naPorta = true, G.posto = null, limpaPatinhas(), dizTeste(); }
		if (R && G.pronto && G.posto !== R) { if (!G.posto && tempo.dia - G.desde >= DIA_DA_PORTA - 1) G.naPorta = true; poePerdido(); } return; }
	if (G.junto && !G.pronto && !lar.dentro) fazGato(4); if (!G.junto || lar.dentro || !G.pronto || trocando) return; if (!aPe.ligado) { if (G.onde !== "barco") poeNoBarco(); else if (G.nave !== barco) poeNoBarco(); } else if (!foraDeCasa()) aPe.regiao.chaoAPe.pronta && poePertoDele(); else if (G.onde === "barco" && G.nave !== barco) poeNoBarco();
}
function gatoEntraEmCasa() { const G = gato; if (!G.pronto || !G.meu || !foraDeCasa()) return; const [x, z, g] = LAR.chega; mudaGato("casa", x + .75, z - .1, g); G.fila = [{ espera: G.molhado > .25 ? 2.4 : .6 }, { vai: [.6, 1.2], v: PASSO_GATO.anda }, { espera: 1.5 }]; if (G.molhado > .25) G.falta = .5; }
function gatoSaiDeCasa() { const G = gato; if (!G.pronto || !G.meu || !G.junto) return; const m = G.molhado; poePertoDele(); G.molhado = m; }
// a pergunta na porta
function perguntaSaida() { for (const [id, v] of [["bLeva", true], ["bFica", false]]) $(id).toggleAttribute("aria-current", gato.junto === v); abre("levar"), focaMenu(); }
function escolheSaida(junto) { gato.junto = junto, abre(); trocaCenario("Voltando para a ilha", async () => saiDoLar()); }

// ---------- guardar e lembrar
const gatoSalvo = () => { const G = gato; return { meu: G.meu, junto: G.junto, desde: G.desde, canto: G.canto, naPorta: G.naPorta, comeu: G.comeu, porao: G.onde === "porao" }; };
function lembraGato(g) {
	const G = gato; if (!g || typeof g !== "object") return perdeGato(); const n_ = (v, p) => Number.isFinite(v) ? v : p; Object.assign(G, { meu: g.meu === true, junto: g.junto === true, desde: floor(min(tempo.dia, n_(g.desde, tempo.dia))), canto: floor(max(0, n_(g.canto, 0))) % CANTOS_GATO.length, naPorta: g.naPorta === true, comeu: n_(g.comeu, -99) }); if (!G.meu) G.onde = "ilha", G.junto = false;
}
function perdeGato(porta) { Object.assign(gato, { meu: false, junto: false, desde: porta ? tempo.dia - DIA_DA_PORTA + 1 : tempo.dia, canto: floor(Math.random() * CANTOS_GATO.length), naPorta: false, posto: null, onde: "ilha", viu: false }); if (gato.raiz) gato.raiz.removeFromParent(); }
function testaGato() { // só na versão de teste: perdido, na porta de casa, ou com você
	const G = gato, q = G.meu ? "perdido" : tempo.dia - G.desde >= DIA_DA_PORTA - 1 ? "seu" : "porta"; if (rotina.A) return; q === "seu" ? (G.meu = true, G.junto = true, G.naPorta = false, G.onde = "ilha", limpaPatinhas(), lar.dentro ? gatoEntraEmCasa() : G.onde = "nada") : (perdeGato(q === "porta")); dizTeste(), GUARDA.falta = min(GUARDA.falta, .5);
}
const dizTeste = () => { const G = gato; $("bGato").textContent = "Gatinho: " + (G.meu ? "é seu" : tempo.dia - G.desde >= DIA_DA_PORTA - 1 ? "na porta de casa" : "perdido na ilha"); };
