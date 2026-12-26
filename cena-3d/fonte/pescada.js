// ======================================================== a pescada: a briga na linha, o peixe girando no ar com o nome, a caixa do viveiro e o que fazer com ele
// Vale igual no barco e na beira da ilha. Quanto mais pesado o peixe, mais longa a briga e mais vezes ele puxa. Ninguém perde peixe: errar só faz ele correr de novo.
const esforcoDe = (kg) => limita2(Math.log10(max(.01, kg) / .5) / 2.3, 0, 1); // 0 até meio quilo; 5 kg = quase metade; 100 kg = 1
// ---------- o peixe fisgado. Na água ele é só uma silhueta; o modelo 3D é montado aos poucos durante a briga e aparece quando ele sai
const MODELOS_NA_MEMORIA = 4, peixesProntos = new Map(), montagem = { obra: null, X: null, luz: false };
function peixeDe(info) { // devolve um lugar vazio na hora; quem enche é adiantaPeixe
	let X = peixesProntos.get(info.nome); if (X) peixesProntos.delete(info.nome); else X = { g: J.grupo(), cx: null, comp: 1, mexe() { }, cheio: false }; X.g.rotation.order = "YXZ", X.g.visible = false, peixesProntos.set(info.nome, X), X.peso = esforcoDe(info.kg), X.info = info;
	for (const [nome, Y] of peixesProntos) { if (peixesProntos.size <= MODELOS_NA_MEMORIA) break; soltaPeixe(Y), peixesProntos.delete(nome); } if (!X.cheio) montagem.obra = enchePeixe(X), montagem.X = X; return X;
}
function* enchePeixe(X) {
	const E = PEIXE3D[X.info.nome]; if (E) { yield* montaPeixe(E); const p = criaPeixe3D(E); X.g.add(p.g), E.geo.computeBoundingBox(); const bb = E.geo.boundingBox; Object.assign(X, { cx: p.cx, E, alto: bb.max.y - bb.min.y, bate: !!E.bate, mexe: (f, a, dobra = 0, bar = .3) => { p.nado[0] = f, p.nado[1] = a, p.nado[2] = dobra, p.nado[3] = bar; } }); yield; motor.initTexture?.(E.tela); }
	else { const p = criaPeixe(corpoDoPeixe(X.info)); p.g.visible = true, X.g.add(p.g), Object.assign(X, { cx: p.cx, comp: .62 * p.s, mexe: (f, a) => { p.cauda.rotation.y = 5 * a * sin(f), p.cx.rotation.y = 1.3 * a * sin(f - 1); } }); }
	yield; cena.add(X.g), X.g.visible = true, motor.compileAsync?.(X.g, camera, cena), X.g.visible = false, X.cheio = true;
}
function soltaPeixe(X) { X.g.removeFromParent(), X.E ? (X.E.geo.dispose(), X.E.tela.dispose()) : X.g.traverse((o) => o.geometry?.dispose()); } // devolve a memória da placa de vídeo
function soltaPeixes() { for (const X of peixesProntos.values()) if (X.cheio) soltaPeixe(X); peixesProntos.clear(), montagem.obra = null; } // ao entrar no porão
function adiantaPeixe(tudo) { const o = montagem; if (!o.obra) return; const fim_ = performance.now() + 2; do if (o.obra.next().done) return void (o.obra = null); while (tudo || performance.now() < fim_); }

// ---------- a silhueta na briga: comprimento de verdade e a forma de cada um [altura, largura] em relação a um peixe comum
const VULTOS = { "Peixe-espada": [.35, .3], "Agulha-preta": [.35, .4], "Cavala-wahoo": [.6, .75], "Raia-chita": [.3, 4.2], "Peixe-lua": [2, .7], "Atum-branco": [1.05, 1.25], "Bonito": [1, 1.15], "Palombeta": [1.5, .7] }, METRO = ESCALA; // METRO: um metro perto do pescador, nas medidas do mar
const sombra_ = { x: 0, z: 0, giro: 0, ver: 0, fase: 0 };
function mexeVulto(dt) {
	const p = pescaria, na = luta.on && (aPe.ligado ? vara.estado === "briga" : p.e === "puxa"), o = sombra_, X = aPe.ligado ? vara.peixe : p.peixe, b = boia.position; o.ver += ((na ? 1 : 0) - o.ver) * (1 - exp(-dt * (na ? 5 : 14))); const E_ = X && PEIXE3D[X.info.nome], tuba_ = E_?.tuba; vulto.malha.visible = o.ver > .02 && !!X && !(tuba_ && !E_.geo); if (!vulto.malha.visible) { o.x = b.x, o.z = b.z; return; }
	vulto.malha.geometry = tuba_ ? E_.geo : vulto.geo; const L = metrosDe(X.info.nome, X.info.kg) * METRO, [a, f] = VULTOS[X.info.nome] || [1, 1], dx = b.x - o.x, dz = b.z - o.z, v = dt ? Math.hypot(dx, dz) / dt : 0; o.x = b.x, o.z = b.z; if (v > .25) o.giro = volteia(o.giro + volteia(Math.atan2(-dz, dx) - o.giro) * (1 - exp(-dt * (7 - 4 * luta.e))));
	const s = luta.salto === null ? 0 : sin(PI * luta.salto / 1.05), m = vulto.malha; o.fase += dt * (5 + 2.5 * v / (.5 + L) + 8 * (luta.seg ? 1 : 0)); m.scale.set(L, L * a, L * f), m.position.set(b.x - cos(o.giro) * L * .42, b.y - .3 - .16 * L * a * (1 - .6 * s), b.z + sin(o.giro) * L * .42), m.rotation.y = o.giro, vulto.nado.set(o.fase, .16 / max(1, f), o.ver * 1.4);
}

// ---------- a briga
const luta = { on: false, fila: [], seg: null, corre: 0, vCorre: 0, salto: null, erros: 0, dur: 1, e: 0 };
function comecaLuta(kg) { // devolve quantos segundos dura, sem contar os puxões
	const L = luta, e = L.e = esforcoDe(kg), m = Math.log10(max(1, kg / 100)), n = e < .33 ? 0 : e < .58 ? 1 : e < .85 ? 2 : 3 + Math.round(1.7 * m); L.fila = Array.from({ length: n }, (_, i) => (i + .75) / (n + .6)), Object.assign(L, { on: true, seg: null, corre: 0, vCorre: 0, salto: null, erros: 0, dur: 1.7 + .5 * Math.random() + 6 * e + 3.2 * m }); return L.dur;
}
function mexeLuta(t, dt, sozinho) { // devolve quanto a briga andou neste quadro
	const L = luta; if (!L.on || !dt) return dt; const quer_ = L.seg ? 1 : 0; L.vCorre += ((quer_ - L.corre) * 26 - L.vCorre * 7) * dt, L.corre += L.vCorre * dt; if (L.salto !== null && (L.salto += dt) > 1.05) L.salto = null, jogaGotas(boia.position);
	if (L.seg) { L.seg.t += dt; if (sozinho && L.seg.t / L.seg.dur > .55) fechaPuxao(2); else if (L.seg.t >= L.seg.dur) fechaPuxao(0); return 0; }
	if (L.fila.length && t / L.dur >= L.fila[0]) L.fila.shift(), L.seg = { t: 0, dur: (1.5 + .5 * Math.random()) * folgaLinha() }, jogaGotas(boia.position), sente("esforco", 1.6); return dt;
}
function fechaPuxao(nota) { // nota 0 = deixou passar: ele corre e tenta de novo, no máximo duas vezes
	const L = luta; L.seg = null, L.salto = L.e > .3 ? 0 : null, jogaGotas(boia.position); if (nota) { voa(nota === 4 ? "Firme!" : "Segurou!", nota, boia.position), L.vCorre -= 3; return; }
	voa("Ele correu!", 0, boia.position), L.vCorre += 4; if (L.erros++ < 2) { const t = aPe.ligado ? vara.t : pescaria.t, p = min(.93, t / L.dur + .1); L.fila.unshift(p); }
}
const usaLuta = () => { const s = luta.seg; if (!s || s.t < .12) return false; fechaPuxao(notaDe(s.t / s.dur)); return true; };
// onde a boia anda durante a briga: para os lados e para a frente. e = força do peixe
const ondeBriga = (t, resta) => { const e = luta.e; return [(.75 + 1.7 * e) * sin(t * (4.6 - 2.5 * e)) * (.35 + .65 * resta) + .22 * sin(t * 9.7), luta.corre * (.7 + 1.7 * e)]; };

// ---------- o peixe no ar: salta da água, gira devagar perto da câmera e vai para a caixa (ou para a mão)
const SHOW = { sobe: .62, gira: 2.9, vai: 3.55, fim: 3.85 }, uShow = { uCorShow: { value: V3() }, uForcaShow: { value: 0 } }; let clarao;
const show = { de: V3(), no: V3(), q: 0 };
function fazClarao() { // raios macios atrás do peixe, na cor da raridade
	clarao = poe(geometria([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], [0, 1, 2, 0, 2, 3]), material(`varying vec2 vU; void main(){ vU=position.xy; vec4 p=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*p; }`, `uniform vec3 uCorShow; uniform float uForcaShow; varying vec2 vU; void main(){ float r=length(vU); if(r>1.) discard; float a=atan(vU.y,vU.x), k=pow(.5+.5*sin(a*7.+uT*.55),3.)*.55+pow(.5+.5*sin(a*11.-uT*.8+1.),4.)*.4; float f=pow(1.-r,1.6)*(.4+k)*uForcaShow; gl_FragColor=vec4(uCorShow,clamp(f,0.,.85));${FIM}}`, { depthWrite: false }, uShow), 4.95); clarao.visible = false;
}
const TAN = () => Math.tan(camera.fov * PI / 360);
function lugarDoShow(de, info, alto) { // ponto na frente da câmera, do lado de onde ele saiu. O tamanho segue o comprimento de verdade, só com a diferença um pouco menor, para a sardinha não sumir
	const v = de.clone().setY(de.y + 2).applyMatrix4(camera.matrixWorldInverse), d = limita2(-v.z * .72, 3.4, 9), h = TAN() * d, lado_ = v.z < -1 ? limita(v.x / (-v.z * TAN() * camera.aspect), .26) : 0, L = h * min((metrosDe(info.nome, info.kg) / 1.4) ** .5, 1.5 / (alto || .5), .95 * camera.aspect);
	return [V3(lado_ * h * camera.aspect, .22 * h, -d).applyMatrix4(camera.matrixWorld), L];
}
function mexeShow(t, dt) { // depois da câmera, com tudo no lugar
	const p = pescaria, V = vara, terra = aPe.ligado, X = terra ? V.peixe : p.peixe, e = terra ? V.estado : p.e; if (!clarao) fazClarao(); mexeCaixa(t, dt); clarao.visible = false; { const m = X && (e === "mostra" || e === "sacola"); if (m !== show.tela) { show.tela = m, document.body.classList.toggle("mostra", !!m); if (!m) $("cartao").classList.remove("vista"); } }
	mexeVulto(dt), mexeCompanhia(t, dt), adiantaPeixe(false); if (!X) return; X.g.visible = false;
	if (e !== "mostra" && e !== "sacola") return; if (!X.cheio) { if (!montagem.obra) montagem.obra = enchePeixe(X); adiantaPeixe(true); } if (X.g.parent !== cena) cena.add(X.g);
	const real = metrosDe(X.info.nome, X.info.kg) * METRO / X.comp, giroCam = Math.atan2(-camera.matrixWorld.elements[2], camera.matrixWorld.elements[0]), T = terra ? V.t + (e === "sacola" ? SHOW.vai : 0) : p.t, [A, L] = lugarDoShow(show.de, X.info, X.alto), sobe = suave(0, SHOW.sobe, T), vai = terra ? suave(SHOW.gira, SHOW.vai, T) : suave(SHOW.gira, SHOW.vai, T), q = X.g; q.visible = true;
	const solta_ = !!X.E?.tuba && !terra, para_ = terra ? V.noPeixe : solta_ ? V3(show.de.x, show.de.y - .5 * real * X.comp * .3, show.de.z) : bocaDaCaixa(), cheio = L / X.comp, mini = solta_ ? real : terra ? min(real, 2.4 / X.comp) : min(real, .7 / X.comp) * .8;
	q.position.lerpVectors(show.de, A, sobe), q.position.y += (1 - sobe) * sobe * 2.2 + .05 * sin(t * 2.1) * sobe * (1 - vai); if (vai) q.position.lerp(para_, vai), q.position.y += 1.5 * sin(PI * vai);
	let tam = entre(min(real, cheio), cheio, sobe); tam = entre(tam, mini, suave(0, .85, vai)); if (terra && e === "sacola") tam *= 1 - suave(0, 1, V.t / DURA.sacola) * .97; else if (!terra) tam *= 1 - suave(SHOW.vai - .05, SHOW.vai + .18, T);
	const volta_ = suave(SHOW.sobe * .7, SHOW.gira - .75, T), calma = 1 - .8 * suave(.5, 1.7, T); q.rotation.set((X.bate ? .82 : .1) * (1 - vai) + .05 * sin(t * 1.6), giroCam - .3 + 2 * PI * volta_, (1 - sobe) * 1.1 - vai * (1 - vai) * 3.2 + .05 * sin(t * 1.3)); q.scale.setScalar(max(.001, tam)); X.mexe(show.q += dt * entre(6, 22, calma), X.bate ? .01 : entre(.035, .11, calma), 0, X.bate ? entre(.1, .17, calma) : .25);
	if (solta_ && T > SHOW.vai) q.visible = false; const f = suave(.2, .8, T) * (1 - suave(SHOW.gira - .1, SHOW.gira + .3, T)); if (f > .01) clarao.visible = true, clarao.position.copy(q.position).addScaledVector(V3().subVectors(q.position, camera.position).normalize(), L * .7), clarao.scale.setScalar(L * 1.05), uShow.uForcaShow.value = f * [.5, .75, 1.05, 1.35][X.info.raro], uShow.uCorShow.value.set(...tinta(COR_RARO[X.info.raro]));
}

// ---------- a caixa do viveiro no convés: abre quando o peixe vem, balança quando ele cai dentro
const CAIXA = [{ x: -1.65, z: .02, giro: 0, propria: 1.62 }, { x: 1.72, z: -.62, giro: 0 }, { x: 1.95, z: -.7, giro: 0 }], caixa = { g: null, tampa: null, corpo: null, m: mola(), pula: mola() };
function fazCaixa() {
	const C = caixa, g = C.g = J.grupo(), c = C.corpo = J.grupo(g), m = massa(620), L = .78, A = .4, F_ = .5; m.em(0, A / 2, 0, () => { m.bloco(L, A, F_, "#f4efe0", .05); for (const y of [-.1, .07]) m.em(0, y, 0, () => m.bloco(L + .012, .035, F_ + .012, "#2f9aa8", .012)); for (const s of [-1, 1]) m.em(s * (L / 2 + .02), .05, 0, () => { m.tubo([[0, .03, -.1], [s * .05, 0, -.09], [s * .05, 0, .09], [0, .03, .1]], .014, TOM.corda, 6); }); }); m.em(0, A + .002, 0, () => m.bloco(L - .09, .012, F_ - .09, "#3fb6cf", .004)); m.em(0, A * .55, F_ / 2 + .012, () => m.recorte([[.1, 0], [.05, .045], [-.03, .035], [-.075, 0], [-.12, .04], [-.12, -.04], [-.075, 0], [-.03, -.035], [.05, -.045]], .012, "#ee7f55")); solta(c, m);
	const t = C.tampa = J.grupo(c), n = massa(621); t.position.set(0, A + .01, -F_ / 2); n.em(0, .035, F_ / 2, () => { n.bloco(L + .03, .07, F_ + .03, "#2f9aa8", .03), n.em(0, .045, 0, () => n.bloco(L * .8, .025, F_ * .62, "#4bb4bd", .012)), n.em(0, .03, F_ / 2 + .02, () => n.bloco(.12, .05, .03, TOM.latao, .01)); }); solta(t, n);
}
function mexeCaixa(t, dt) {
	const C = caixa; if (!C.g) fazCaixa(); const b = barco.boat, o = CAIXA[qual]; if (C.g.parent !== b) { b.add(C.g), C.g.scale.setScalar(1 / B.tam), C.g.position.set(o.x, pisoDoBarco(o.x, o.z) + .004, o.z), C.g.rotation.y = o.giro, C.corpo.visible = !o.propria; } // o barquinho já tem a caixa térmica dele
	const p = pescaria, tuba = ehTubarao(p.info?.nome), quer_ = !tuba && !aPe.ligado && p.e === "mostra" ? suave(SHOW.gira - .5, SHOW.gira, p.t) * (1 - suave(SHOW.vai + .04, SHOW.vai + .2, p.t)) : 0; if (!aPe.ligado && p.e === "mostra" && p.t > SHOW.vai && !p.caiu) p.caiu = true, tuba ? (jogaGotas(show.de), chegaCompanhia(p.info.tubaP, show.de), recado(`${p.info.nome} vai nadando ao lado do barco`)) : (C.pula.v = -2.4, jogaGotas(bocaDaCaixa()));
	C.tampa.rotation.x = -1.9 * max(0, molaVai(C.m, quer_, 3, .5, dt)); const s = molaVai(C.pula, 0, 3.2, .22, dt); C.corpo.scale.set(1 - .5 * s, 1 + s, 1 - .5 * s);
}
const bocaDaCaixa = () => caixa.g.localToWorld(V3(0, CAIXA[qual].propria ? .62 : .5, 0));

// ---------- o que fazer com cada um: levar para o aquário ou vender
const valeDe = (p) => max(1, p.vale || Math.round(VALE_PEIXE[p.raro])), pesca_ = { novos: 0 };
const cabeNoAquario = (p) => porteDe(p.kg) <= PLANOS[aquario.nivel].porte, vagasNoAquario = () => PLANOS[aquario.nivel].cabe - aquario.peixes.length - viveiro.filter((p) => p.marcado).length;
const botoesDoPeixe = (p, i) => { const grande = !cabeNoAquario(p), cheio = !p.marcado && vagasNoAquario() <= 0; return `<button type="button" data-aq="${i}" aria-pressed="${!!p.marcado}"${grande || cheio ? " disabled" : ""}>${grande ? "Grande demais" : cheio ? "Aquário cheio" : p.marcado ? "Vai para o aquário" : "Aquário"}</button><button type="button" class="preco" data-vende="${i}">Vender ${ICONE.moeda}${comPonto(valeDe(p))}</button>`; };
function vende(L, de) { // L: peixes que saem do viveiro
	const total = L.reduce((a, p) => a + valeDe(p), 0); if (!L.length) return 0; for (const p of L) { const i = viveiro.indexOf(p); if (i >= 0) viveiro.splice(i, 1); } bolsa.moedas += total, voaMoedas(total, de || (aPe.ligado ? aPe.gente.raiz.localToWorld(V3(.5, 1, .5)) : bocaDaCaixa())), GUARDA.falta = min(GUARDA.falta, .5); return total;
}
const soltos = () => viveiro.filter((p) => !p.marcado);
const listaDoViveiro = () => viveiro.map((p, i) => [p, i]).sort(([a], [b]) => b.raro - a.raro || b.kg - a.kg).map(([p, i]) => linhaDePeixe(p, botoesDoPeixe(p, i))).join("");
const vendeTudoTxt = () => { const L = soltos(), v = L.reduce((a, p) => a + valeDe(p), 0); return L.length ? `Vender ${L.length === viveiro.length ? "tudo" : "o resto"} ${ICONE.moeda}${comPonto(v)}` : ""; };
function pintaPesca() {
	const L = viveiro, a = vagasNoAquario(); $("peConta").textContent = L.length ? `${plural(L.length, "peixe", "peixes")} com você. ${a > 0 ? `${a === 1 ? "Cabe mais 1" : `Cabem mais ${a}`} no aquário.` : "O aquário está cheio."}` : "A caixa está vazia."; $("peLista").innerHTML = listaDoViveiro();
	const b = $("bVendeTudo"), txt = vendeTudoTxt(); b.hidden = !txt, b.innerHTML = txt, pesca_.novos = 0;
}
function mexeNaPesca(e) { // cliques nas linhas de peixe, na mochila e no painel do cais
	const b = e.target.closest("[data-aq],[data-vende],[data-vendetudo]"); if (!b || b.disabled) return; const d = b.dataset, p = painelAberto(), onde = p ? botoesDe(p).indexOf(b) : 0;
	if (d.aq !== undefined) viveiro[+d.aq].marcado = !viveiro[+d.aq].marcado; else if (d.vende !== undefined) vende([viveiro[+d.vende]]); else recado(`Vendido por ${moedasTxt(vende(soltos()))}`);
	GUARDA.falta = min(GUARDA.falta, .5), p === "pesca" && pintaPesca(), mostraMochila(); if (mando.usou === "controle" && p) { const l = botoesDe(p); foca(l[min(l.length - 1, max(0, onde))]); }
}
function chegouComPeixe() { if (pesca_.novos && soltos().length && !painelAberto()) abre("pesca"), focaMenu(); } // acabou de pisar no cais
function levaProAquario() { // desceu para o porão: os escolhidos vão para a água
	const L = viveiro.filter((p) => p.marcado && cabeNoAquario(p)).slice(0, PLANOS[aquario.nivel].cabe - aquario.peixes.length); if (!L.length) return; for (const p of L) viveiro.splice(viveiro.indexOf(p), 1), p.marcado = false, aquario.peixes.push({ info: p }); pesca_.aviso = L.length === 1 ? `${L[0].nome} foi para o aquário` : `${L.length} peixes foram para o aquário`, GUARDA.falta = min(GUARDA.falta, .5);
}
