// ======================================================== frota: os barcos comprados que não estão em uso ficam amarrados na enseada, e os retratos deles na loja
// Cada um fica numa boia, depois da ponta do cais, perto da areia e fora do caminho. São modelos parados, com um balanço leve, e contam como obstáculo (lonjura e alturaSolida).
const AMARRAS = [[-17, -4], [-29, -13]]; // [ao longo do cais, para fora], nas medidas da ilha. O menor fica mais perto
const frota = { chave: "", R: null, L: [] };
function montaBarco(i, casco, pai) { // um barco inteiro, com a proa e a porta já arrumadas, sem mexer no que ele está usando
	const antes_ = [barco, qual, B]; qual = i, B = BARCOS[i]; try { return constroiBarco(casco, pai); } finally { [barco, qual, B] = antes_; }
}
function constroiBarco(casco, pai) { // usa qual e B
	barco = J.criarBarco({ ...B.tipo, hull: casco }), pai.add(barco.boat), barco.lanche = ["coffee-mug", "galley-coffee", "galley-apple"].map((q) => barco.boat.getObjectByName(q)).filter(Boolean), barco.homem = barco.boat.getObjectByName("fisher-head").parent, barco.varaDele = barco.boat.getObjectByName("fisher-forearm").parent.children.find((o) => !o.isMesh && !o.name);
	barco.boat.scale.setScalar(B.tam); if (qual) barco.homem.scale.setScalar(1 / B.tam), arrumaConves(), arrumaPorta(); else barco.piso = null; barco.boat.traverse((o) => { if (o.isMesh) o.renderOrder = 5, o.frustumCulled = false, o.layers.enable(1); }); escondeGuia(); return barco;
}
function boiaDeAmarrar(pai, b) { // boia vermelha e branca com a corda que vem da proa
	const m = massa(451), px = b.meia[0] + 2.1, y = 1.0 * b.tam; m.em(px, .12, 0, () => { m.torno([[.001, -.34], [.3, -.26], [.42, 0], [.3, .27], [.12, .36], [.001, .37]], "#d9483c", 16), m.torno([[.424, -.06], [.43, 0], [.41, .1]], "#fff4dc", 16), m.em(0, .44, 0, () => m.aro(.09, .025, TOM.ferro, { n: 10, lados: 5 })); }); m.tubo([[px - .05, .5, 0], [px - .7, .42, .03], [b.meia[0] * .93 + .5, y * .62, .04], [b.meia[0] * .93, y, 0]], .032, TOM.corda, 5); return solta(pai, m);
}
const ondeFica = () => REGIOES.find((R) => R.modelo && R.chaoAPe?.vaga);
function arrumaFrota() {
	const F = frota, R = ondeFica(); if (!R) return; const L = [0, 1, 2].filter((i) => bolsa.barcos[i] && i !== qual), chave = L.join() + "|" + bolsa.casco; if (chave === F.chave && F.R === R) return; F.chave = chave, F.R = R;
	for (const f of F.L) f.g.traverse((o) => o.geometry?.dispose()), f.g.removeFromParent(); const A = R.chaoAPe.vaga, e = R.modelo.scale.x, giro = A.giro + PI / 4; R.grupo.updateWorldMatrix(true, true); const inv = R.grupo.matrixWorld.clone().invert().multiply(R.modelo.matrixWorld);
	F.L = L.map((i, n_) => { const g = J.grupo(R.modelo), [a, b] = AMARRAS[n_], [x, z] = A.lado(b, a), B_ = BARCOS[i]; g.position.set(x, 0, z), g.rotation.y = giro, g.scale.setScalar(1 / e), R.modelo.updateWorldMatrix(true, true); const j = J.grupo(g); montaBarco(i, bolsa.casco, j), boiaDeAmarrar(g, B_);
		const p = V3(x + cos(giro) * B_.centro / e, 0, z - sin(giro) * B_.centro / e).applyMatrix4(inv), q = V3(x + cos(giro) * 9, 0, z - sin(giro) * 9).applyMatrix4(inv).sub(V3(x, 0, z).applyMatrix4(inv)).normalize(); return { i, g, j, u: p.x, w: p.z, fx: q.x, fz: q.z, l: B_.meia[0] - B_.meia[1], r: B_.meia[1], alto: i ? 4 * B_.tam : 1.5 }; });
}
// distância até o barco amarrado mais perto, com s e l contados como em raso.js
function atePartida(R, s, l) { let d = 1e9; if (frota.R !== R) return d; for (const f of frota.L) { const x = s - f.u, z = l - f.w, a = limita(x * f.fx + z * f.fz, f.l); d = min(d, Math.hypot(x - f.fx * a, z - f.fz * a) - f.r); } return d; }
function alturaDaFrota(R, s, l) { if (frota.R !== R) return -9; let h = -9; for (const f of frota.L) { const x = s - f.u, z = l - f.w, a = limita(x * f.fx + z * f.fz, f.l); if (Math.hypot(x - f.fx * a, z - f.fz * a) < f.r + .6) h = max(h, f.alto); } return h; }
function mexeFrota(t) { arrumaFrota(); const F = frota, R = F.R; if (!R || !R.grupo.visible) return; const e = R.modelo.scale.x; for (const f of F.L) { const p = V3().setFromMatrixPosition(f.g.matrixWorld), longe = Math.hypot(p.x, p.z) > 420; f.g.visible = !longe; if (longe) continue; f.g.position.y = (.55 * altura(p.x, p.z) - .13 - (p.y - f.g.position.y * e)) / e; f.j.rotation.set(.02 * sin(t * .9 + f.i * 2) + .05 * tempo.agitado * sin(t * 1.3 + f.i), .03 * sin(t * .21 + f.i), .014 * sin(t * .7 + f.i * 3)); } }

// ---------- retrato: o barco numa aguinha azul, para os cartões da loja. Feito uma vez e guardado
const retratos = { L: new Map(), cena: null, fila: [], cam: null };
function tiraRetrato(i, casco) {
	const r = retratos; if (!r.cena) { r.cena = new J.Scene(), r.cam = new J.PerspectiveCamera(24, 1.6, .5, 200), r.neg = alvo(640, 400, { colorSpace: "srgb", samples: 4 }), r.papel = alvo(320, 200, { depthBuffer: false }); const q = poe(new J.PlaneGeometry(400, 400), material(`varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`, `varying vec3 vP; void main(){ float d=length(vP.xz), o=smoothstep(.55,.62,ruido(vP.xz*vec2(.22,.6)+3.)); vec3 c=mix(${hex("#1fa3ae")},${hex("#0d6f8a")},smoothstep(6.,60.,d))+o*.05; gl_FragColor=vec4(c,1.);${FIM}}`, { blending: 0 }), 1, r.cena); q.rotation.x = -PI / 2, q.position.y = .12; }
	const g = J.grupo(r.cena), b = BARCOS[i]; montaBarco(i, casco, g); r.cena.updateMatrixWorld(true); const D = (b.meia[0] * 1.2 + .5) / Math.tan(12 * GRAU) / 1.6, y = b.tam * (i ? 1.45 : .8), c = r.cam; c.position.set(b.centro + D * .42, y + D * .2, D * .9), c.lookAt(b.centro + (i ? 0 : .1), y, 0), c.updateMatrixWorld();
	const troca = { uEscuro: 0, uForcaLamp: 0, uNevoa: 0, uSombraOn: 0, uOclusao: 0, uMolhado: 0, uAguaLuz: [0, 0, 0, 0] }, volta_ = {}; for (const k_ in troca) if (U[k_]) volta_[k_] = U[k_].value, U[k_].value = troca[k_]; const guarda3 = [U.uCam.value.clone(), U.uLuz.value.clone(), U.uHora.value.clone?.(), U.uSol.value.clone?.()]; U.uCam.value.copy(c.position), U.uLuz.value.set(.5, .72, .48).normalize(), guarda3[2] && U.uHora.value.set(.5, 0, 0); const ac = motor.autoClear;
	motor.setClearColor(0xa8dfe2, 1), motor.setRenderTarget(r.neg), motor.clear(), motor.render(r.cena, c), roda1(pRevela, r.neg.texture, r.papel, 640, 400); const px = new Uint8Array(320 * 200 * 4); motor.readRenderTargetPixels(r.papel, 0, 0, 320, 200, px), motor.setRenderTarget(null), motor.autoClear = ac; for (const k_ in volta_) U[k_].value = volta_[k_]; U.uCam.value.copy(guarda3[0]), U.uLuz.value.copy(guarda3[1]), guarda3[2] && U.uHora.value.copy(guarda3[2]);
	g.traverse((o) => o.geometry?.dispose()), r.cena.remove(g); const e = document.createElement("canvas"), d = e.getContext("2d"); e.width = 320, e.height = 200; const im = d.createImageData(320, 200); for (let l = 0; l < 200; l++) im.data.set(px.subarray((199 - l) * 1280, (200 - l) * 1280), l * 1280); d.putImageData(im, 0, 0); return e.toDataURL("image/jpeg", .88);
}
// devolve a imagem se já existe; senão entra na fila, uma por vez, e aparece no cartão quando fica pronta
function retrato(i, casco) { const r = retratos, k_ = i + "-" + casco; if (r.L.has(k_)) return r.L.get(k_); if (!r.fila.includes(k_)) { r.fila.push(k_); if (r.fila.length === 1) setTimeout(proximoRetrato, 60); } return ""; }
function proximoRetrato() { const r = retratos, k_ = r.fila[0]; if (!k_) return; const url = tiraRetrato(...k_.split("-").map(Number)); r.L.set(k_, url), r.fila.shift(); for (const e of document.querySelectorAll(`[data-retrato="${k_}"]`)) e.style.backgroundImage = `url(${url})`; if (r.fila.length) setTimeout(proximoRetrato, 40); }
