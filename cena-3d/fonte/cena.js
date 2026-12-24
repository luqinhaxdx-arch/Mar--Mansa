// ======================================================== câmera em volta do barco
const num = (k, p) => pedido.has(k) ? +pedido.get(k) : p;
const NORMAL = { az: 0, el: .085, dist: 24 };

const quer = { az: num("az", 0) * PI / 180, el: pedido.has("el") ? num("el") * PI / 180 : NORMAL.el, dist: num("dist", NORMAL.dist) }, cam = { ...quer };
let girar = pedido.has("girar"), olhou = { ha: 99 };
const LIM = { el: [.035, 1.36], dist: [7, 60] };
const prende = () => { quer.el = min(LIM.el[1], max(LIM.el[0], quer.el)), quer.dist = min(LIM.dist[1], max(LIM.dist[0], quer.dist)); };
const dedos = new Map();
tela.addEventListener("pointerdown", (e) => { if (!aPe.ligado && document.pointerLockElement === tela) return; if (aPe.ligado && e.pointerType === "mouse") { if (document.pointerLockElement === tela) { if (e.button === 0) varaOcupa() || vara.agua || vara.estado === "costas" ? usaVara() : 0; return; } prendeMouse(); } try { tela.setPointerCapture(e.pointerId); } catch { } dedos.set(e.pointerId, [e.clientX, e.clientY]), tela.classList.add("pegou"), document.body.classList.add("mexeu"); });
tela.addEventListener("pointermove", (e) => {
	const d = dedos.get(e.pointerId); if (!d) return;
	const antes = dedos.size === 2 ? Math.hypot(...[0, 1].map((k) => [...dedos.values()][0][k] - [...dedos.values()][1][k])) : 0;
	if (aPe.ligado) { if (document.pointerLockElement !== tela) olhar.x += (e.clientX - d[0]) * .005, olhar.y += (e.clientY - d[1]) * .004; d[0] = e.clientX, d[1] = e.clientY; return; }
	if (dedos.size === 1) quer.az -= (e.clientX - d[0]) * .0062, quer.el += (e.clientY - d[1]) * .0045, olhou.ha = 0;
	d[0] = e.clientX, d[1] = e.clientY;
	if (antes) quer.dist *= antes / max(1, Math.hypot(...[0, 1].map((k) => [...dedos.values()][0][k] - [...dedos.values()][1][k])));
	prende();
});
for (const n of ["pointerup", "pointercancel"]) tela.addEventListener(n, (e) => { dedos.delete(e.pointerId), dedos.size || tela.classList.remove("pegou"); });
tela.addEventListener("wheel", (e) => { e.preventDefault(); if (aPe.ligado) return; quer.dist *= exp(max(-120, min(120, e.deltaY)) * .0012), prende(); }, { passive: false });
const volta = () => { if (aPe.ligado) return; const alvo_ = leme.seg > .5 ? bordo.g - PI / 2 : bordo.g - RUMO_PESCA; Object.assign(quer, NORMAL, { az: cam.az + volteia(alvo_ - cam.az) }), olhou.ha = 99, liga(false); };
const liga = (v) => { girar = v, document.getElementById("bGirar").setAttribute("aria-pressed", v); };
tela.addEventListener("dblclick", volta);
const teclas = new Set();
addEventListener("keydown", (e) => {
	const k = e.key.toLowerCase(); teclas.add(k);
	if (lar.troca) return;
	if (k.startsWith("arrow")) e.preventDefault();
	if (e.repeat) return;
	if (k === "p" || k === "escape") { if (k === "escape" && painelAberto()) return voltaMenu(); return poePausa(), void (mando.solta = false); } if (pausado) return;
	if (vendoTrofeu()) { const p = { arrowleft: -1, a: -1, arrowright: 1, d: 1, arrowup: 5, w: 5, arrowdown: 5, s: 5 }[k]; return p ? trocaTrofeu(p) : k === "e" || k === "enter" ? (e.preventDefault(), favorita()) : void 0; }
	if (k === " ") e.preventDefault(), document.activeElement?.blur?.(); if (k === "e") return acao(); if (k === "x") return usaLinha(); if (k === "b") return trocaAuto(); if (aPe.ligado && k === "v") return pegaOuGuarda();
	k === "v" && volta(), k === "g" && !aPe.ligado && liga(!girar), k === "h" && document.body.classList.toggle("limpo"), k === "m" && abre("mapa"), (k === "i" || k === "y") && abre("mochila"), k === "c" && abre("clima"), k === "f" && filtraOuNao();
});
addEventListener("keyup", (e) => teclas.delete(e.key.toLowerCase())), addEventListener("blur", () => teclas.clear());
document.getElementById("bPe").onclick = trocaDeModo, document.getElementById("bAcao").onclick = (e) => { e.currentTarget.blur(), acao(); }, document.getElementById("bVara").onclick = (e) => { e.currentTarget.blur(), convidaVara.txt === "Guardar a vara" ? pegaOuGuarda() : usaLinha(); }, document.getElementById("bAuto").onclick = (e) => { e.currentTarget.blur(), trocaAuto(); }, document.getElementById("bNormal").onclick = volta, document.getElementById("bGirar").onclick = () => liga(!girar);
document.getElementById("bBarco").onclick = () => trocaBarco(qual + 1), document.getElementById("bTela").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});

let camVel = 0, primeiro = true, camLivre = 99;
const fovDoBarco = () => entre(26, 42, suave(0, 1, leme.seg)); // dirigindo, a lente abre para sentir a velocidade
function segueBarco(dt) { // dirigindo, a câmera vai para trás do barco; pescando, para o lado. Mexeu nela: ela espera
	olhou.ha += dt; if (dedos.size || girar || bordo.rota || olhou.ha < 2.2) return; const p = pescaria;
	if (leme.seg > .02 && leme.v > 1.2) { const l = 1 - exp(-dt * 1.7 * leme.seg); quer.az += volteia(bordo.g - PI / 2 - quer.az) * l, quer.el += (.2 - quer.el) * l; }
	else if (p.e === "lanca" || p.e === "espera" && p.t < 3) { if (leme.lado === null) { const a = bordo.g - RUMO_PESCA, livre_ = (q) => livreNoMar(sin(q), .15, cos(q), 26), d = (q) => abs(volteia(q - quer.az)) - livre_(q) * .3; leme.lado = d(a) <= d(a + PI) ? 0 : PI; } const l = 1 - exp(-dt * 1.6); quer.az += volteia(bordo.g - RUMO_PESCA + leme.lado - quer.az) * l, quer.el += (NORMAL.el + .02 - quer.el) * l; }
}
function livreNoMar(dx, dy, dz, ate) { for (let q = 5; q < ate; q += 1.1) { const y = 1.4 + dy * q; if (alturaSolida(dx * q, dz * q) + .8 > y) return max(5, q - 1.6); } return ate; } // até onde a câmera pode ir sem entrar na ilha
function posicionaCamera(dt) {
	camVel += (viagem.vel - camVel) * (1 - exp(-dt * 1.2));
	const v = dt * 1.5;
	if (teclas.has("arrowleft")) quer.az -= v; if (teclas.has("arrowright")) quer.az += v;
	if (teclas.has("arrowup")) quer.el += v * .6; if (teclas.has("arrowdown")) quer.el -= v * .6;
	if (teclas.has("+") || teclas.has("=")) quer.dist *= exp(-v); if (teclas.has("-")) quer.dist *= exp(v);
	if (girar && !dedos.size && olhou.ha > .9) quer.az += dt * .2;
	if (teclas.has("arrowleft") || teclas.has("arrowright") || teclas.has("arrowup") || teclas.has("arrowdown")) olhou.ha = 0;
	segueBarco(dt), prende();
	const s = 1 - exp(-dt * 9); for (const k in cam) cam[k] += (quer[k] - cam[k]) * s;
	const perto = suave(26, 9, cam.dist), alto = suave(.15, .6, cam.el), estreita = min(1, camera.aspect / 1.5);
	const D = cam.dist * B.longe * (1 + .16 * camVel) * entre(1, .72, suave(0, 1, leme.seg)) / max(.55, estreita), ay = entre(entre(1.25, B.olho, perto), .6, alto), ax = entre(1.1 + B.centro, .3 + B.centro, perto) * (1 - alto) * (1 - .6 * leme.seg), virou = bordo.g - RUMO_PESCA, cx = bordo.x + ax * cos(virou), cz = bordo.z - ax * sin(virou);
	const ce = cos(cam.el), dx = sin(cam.az) * ce, dz = cos(cam.az) * ce, livre = bordo.x || bordo.z ? D : livreNoMar(dx, sin(cam.el), dz, D); camLivre = livre < camLivre ? entre(camLivre, livre, 1 - exp(-dt * 14)) : entre(camLivre, livre, 1 - exp(-dt * 2.5)); const D2 = min(D, camLivre);
	const c = camera.position.set(cx + dx * D2, ay + sin(cam.el) * D2, cz + dz * D2);
	c.y = max(c.y, altura(c.x, c.z) + .45 + .25 * tempo.agitado);
	camera.lookAt(cx, ay, cz); if (!bordo.rota) { const f = fovDoBarco(); if (abs(camera.fov - f) > .01) camera.fov = f, camera.updateProjectionMatrix(); }
	if (pedido.has("luneta")) { const a = (num("luneta") - quer.az / GRAU) * GRAU; camera.fov = num("fov", 9), camera.updateProjectionMatrix(), camera.lookAt(c.x + sin(a) * 100, c.y + num("sobe", 2), c.z - cos(a) * 100); } // ?luneta=-18 olha as ilhas de perto, para conferir detalhe
	camera.updateMatrixWorld();
	U.uCam.value.copy(c);
}

// ======================================================== quadro a quadro
let larg = 0, alt = 0, refazTelas = false;
function mede() {
	const w = innerWidth, h = innerHeight, d = devicePixelRatio || 1, r = Q.nitidez === "alta" ? min(d, w * h > 2.5e6 ? 1.25 : 2) : Q.nitidez === "media" ? min(d, 1) : min(d, 1) * .75;
	if (w * r === larg && h * r === alt && !refazTelas) return; refazTelas = false;
	larg = w * r, alt = h * r, motor.setPixelRatio(r), motor.setSize(w, h, false), camera.aspect = w / h, camera.updateProjectionMatrix();
	{ const f = { baixo: 3, medio: 2, alto: 1 }[Q.reflexo], bom = f === 1; reflexo.dispose(), reflexo = new J.WebGLRenderTarget(Math.ceil(larg / f), Math.ceil(alt / f), { generateMipmaps: bom, minFilter: bom ? 1008 : 1006, magFilter: 1006 }), U.uReflexo.value = reflexo.texture, U.uReflexoBom.value = bom ? 1 : 0; }
	medeApoio(floor(larg), floor(alt)), U.uTela.value.set(floor(larg), floor(alt), 1), medeFiltro(floor(larg), floor(alt));
}
const ponta = V3(), luzB = V3();
function quadro(t, dt, seco) {
	const c = seco ? { x: 0, y: 0, ox: 0, oy: 0, gas: 0, freio: 0 } : comandos(dt); if (!seco) guardaDeVez(dt), mexeMoedas(dt), sujaTanque(dt), mexeTrofeus(dt), mexeLago(dt); if (lar.dentro) return quadroLar(t, dt, seco, c); pediuLeme.sim = c.gas > .05 || abs(c.x) > .3; const longe_ = viagem.apressa && viagem.etapa === "navega"; trabalha(primeiro || seco || longe_ && falta(REGIOES[viagem.alvo]) ? Infinity : 3.5), primeiro = false; if (longe_) viagem.apressa = false; if (!seco && t > 13 && !obra) trabalhaRaso(aPe.ligado ? .8 : 2); if (t > 14 && viagem.etapa === "pesca" && !aPe.ligado && regiaoAgora.modelo && (obra || !faltaRaso(regiaoAgora))) prontaIlha(regiaoAgora, 3);
	U.uT.value = t, mede(), navega(seco ? 0 : dt), guiaBarco(c, seco ? 0 : dt), mexePescaria(seco ? 0 : dt), passaTempo(dt, seco), mexeRegioes(t), navegaBordo(seco ? 0 : dt), curvaRastro(), mexeVaga(seco ? 0 : dt), molhaTudo(t, dt, seco), mexeCosta(t, dt, seco), aqueceIlha(regiaoAgora), acertaOndas(t, U.uVi.value.x, U.uVi.value.z, tempo.agitado, max(viagem.vel, bordo.vel)), flutua(dt), mexeCeu(t), mexeFrota(t);
	const v = viagem.vel + bordo.vel, [etapa, passo1, naAgua, extra, verga_] = pesca(), lancando = etapa === "cast" && !extra; leme.dentroAntes = leme.dentro; U.uVel.value = v;
	boiando.position.set(0, fisica.y - .17 + .05 * v, 0), boiando.rotation.set(0, 0, 0);
	const vento = { power: .25 + .55 * tempo.temporal + .35 * v, hold: 0 };
	soltaVara(), ponta.copy(barco.update(t, etapa === "wait" || etapa === "bite" ? 1 : naAgua, .05 * sin(t * 2.1), v, { weather: { sea: tempo.agitado, storm: tempo.temporal, night: tempo.noite, light: tempo.escuro }, pitch: fisica.pitch, roll: fisica.roll, dp: fisica.vp, dy: fisica.vy }, etapa, passo1, 0, 9, null, null, verga_ || 0, 0, extra ? { t, phase: etapa, wind: vento, weather: { sea: tempo.agitado, storm: tempo.temporal, shock: 0, wonder: 0, brace: 0, night: tempo.noite, apparition: 0 }, cold: 0, ...extra } : null)), abreVara(ponta), escondeGuia(); if (!aPe.ligado) boiando.updateMatrixWorld(true), tripulaBarco(t, seco ? 0 : dt);
	const g = barco.boat.rotation.y, bx = B.linha + .18 * sin(t * 1.29), bz = .35 + .15 * sin(t * .4), ny = altura(bx, bz) + .05 + .02 * sin(t * 3.1), pend = .55, arco = sin(PI * naAgua) * 1.5 * (lancando ? 1 : .25);
	const px = ponta.x + .1 * sin(t * 2.3) - v * .3, pz = ponta.z;
	boia.position.set(entre(px, bx, naAgua), entre(ponta.y - pend - .34, ny, naAgua) + arco, entre(pz, bz, naAgua)), boia.rotation.set(.12 * sin(t * 1.7), 0, -.14 * sin(3 * t) - v * .5);
	U.uBarco.value.set(0, 0, g), U.uBoia.value.set(bx, bz, suave(.97, 1, naAgua));
	if (lampiao) lampiao.rotation.set(0, 0, .12 * sin(3 * t) - .34 * fisica.pitch + .2 * v);
	if (!aPe.ligado) arrumaBoia0(t, naAgua), poeBarco(t, seco ? 0 : dt), arrumaBoia(t, dt, naAgua); else amarra(t);
	boiando.updateMatrixWorld(true), U.uMDentro.value.copy(barco.boat.matrixWorld).invert(), barco.boat.localToWorld(luzB.set(...B.luz)), U.uLamp.value.copy(luzB), halo.position.copy(luzB), halo.visible = U.uForcaLamp.value > .01;
	const lc = barco.boat.getObjectByName("chalana-lamp"); if (lc) lc.children[1].visible = !(lc.children[2].visible = halo.visible);
	mexeChuva(), respingo.visible = v > .02;
	nada(t); mexeRoupas(seco ? 0 : dt); if (aPe.ligado) andar(t, seco ? 0 : dt, c); else { if (c.ox || c.oy) quer.az -= c.ox, quer.el += c.oy, olhou.ha = 0; convidaVara(); } if (bordo.rota) convida({ txt: bordo.pressa > 1 ? "" : "Ir mais rápido" }); mexeRosto(t, seco ? 0 : dt, seco); aPe.ligado ? cameraAPe(seco ? 1 : dt) : bordo.rota ? cameraDeBordo(dt) : posicionaCamera(dt); mexeAnel();
	const by = boia.position.y + .34, ex = boia.position.x, ez = boia.position.z, bar = (.28 + .05 * sin(t * 2)) * naAgua * naAgua;
	linhaAr((k, p) => aPe.ligado ? linhaDaVara(k, p) : p.set(entre(ponta.x, ex, k), entre(ponta.y, by, k) - sin(PI * k) * bar, entre(ponta.z, ez, k)));

	{ const c = cabecaDele(); if (c) c.updateWorldMatrix(true, false), U.uCabeca.value.copy(c.matrixWorld).invert(); }
	const L = U.uLuz.value, R_ = max(14, B.meia[0] + 13); camSombra.far = aPe.ligado && !bordo.fase ? 30 : R_ + 16, camSombra.position.set(bordo.x + B.centro + L.x * R_, 1.4 + L.y * R_, bordo.z + L.z * R_), camSombra.lookAt(bordo.x + B.centro, 1.4, bordo.z);
	if (aPe.ligado) { const p = U.uDono.value; camSombra.position.copy(L).multiplyScalar(R_).add(p), camSombra.lookAt(p); } // a pé, a sombra viva acompanha o pescador
	const m = aPe.ligado && !bordo.fase ? 4 : max(5, B.meia[0] * 1.12 + 1); camSombra.left = camSombra.bottom = -m, camSombra.right = camSombra.top = m, camSombra.updateProjectionMatrix(), camSombra.updateMatrixWorld();
	U.uMSombra.value.multiplyMatrices(camSombra.projectionMatrix, camSombra.matrixWorldInverse).premultiply(VIES);
	cena.overrideMaterial = matSombra, motor.setClearColor(0xffffff, 1), motor.setRenderTarget(sombra), motor.clear(), motor.render(cena, camSombra);
	cena.overrideMaterial = null, mapeiaChuva(), mexeParticulas(), modoFolha(false), sombreiaPerto(), preparaApoio();
	uEspelho.value = -1, camera.layers.set(1), camera.layers.enable(2), Q.reflexo === "alto" && camera.layers.enable(4), motor.setClearColor(0, 0), motor.setRenderTarget(reflexo), motor.clear(), motor.render(cena, camera);
	uEspelho.value = 1, modoFolha(true), U.uBrilha.value = Q.brilho === "nao" ? 0 : 1, camera.layers.set(0), motor.setRenderTarget(null), motor.render(cena, camera), passaFiltro(t); if (!seco) talvezFoto(dt);
}

// ======================================================== mapa, hora e clima
const $ = (id) => document.getElementById(id), HORAS = { amanhecer: 6.1, dia: 9.35, tarde: 14, entardecer: 17.75, noite: 21 };
const PAINEIS = [["pausa", "bPausa"], ["mapa", "bMapa"], ["mochila", "bMochila"], ["clima", "bClima"], ["graficos", "bGraficos"], ["rosto", "bRosto"], ["roupas"], ["dormir"], ["armario"], ["aquario"], ["bau"], ["loja"], ["varas"], ["trofeu"]];
function abre(id) { if (id && document.pointerLockElement) document.exitPointerLock(); let algum = false; for (const [p, b] of PAINEIS) { const v = p === id && $(p).hidden; algum ||= v; $(p).hidden = !v, $(b)?.setAttribute("aria-expanded", v); } if (algum && id === "mochila") mostraMochila(); if (algum && id === "roupas") pintaRoupas(); if (algum && id === "armario") pintaArmario(); if (algum && id === "aquario") pintaAquario(); if (algum && id === "bau") pintaBau(); if (algum && id === "loja") pintaLoja(); if (algum && id === "varas") pintaVaras(); pausado = algum && (id === "pausa" || pausado), redesenha = 3, document.body.classList.toggle("pausado", pausado); if (!algum) foca(); }
for (const e of [$("moedas").firstChild, ...document.querySelectorAll("[data-moeda]")]) e.innerHTML = ICONE.moeda; $("lRoupas").onclick = (e) => { const b = e.target.closest("[data-roupa]"); if (!b) return; veste(+b.dataset.roupa), corpo.estica.v += 1.1, sente("feliz", 1.8), GUARDA.falta = min(GUARDA.falta, .5); for (const q of $("lRoupas").children) q.setAttribute("aria-pressed", q === b); };
for (const b of document.querySelectorAll("[data-fecha]")) b.onclick = () => abre(); $("aquario").addEventListener("click", mexeNoAquario), $("bau").addEventListener("click", mexeNoBau), $("loja").addEventListener("click", mexeNaLoja), $("varas").addEventListener("click", mexeNaLoja); $("trofeu").addEventListener("click", (e) => { const b = e.target.closest("[data-tr]"); if (b) trocaTrofeu(+b.dataset.tr); else if (e.target.closest("#bSala")) favorita(); }); { const b = $("bTeste"); b.hidden = !VERSAO_DE_TESTE, VERSAO_DE_TESTE || ($("bBarco").hidden = true), b.onclick = () => { bolsa.infinito = !bolsa.infinito, pintaContador(), GUARDA.falta = min(GUARDA.falta, .5); }; } $("bDorme").onclick = dorme, $("bAcordado").onclick = () => { abre(), levanta(); }, $("mochila").addEventListener("click", (e) => { const s_ = e.target.closest("[data-marca]"), b = e.target.closest("[data-cadeira]"); if (s_) viveiro[+s_.dataset.marca].marcado = !viveiro[+s_.dataset.marca].marcado, mostraMochila(), focaMenu(), GUARDA.falta = min(GUARDA.falta, .5); if (b) cadeiraAberta() ? fechaCadeira() : abreCadeira() && abre(); });
$("bPausa").onclick = () => abre("pausa"), $("bMochila").onclick = () => abre("mochila"), $("bContinua").onclick = () => abre(); for (const b of document.querySelectorAll("[data-abre]")) b.onclick = () => { abre(b.dataset.abre), focaMenu(); }; document.addEventListener("click", () => { redesenha = 3; });
$("bMapa").onclick = () => abre("mapa"), $("bClima").onclick = () => abre("clima"), $("bGraficos").onclick = () => abre("graficos");
$("rota").innerHTML = REGIOES.map((R, i) => { const a = i / 12 * 2 * PI - PI / 2; return `<button type="button" data-r="${i}" style="left:${50 + Math.sign(cos(a)) * abs(cos(a)) ** .72 * 38}%;top:${50 + Math.sign(sin(a)) * abs(sin(a)) ** 1.8 * 43}%"><i style="background:${R.agua?.[0] || "#0b8a91"}"></i>${R.nome}</button>`; }).join("");
$("rota").onclick = (e) => { const b = e.target.closest("[data-r]"); if (b && viaja(+b.dataset.r)) matchMedia("(max-width:900px)").matches && abre(); };
for (const b of document.querySelectorAll("[data-hora]")) b.onclick = () => { tempo.hora = HORAS[b.dataset.hora]; };
for (const b of document.querySelectorAll("[data-tempo]")) b.onclick = () => { tempo.modo = b.dataset.tempo, marca(); };
$("bRapido").onclick = () => { tempo.rapido = !tempo.rapido, marca(); };
const marca = () => { for (const b of document.querySelectorAll("[data-tempo]")) b.setAttribute("aria-pressed", b.dataset.tempo === tempo.modo); $("bRapido").setAttribute("aria-pressed", tempo.rapido); };

// ======================================================== gráficos: quatro níveis prontos e cada recurso separado
const linhasOpcao = OPCOES.map(([k, nome, v]) => `<div class="op"><span>${nome}</span><div>${Object.entries(v).map(([a, b]) => `<button type="button" data-op="${k}" data-v="${a}" aria-label="${nome}: ${b}">${b}</button>`).join("")}</div></div>`).join("");
$("niveis").innerHTML = Object.entries(NOME_NIVEL).map(([k, v]) => `<button type="button" data-nivel="${k}">${v}</button>`).join(""), $("opcoes").innerHTML = linhasOpcao;
function aplica() { // passa as escolhas para os sombreadores
	const sim = (k) => Q[k] === "sim" ? 1 : 0, T = Q.sombras === "suaves" ? 2048 : 1024;
	U.uTexto.value = sim("texturas"), U.uRelevoOn.value = sim("relevo"), U.uOclusao.value = sim("oclusao"), U.uSuave.value = Q.sombras === "suaves" ? 1 : 0, U.uSombraOn.value = Q.sombras === "nao" ? 0 : 1, U.uTamSombra.value = T;
	if (sombra.width !== T) sombra.dispose(), sombra = alvoTx(T, T), sombra.texture.type = 1015, sombra.texture.minFilter = sombra.texture.magFilter = 1003, U.uSombra.value = sombra.texture;
	if (aPe.ligado) mostraDePerto(aPe.regiao, true);
	refazObra(), refazTelas = apoio.sujo = true;
	for (const b of document.querySelectorAll("[data-op]")) b.setAttribute("aria-pressed", Q[b.dataset.op] === b.dataset.v);
	for (const b of document.querySelectorAll("[data-nivel]")) b.setAttribute("aria-pressed", b.dataset.nivel === Q.nivel && OPCOES.every(([k]) => Q[k] === NIVEIS[Q.nivel][k]));
}
$("graficos").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; b.dataset.nivel ? Object.assign(Q, NIVEIS[b.dataset.nivel], { nivel: b.dataset.nivel }) : Q[b.dataset.op] = b.dataset.v, aplica(); });
// tecla F: tira e põe tudo de uma vez, para comparar com o visual simples
let guardado; const filtraOuNao = () => { guardado ? (Object.assign(Q, guardado), guardado = null) : (guardado = { ...Q }, Object.assign(Q, NIVEIS.leve, { nivel: Q.nivel, nitidez: Q.nitidez, brilho: "nao", grao: "nao" })), aplica(); };
painelRosto();
let placa = "";
function letreiro() {
	const m = floor(tempo.hora * 60), indo = viagem.etapa === "navega" || viagem.etapa === "recolhe", txt = lar.dentro ? [lar.aqui.nome, `${String(floor(m / 60)).padStart(2, "0")}:${String(floor(m % 60 / 5) * 5).padStart(2, "0")} · ${tempo.nome}`, lar.planta.comodos[lar.comodo].nome].join("|") : [indo ? "Navegando para " + REGIOES[viagem.alvo].nome : regiaoAgora.nome, `${String(floor(m / 60)).padStart(2, "0")}:${String(floor(m % 60 / 5) * 5).padStart(2, "0")} · ${tempo.nome}`, indo ? "" : regiaoAgora.dica].join("|");
	$("bPe").hidden = !aPe.ligado || lar.dentro, $("bAuto").hidden = aPe.ligado; const chave = txt + aPe.ligado + viagem.etapa + bordo.fase; pinta_mapa(), segueAcao(); if (chave === placa) return; placa = chave; const [a, b, c] = txt.split("|"); $("lugar").textContent = a, $("quando").textContent = b, $("dica").textContent = c;
	for (const b of $("rota").children) b.toggleAttribute("aria-current", +b.dataset.r === regiaoAgora.id), b.disabled = viagem.etapa !== "pesca" || aPe.ligado || !!bordo.fase; $("avisoMapa").textContent = lar.dentro ? "Saia de casa e entre no barco para viajar." : aPe.ligado ? "Entre no barco para viajar." : viagem.etapa === "pesca" ? "" : "O barco já está a caminho.";
}
function pinta_mapa() { if ($("mapa").hidden) return; const f = viagem.S / VOLTA_MAR * 2 * PI - PI / 2, r = 1 - viagem.L / LEME.limite * .3, b = $("barquinho").style; b.left = 50 + cos(f) * 27 * r + "%", b.top = 50 + sin(f) * 29 * r + "%"; }

const lembrado = lembra(); lembrado || presenteia(), aPe.gente = criaPescador(), mede_roupa(aPe.gente), rotina.roupa && veste(rotina.roupa), criaRespingo(), trocaBarco(num("barco", lembrado?.barco || 0)), liga(girar), aplica();
if (pedido.has("limpo")) document.body.classList.add("limpo");
marca();
if (pedido.has("r")) viagem.S = roda(+pedido.get("r") * PASSO, VOLTA_MAR); if (pedido.has("lado")) viagem.L = num("lado"); if (pedido.has("rumo")) bordo.g = num("rumo") * GRAU, quer.az = cam.az = bordo.g - RUMO_PESCA; // ?r= &lado= &rumo= põem o barco num ponto certo
{ // começa já assentado na onda e com o clima pedido
	const t = num("t", 12); mexeRegioes(t), passaTempo(0, true), acertaOndas(t, U.uVi.value.x, U.uVi.value.z, tempo.agitado), fisica.y = altura(0, 0); for (let i = 0; i < 90; i++) flutua(1 / 60);
	if (pedido.has("indo")) { viagem.S = roda(viagem.S - PASSO, VOLTA_MAR), mexeRegioes(12), viaja(roda(Math.round(num("r", 0)), 12)); for (let i = 0, n = num("indo", 5) * 60; i < n; i++) navega(1 / 60), guiaBarco({ x: 0, gas: 0, freio: 0 }, 1 / 60), flutua(1 / 60), segueBarco(1 / 60); camVel = viagem.vel, cam.az = quer.az, cam.el = quer.el; }
}
if (lembrado?.lugar) voltaAoLugar(lembrado.lugar);
if (pedido.has("ape")) { const [x, z, g, az, el] = pedido.get("ape").split(",").map(Number); mexeRegioes(12), cena.updateMatrixWorld(true), pedido.get("ape") ? desce(x, z, (g || 0) * GRAU) : desce(); if (az !== undefined) aPe.az = az * GRAU; if (el !== undefined) aPe.el = el * GRAU; aPe.ritmo = num("ritmo", 0), aPe.corre = num("corre", 0), aPe.passo = num("passo", 0), mexeCorpo(12, 0), globalThis.aPe = aPe, globalThis.comoAnda = { teclas, cameraAPe, camera, mapaDeAndar, andar, embarca, desce, tempo, tecidos, mexeRoupas, corpo, senta, levanta, assentoPerto, acao, mexeCorpo, cabe, cara, sente, humor, mexeRosto, viagem, abre, molha, uRoupa, uBota, U, vara, cata, usaVara, pegaOuGuarda, achaAgua, achadoPerto, cataIsso, varaOcupa, boia, muda, bordo, barcoPerto, entraNoBarco, saiDoBarco, quadro, viagem, tracaRota, pontoDaRota, berco, apressa, boiando, barco: () => barco, cam, quer }; } // ?ape=x,z,giro,câmera para testar num ponto certo
if (pedido.has("porao")) { const [x, z, g, az, el] = (pedido.get("porao") || "").split(",").map(Number); if (pedido.has("nivel")) aquario.nivel = num("nivel", 0); lar.dentro || (aPe.ligado || (mexeRegioes(12), cena.updateMatrixWorld(true), desce()), entraNoLar()), pedido.get("porao") ? entraNoPorao(x, z, g * GRAU) : entraNoPorao(), Number.isFinite(az) && (aPe.az = az * GRAU), Number.isFinite(el) && (aPe.el = el * GRAU), cameraLar(1); } // ?porao=x,z,giro,câmera,altura &nivel=1
if (pedido.has("retrato")) $("rosto").hidden = false, aPe.ligado && cameraAPe(1);
const fps = document.getElementById("fps");
let antes, conta = 0, desde;
function anda(agora) {
	requestAnimationFrame(anda);
	antes ??= agora, desde ??= agora;
	const dt = min(.05, max(.001, (agora - antes) / 1000)); antes = agora;
	anda.t = (anda.t ?? num("t", 12)) + (pedido.has("parado") ? 0 : dt);
	if (pausado) { anda.t -= pedido.has("parado") ? 0 : dt; if (innerWidth !== anda.w || innerHeight !== anda.h) redesenha = 2; if (redesenha > 0) redesenha--, comandos.mudo = true, quadro(anda.t, .001, pedido.has("parado")), comandos.mudo = false; comandos(dt); } else quadro(anda.t, dt, pedido.has("parado")); anda.w = innerWidth, anda.h = innerHeight, letreiro();
	if (++conta && agora - desde > 1000) fps.textContent = Math.round(conta * 1000 / (agora - desde)) + " quadros por segundo", conta = 0, desde = agora;
}
if (pedido.has("medir")) { // ?medir no endereço: tempo de verdade de cada quadro na placa de vídeo
	const gl = motor.getContext(), px = new Uint8Array(4), roda = (k) => { const i = performance.now(); while (k--) quadro(12 + k / 60, 1 / 60, true), k % 8 || gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return performance.now() - i; }; // confere a cada 8 quadros: parando em todos, a placa economiza energia e mede errado
	roda(160), document.title = "medida: " + (roda(320) / 320).toFixed(2) + " ms por quadro em " + larg + "x" + alt;
}
{ // as Ilhas do Norte não usam as árvores nem o chão das outras regiões: uma amostra de cada, longe da vista, prepara tudo já na abertura
	const g = J.grupo(cena); g.position.y = -60, g.scale.setScalar(.01); planta(["pinheiro", "capim"].map((tipo) => ({ tipo, x: 0, y: 0, z: 0, s: 1, q: .5, tinta: "pinho" })), g);
	poe(geometria([0, 0, 0, 1, 0, 0, 0, 1, 0], [0, 1, 2], { normal: [[0, 0, 1, 0, 0, 1, 0, 0, 1], 3], color: [[1, 1, 1, 1, 1, 1, 1, 1, 1], 3], aFeito: [Array(12).fill(0), 4], aRelevo: [[0, 0, 0], 1] }), peleFina, 2.5, g).layers.enable(3);
	setTimeout(() => cena.remove(g), 4000);
}
{ // desenha uma vez tudo que ainda está escondido, para nada ser preparado no meio da viagem
	const escondidos = []; cena.traverse((o) => { if (o.isMesh && !o.visible) escondidos.push(o), o.visible = true; }); modoFolha(true); motor.compile(cena, camera); motor.setRenderTarget(reflexo), motor.compile(cena, camera), motor.setRenderTarget(null); /* o reflexo na água usa outra versão de cada material */ for (const o of escondidos) o.visible = false;
}
if (pedido.has("casa")) { const [x, z, g, az, el] = (pedido.get("casa") || "0,3,180").split(",").map(Number); aPe.ligado || (mexeRegioes(12), cena.updateMatrixWorld(true), desce()), entraNoLar(x, z, g * GRAU), az === undefined || (aPe.az = az * GRAU), el === undefined || (aPe.el = el * GRAU), cameraLar(1); } // ?casa=x,z,giro,câmera,altura abre já lá dentro
requestAnimationFrame(anda);
document.body.classList.add("pronto");
