// ======================================================== vasos em volta da casa: plantar, regar, ver crescer com os dias e florir
// Tudo calmo: a semente é de graça, a chuva rega os que estão ao tempo, e sem água a planta só para de crescer e murcha um pouco. Nenhuma morre.
const REGA = 26, FLORESCE = [0, 10, 30, 56, 80], SEDE = 16; // horas do jogo: quanto dura uma rega; quando vira broto, folhas, botões e flor (crescendo só com água); com menos água que isto já dá para regar
const TAM_VASO = 1.2, VASOS = [[1.62, 4.36, 0, 0], [-1.62, 4.36, 0, 2], [3.02, 4.42, 0, 1], [-3.02, 4.42, 0, 3], [-1.5, 2.55, 1, 1], [3.02, 3.42, 1, 0], [-4.02, -.38, 0, 0], [-4.02, -1.36, 0, 1]] // medidas da casa: x, z, se fica na varanda, e a pintura
	.map(([u, v, varanda, estilo], i) => ({ i, u, v, varanda, estilo, planta: null, cresceu: 0, agua: 0, seca: 0, murcha: 0, terra: 0, tam: 1, x: 0, y: 0, z: 0 }));
const COMECO = [["margarida", 34, 10], null, ["girassol", 60, 12], null, ["hortensia", 90, 20], ["geranio", 90, 20], null, null], jardim = { visto: null, regiao: null, regador: null, semente: null };
const comecaVasos = () => VASOS.forEach((V, i) => { const c = COMECO[i]; Object.assign(V, { planta: c ? c[0] : null, cresceu: c ? c[1] : 0, agua: c ? c[2] : 0, seca: 0 }); }); comecaVasos();
const etapaDe = (V) => { let e = 0; while (e < 4 && V.cresceu >= FLORESCE[e + 1]) e++; return e; }, murchaDe = (V) => V.planta ? suave(5, 34, V.seca) : 0;

const peleVaso = (() => { const u = peleCapricho.uniforms; peleCapricho.uniforms = {}; const p = peleCapricho.clone(); peleCapricho.uniforms = u; return p; })(); peleVaso.uniforms = { ...U, uVaso: { value: [0, 0, 0, 1] } }; // murcha, terra molhada, balanço próprio, tamanho da planta
{ const troca = (s, ...l) => l.reduce((a, [x, y]) => { if (!a.includes(x)) throw Error("vaso: " + x); return a.replace(x, y); }, s), T_ = TERRA_VASO.toFixed(3);
	peleVaso.vertexShader = troca(peleCapricho.vertexShader, ["uniform float uEspelho;", "uniform float uEspelho; uniform vec4 uVaso;"], ["vec4 p=modelMatrix*vec4(position,1.);", `vec3 q0=position; if(aMais.z>.25&&aMais.z<.75){ vec3 b=vec3(0.,${T_},0.); q0=b+(q0-b)*uVaso.w; float h=max(0.,q0.y-${T_}), r2=dot(q0.xz,q0.xz); q0.y-=uVaso.x*(.2*h+1.5*r2*smoothstep(0.,.12,h)); q0.xz*=1.+.22*uVaso.x*h; } vec4 p=modelMatrix*vec4(q0,1.);`], ["sin(uT*1.5+", "sin(uVaso.z+uT*1.5+"], ["cos(uT*1.7+", "cos(uVaso.z+uT*1.7+"]);
	peleVaso.fragmentShader = troca(peleCapricho.fragmentShader, ["varying vec3 vP,vN,vCor,vM;", "varying vec3 vP,vN,vCor,vM; uniform vec4 uVaso;"], ["vec3 vc=vCor;", "vec3 vc=vCor; if(vM.z>.75) vc*=mix(vec3(1.),vec3(.5,.46,.46),uVaso.y); else if(vM.z>.25) vc=mix(vc,mix(vc,vec3(dot(vc,vec3(.35,.5,.15))),.35)*vec3(1.16,.98,.66),uVaso.x*.85);"]); }

function vesteVaso(V) { // refaz o desenho quando a planta muda de etapa
	const e = V.planta ? etapaDe(V) : -1, chave = V.planta + e; if (V.chave === chave || !V.malha) return false; const m = massa(300 + V.i); vasoLiso(m, V.estilo), terraVaso(m); if (e >= 0) m.em(0, TERRA_VASO, 0, () => m.cola(pecaPlanta(V.planta, e, V.i % 4)), { ry: V.i * 1.9 });
	V.malha.geometry.dispose(), V.malha.geometry = m.geo(), V.chave = chave; return true;
}
// chamado por montaDePerto, com a casa já de pé
function poeVasos(R, g, H, noCasa, giro) {
	jardim.regiao = R; for (const V of VASOS) { [V.x, V.z] = noCasa(V.u, V.v); V.y = V.varanda ? 1.845 : min(H(V.x, V.z), H(V.x + .15, V.z), H(V.x - .15, V.z), H(V.x, V.z + .15), H(V.x, V.z - .15)) - .006; V.coberto = null; const q = V.malha = poe(new J.BufferGeometry(), peleVaso, 2.52, g); q.layers.enable(1), q.position.set(V.x, V.y, V.z), q.rotation.y = giro, q.scale.setScalar(TAM_VASO);
		q.onBeforeRender = (_, __, ___, ____, mat) => { if (mat !== peleVaso) return; const u = mat.uniforms.uVaso.value; u[0] = V.murcha, u[1] = V.terra, u[2] = V.i * 2.3, u[3] = V.tam, mat.uniformsNeedUpdate = true; }; V.chave = null, V.murcha = murchaDe(V), V.terra = suave(0, 5, V.agua), V.tam = tamDe(V), vesteVaso(V); R.chaoAPe.troncos.push([V.x, V.z, .235 * TAM_VASO]); }
}
const tamDe = (V) => { const e = etapaDe(V), a = FLORESCE[e], b = FLORESCE[e + 1] ?? a + 40; return entre(.86, 1, min(1, (V.cresceu - a) / (b - a))); }; // dentro da mesma etapa ela ainda cresce um pouco

function correHoras(V, h) { // h horas do jogo passaram para este vaso
	if (!V.planta) { V.agua = max(0, V.agua - h); return; } const com = min(h, V.agua), antes_ = etapaDe(V); V.agua -= com, V.cresceu = min(200, V.cresceu + com), V.seca = V.agua > 0 ? 0 : V.seca + h - com; if (etapaDe(V) === 4 && antes_ < 4) V.abriu = true;
}
function mexeVasos(t, dt) {
	const J_ = jardim, agora = horaTotal(), h = J_.visto === null ? 0 : max(0, min(72, agora - J_.visto)); J_.visto = agora; if (rotina.A?.faz !== "vaso") guardaFerramentas(); const M = J_.regiao?.chaoAPe.mapa, chove = tempo.chuva > .25;
	for (const V of VASOS) { if (h) correHoras(V, h); if (M) V.coberto ??= !!M.cobertoEm(V.x, V.z); if (chove && !V.varanda && !V.coberto && V.agua < REGA - 1) V.agua = min(REGA, V.agua + dt * 3), V.seca = 0;
		if (!V.malha) continue; const l = 1 - exp(-dt * 2.2); V.murcha += (murchaDe(V) - V.murcha) * l, V.terra += (suave(0, 5, V.agua) - V.terra) * l; if (vesteVaso(V)) V.tam = .55; V.tam += (tamDe(V) - V.tam) * (1 - exp(-dt * 3.4));
		if (V.abriu && aPe.ligado && !lar.dentro && !rotina.A && Math.hypot(V.x - aPe.x, V.z - aPe.z) < 3) V.abriu = false, recado(ESPECIES[V.planta].nome + " em flor!"), sente("feliz", 2.6); }
}
const adiantaPlantas = () => { for (const V of VASOS) if (V.planta) V.agua = max(V.agua, 24.5), correHoras(V, 24), V.seca = 0; recado("Um dia passou para as plantas"); }; // só na versão de teste

// ---------- o convite: em cima do vaso mais perto
function vasoPerto() {
	if (lar.dentro || !aPe.mapa || aPe.regiao !== jardim.regiao || aPe.ar || aPe.senta || rotina.A || bordo.fase || painelAberto() || varaOcupa()) return null; let bom = null;
	for (const V of VASOS) { const dx = V.x - aPe.x, dz = V.z - aPe.z, longe = Math.hypot(dx, dz), vira = abs(volteia(Math.atan2(dx, dz) - aPe.giro)), d = longe - (vira < .5 ? .28 : 0); if (longe > 1.12 || abs(V.y - aPe.y) > .5 || V.varanda !== +(aPe.mapa.altoDoPiso(aPe.x, aPe.z) > 1.8) || vira > 1.15 || bom && bom.d < d) continue; const txt = !V.planta ? "Plantar" : V.agua < SEDE ? "Regar" : etapaDe(V) === 4 ? "Trocar a planta" : null; if (txt) bom = { vaso: V, d, txt, marca: [V.x, V.y + .62 + (V.planta ? [0, .06, .2, .4, .46][etapaDe(V)] * (V.planta === "girassol" ? 1.9 : 1) : 0), V.z] }; }
	return bom;
}
function cuidaDoVaso(P) { const V = P.vaso; if (P.txt === "Regar") return comecaTrato(V, "rega"); jardim.escolhe = V, abre("sementes"), focaMenu(); }
const iconeFlor = (k_) => { const E = ESPECIES[k_], c = E.cor, p = (n_, f) => Array.from({ length: n_ }, (_, i) => f(i * 360 / n_)).join(""), f = '<path d="M24 46V27" stroke="#6fae62" stroke-width="3.4" stroke-linecap="round"/><path d="M24 41c-8 1-12-3-13-8 7-1 12 2 13 8Zm0-3c7 0 11-3 12-8-7 0-11 3-12 8Z" fill="#86c26f"/>', petala = (rx, ry, d, cor_ = c) => (a) => `<ellipse cx="24" cy="${20 - d}" rx="${rx}" ry="${ry}" fill="${cor_}" stroke="#14324a22" transform="rotate(${a} 24 20)"/>`;
	const D = { geranio: () => [[24, 13], [16, 19], [32, 19], [24, 23]].map(([x, y]) => p(5, (a) => `<circle cx="${x}" cy="${y - 3.6}" r="3.4" fill="${c}" stroke="#a8433a44" stroke-width=".7" transform="rotate(${a} ${x} ${y})"/>`) + `<circle cx="${x}" cy="${y}" r="1.7" fill="#fff0c4"/>`).join(""), margarida: () => p(12, petala(2.9, 7.4, 8.6)) + '<circle cx="24" cy="20" r="5" fill="#f4b93c"/>', girassol: () => p(14, petala(3.1, 7.4, 9.8)) + '<circle cx="24" cy="20" r="7" fill="#7a4a2e"/><circle cx="24" cy="20" r="3.4" fill="#9a5f33"/>',
		lavanda: () => [[-9, 24], [0, 24], [9, 24]].map(([x, y], j) => Array.from({ length: 6 }, (_, i) => `<ellipse cx="${24 + x * (1 + i * .05)}" cy="${y - i * 3.5 - (j === 1 ? 3 : 0)}" rx="${4.4 - i * .5}" ry="2.5" fill="${E.cores[(i + j) % 2]}"/>`).join("")).join(""), hortensia: () => Array.from({ length: 19 }, (_, i) => { const a = i * OURO, r = 3.1 * sqrt(i); return `<g transform="translate(${(24 + cos(a) * r).toFixed(1)} ${(18 + sin(a) * r * .84).toFixed(1)}) rotate(${i * 31})">${[0, 90, 180, 270].map((q) => `<ellipse cy="-2.1" rx="1.8" ry="2.4" fill="${E.cores[i % 3]}" stroke="#2d4a8a33" stroke-width=".5" transform="rotate(${q})"/>`).join("")}<circle r=".9" fill="#fdf6d8"/></g>`; }).join(""), tulipa: () => `<path d="M14 10c0 13 4 18 10 18s10-5 10-18l-5 5-5-7-5 7Z" fill="${c}" stroke="#14324a22"/><path d="M24 8c-5 7-5 15 0 20 5-5 5-13 0-20Z" fill="#fff" opacity=".25"/>` };
	return `<svg viewBox="4 0 40 48" aria-hidden="true">${f}${D[k_]()}</svg>`; };
function pintaSementes() { const V = jardim.escolhe, atual = V?.planta; $("seTitulo").textContent = atual ? "Trocar a planta" : "O que vamos plantar?", $("seTxt").textContent = atual ? "A nova semente entra no lugar da que está no vaso." : "Regue uma vez por dia. Ela floresce em poucos dias."; $("seLista").innerHTML = TIPOS_PLANTA.map((k_, i) => `<button type="button" data-semente="${k_}"${i ? "" : " aria-current"}><i>${iconeFlor(k_)}</i>${ESPECIES[k_].nome}</button>`).join(""); }
function escolheSemente(e) { const b = e.target.closest("[data-semente]"), V = jardim.escolhe; if (!b || !V) return; abre(), jardim.escolhe = null, comecaTrato(V, "planta", b.dataset.semente); }

// ---------- o que ele faz: anda até o lugar, vira para o vaso e trabalha com as mãos
function lugarDoVaso(V) { const M = aPe.mapa, a0 = Math.atan2(aPe.x - V.x, aPe.z - V.z); for (let i = 0; i < 64; i++) { const a = a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .1; for (let d = .6; d < .84; d += .03) { const x = V.x + sin(a) * d, z = V.z + cos(a) * d; if (cabe(M, x, z, aPe.y) && abs(M.alturaEm(x, z) - aPe.y) < .3 && abs(M.alturaEm(x, z) - V.y) < .46) return { x, z }; } } return null; }
const TRATO = { rega: 3.5, planta: 4.5 };
function comecaTrato(V, oque, tipo) {
	const S = lugarDoVaso(V); if (!S) return recado("Aqui não dá para chegar perto do vaso"); if (vara.estado === "segura") muda("guarda"); corpo.gesto = null; rotina.A = { faz: "vaso", oque, V, tipo, S, mao: 1, t: 0, f: 0, fase: "vai", em: V3(V.x, V.y, V.z), anda: andaNoVaso, pose: poseNoVaso };
}
function andaNoVaso(c, dt) {
	const A = rotina.A, V = A.V, x = A.S.x - aPe.x, z = A.S.z - aPe.z, d = Math.hypot(x, z), forca = Math.hypot(c.x, c.y), alvo_ = Math.atan2(V.x - aPe.x, V.z - aPe.z); aPe.querPular = 0; A.f += dt * (A.feito && forca > .5 ? 2 : 1);
	if (A.fase === "vai") { if (forca > .5 && A.f > .25 || A.f > 5) { rotina.A = null; return; } if (d > .05) { const v = min(1, .25 + d * 2.4) / d; return caminha(x * v, z * v, false, dt); } }
	caminha(0, 0, false, dt), aPe.giro = volteia(aPe.giro + limita(volteia(alvo_ - aPe.giro) * (1 - exp(-dt * 12)), dt * 8));
	if (A.fase === "vai") { if (abs(volteia(alvo_ - aPe.giro)) < .1 && aPe.ritmo < .2) A.fase = "faz", A.f = 0; return; }
	if (!c.ox && !c.oy) { const r = volteia(aPe.az - aPe.giro - PI), q = .85; if (abs(r) < q) aPe.az = volteia(aPe.az + (r < 0 ? -1 : 1) * (q - abs(r)) * (1 - exp(-dt * 1.6))); } // a câmera passeia de leve para o lado, para ver o vaso
	if (A.f > TRATO[A.oque]) rotina.A = null;
}
const daqui = (l, h, f) => { const s = sin(aPe.giro), c = cos(aPe.giro); return V3(aPe.x + s * f + c * l, aPe.y + h, aPe.z + c * f - s * l); }; // l para o lado, h para cima, f para a frente
function moldaRegador(m) { // a alça fica na origem e o bico aponta para +z
	const c = TOM.porta, b = TOM.porta2; m.torno([[.001, -.3], [.098, -.3], [.104, -.288], [.1, -.27], [.084, -.12], [.088, -.105], [.08, -.095], [.066, -.1], [.066, -.11]], c, 20); m.torno([[.001, -.118], [.066, -.112]], "#7cc4d6", 16); m.em(0, -.2, 0, () => m.em(0, 0, 0, () => m.aro(.0955, .006, TOM.cal, { n: 24, lados: 5 }), { rx: PI / 2 }));
	m.tubo([[0, -.235, .085], [0, -.2, .15], [0, -.12, .215], [0, -.045, .262]], (t) => .021 - .006 * t, b, 9); m.em(0, -.03, .272, () => m.torno([[.014, -.012], [.036, .016], [.034, .022], [.001, .026]], TOM.latao, 14), { rx: .95 }); m.tubo([[0, -.12, .078], [0, -.03, .062], [0, 0, 0], [0, -.03, -.07], [0, -.12, -.112], [0, -.21, -.098]], .0125, b, 8);
}
function moldaPacote(m, cor) { m.bloco(.078, .104, .012, "#f6ecd2", .005, { q: 0 }), m.em(0, .046, 0, () => m.bloco(.08, .018, .014, TOM.porta2, .004, { q: 0 })), m.em(0, -.008, .007, () => { for (let k = 0; k < 6; k++) m.em(sin(k * 1.047) * .016, cos(k * 1.047) * .016, 0, () => m.bola(.0115, .0115, .003, cor, { n: 6, q: 0 })); m.bola(.0085, .0085, .005, "#f4b93c", { n: 6, q: 0 }); }); }
const naMao = (g) => { const pai = aPe.gente.raiz.parent; if (g.parent !== pai) pai.add(g); aPe.gente.raiz.updateWorldMatrix(true, true); g.position.copy(pai.worldToLocal(aPe.gente.bracos[1][1].localToWorld(V3(0, -.36, .13)))); };
function pinga(x, y, z, vx, vy, vz, tam, t) { const D = gotas.malha.dados, q = gotas.i * 4, pai = aPe.gente.raiz.parent; if (gotas.malha.parent !== pai) pai.add(gotas.malha); gotas.malha.visible = true; D.aOnde.array.set([x, y, z, t], q), D.aVai.array.set([vx, vy, vz, tam], q), gotas.i = (gotas.i + 1) % GOTAS, D.aOnde.needsUpdate = D.aVai.needsUpdate = true; }
function guardaFerramentas() { for (const k_ of ["regador", "semente"]) if (jardim[k_]) jardim[k_].visible = false; }
function poseNoVaso(t, dt) {
	const A = rotina.A, V = A.V, B_ = aPe.gente, f = A.f, J_ = jardim; if (A.fase === "vai") return; const T_ = B_.tronco, no = (p) => T_.worldToLocal(B_.raiz.parent.localToWorld(p)), bolso = daqui(-.27, .56, -.16), meio = V3(V.x, V.y + .37 * TAM_VASO, V.z), dist = Math.hypot(V.x - aPe.x, V.z - aPe.z);
	if (A.oque === "rega") {
		const vai = suave(.42, 1.05, f) * (1 - suave(2.75, 3.25, f)), w = suave(0, .32, f) * (1 - suave(3.2, 3.5, f)), vira = suave(.95, 1.3, f) * (1 - suave(2.45, 2.75, f)), roda_ = f * 3.1, alto = V.y - aPe.y + .37 * TAM_VASO, mao = bolso.lerp(daqui(-.31 + .03 * sin(roda_) * vira, alto + .37 + .012 * cos(roda_ * 1.3) * vira, dist - .25 + .025 * cos(roda_) * vira), vai); mao.y += .1 * sin(PI * vai) * (1 - vira);
		T_.rotation.x += .3 * vai, T_.rotation.y += .22 * vai, B_.cabeca.rotation.x += .12 * vai, B_.cabeca.rotation.y -= .2 * vai, B_.raiz.updateWorldMatrix(true, true), levaMao(B_.bracos[1], no(mao), V3(-1, -.7, -.5), w, .34);
		J_.regador ??= (() => { const g = J.grupo(), m = massa(610); moldaRegador(m), solta(g, m); return g; })(); const g = J_.regador, s = suave(.24, .44, f) * (1 - suave(3.04, 3.24, f)); g.visible = s > .02; naMao(g), g.scale.setScalar(max(.001, s)), g.rotation.set(.1 + .72 * vira, aPe.giro - .1 + .66 * vai, .04 * sin(roda_) * vira, "YXZ"); g.updateMatrixWorld(true);
		if (dt && vira > .75) { A.resto = (A.resto || 0) + dt * 95; const o = B_.raiz.parent.worldToLocal(g.localToWorld(V3(0, -.02, .29))), sn = sin(aPe.giro), cs = cos(aPe.giro); while (A.resto > 1) { A.resto--; const l = sorteia(-.17, .17), v = sorteia(.38, .8); pinga(o.x + cs * l * .13, o.y, o.z - sn * l * .13, sn * v + cs * l, sorteia(-.35, .1), cs * v - sn * l, -sorteia(.017, .031), t - Math.random() * dt); } }
		if (f > 1.35 && !A.feito) { A.feito = true; const nova = V.agua <= 0 && V.murcha > .3; V.agua = REGA, V.seca = 0, sente("feliz", 2.2), recado(etapaDe(V) === 4 ? nova ? "Já está se animando" : "Regada" : "Regada. Ela cresce até amanhã"), GUARDA.falta = min(GUARDA.falta, .5); } return;
	}
	// plantar: ajoelha, abre um buraquinho, busca o pacote, deixa cair a semente e ajeita a terra
	const w = suave(0, .6, f) * (1 - suave(3.85, 4.45, f)), cova = suave(.45, .8, f) * (1 - suave(1.35, 1.65, f)), pac = suave(1.85, 2.2, f) * (1 - suave(2.75, 3, f)), tapa = suave(2.95, 3.15, f) * (1 - suave(3.7, 3.95, f)), s = sin(aPe.giro), c = cos(aPe.giro), p = bolso.clone(); p.lerp(V3(meio.x + c * .03 * sin(f * 11), meio.y - .01 + .02 * sin(f * 11 + 1), meio.z - s * .03 * sin(f * 11)), cova);
	p.lerp(V3(meio.x - c * .03, meio.y + .1 + .012 * sin(f * 26) * pac, meio.z + s * .03), pac), p.lerp(V3(meio.x + c * .04 * sin(f * 5), meio.y - .005 + .05 * max(0, sin(f * 16)), meio.z - s * .04 * sin(f * 5)), tapa);
	ajoelha(B_, w); T_.rotation.x += .52 * w, B_.cabeca.rotation.x -= .16 * w, B_.raiz.updateWorldMatrix(true, true), levaMao(B_.bracos[1], no(p), V3(-1, .1, -.3), suave(.15, .5, f) * (1 - suave(3.9, 4.3, f)), .32); if (!rotina.item) levaMao(B_.bracos[0], V3(.27, .22, .44), V3(1, .1, -.5), w * .9);
	if (J_.semente?.tipo !== A.tipo) { J_.semente?.removeFromParent(); const g = J_.semente = J.grupo(), m = massa(611); moldaPacote(m, ESPECIES[A.tipo].cor), solta(g, m), g.tipo = A.tipo; } const g = J_.semente, e = suave(1.62, 1.82, f) * (1 - suave(2.95, 3.1, f)); g.visible = e > .02; naMao(g), g.scale.setScalar(max(.001, e * 1.55)), g.rotation.set(-1.9 * pac, aPe.giro + PI, .12, "YXZ"); g.position.add(V3(s * .075 * pac, entre(.09, -.035, pac), c * .075 * pac));
	if (f > 1 && !A.limpou) { A.limpou = true; if (V.planta) V.planta = null, V.cresceu = 0, vesteVaso(V); } if (f > 3.3 && !A.feito) { A.feito = true, Object.assign(V, { planta: A.tipo, cresceu: 0, seca: 0, murcha: 0 }), sente("feliz", 2.6), recado(V.agua < SEDE ? "Semente na terra. Agora é só regar" : "Semente na terra"), GUARDA.falta = min(GUARDA.falta, .5); }
}

// ---------- guardar
const vasosSalvos = () => VASOS.map((V) => [V.planta || 0, V.cresceu, V.agua, V.seca].map((v) => typeof v === "number" ? Math.round(v * 100) / 100 : v));
function lembraVasos(g) { if (!Array.isArray(g)) return; const n_ = (v, m) => Number.isFinite(v) ? min(m, max(0, v)) : 0; VASOS.forEach((V, i) => { const q = g[i]; if (!Array.isArray(q)) return; Object.assign(V, { planta: TIPOS_PLANTA.includes(q[0]) ? q[0] : null, cresceu: n_(q[1], 200), agua: n_(q[2], REGA), seca: n_(q[3], 1e4), abriu: false }); }); }
