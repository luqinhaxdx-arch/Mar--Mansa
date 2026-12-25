// ======================================================== pescaria: pesca do barco, manual (X lança, X de novo na hora certa) ou automática
// A hora certa é a regra do jogo de hoje: o anel de fora encolhe e alinha com o de dentro em .55 da mordida.
// Peixes, raridades e pesos também são os do jogo. Quanto cada peixe paga está em moedas.js.
const RARO = ["Comum", "Incomum", "Raro", "Épico"], COR_RARO = ["#cfe6e4", "#8fe08a", "#6fc3ff", "#d9a2ff"];
const CARDUME = [ // por região: nome, raridade, menor e maior peso em quilos. Tubarões, arraias e gigantes ficam para a pesca completa
	"Sardinha 0 .08 .31;Cavalinha 0 .29 1.7;Carapau 0 .2 1.42;Sardinha-laje 0 .08 .33;Bonito 1 1.4 8.1;Agulha-preta 1 .24 1.74;Atum-branco 1 4 31;Cavala-wahoo 2 3 42",
	"Tainha 0 .43 4.8;Manjuba 0 .03 .13;Savelha 0 .12 .8;Peixe-rei 0 .03 .4;Robalo 1 .87 9.6;Xaréu 1 2 27;Bagre-marinho 1 .39 5.7;Barracuda 2 2.2 21.4",
	"Corvina 0 .75 5.8;Betara 0 .11 1;Pampo 0 .43 4.3;Carapicu 0 .08 .36;Pargo 1 .5 6.2;Trilha 1 .17 .81;Cioba 1 .95 10;Dourado-do-mar 2 3.2 17.2",
	"Peixe-agulha 0 .1 2.7;Espadarte-prata 0 .85 8;Peixe-voador 0 .13 .84;Guaivira 0 .38 4;Peixe-machadinha 1 .011 .13;Peixe-lanterna 1 .012 .18;Atum-patudo 2 12 153",
	"Peixe-palhaço 0 .04 .24;Donzela-azul 0 .02 .11;Sargento 0 .04 .41;Budião-verde 0 .35 2.8;Peixe-borboleta 1 .05 .39;Peixe-papagaio 1 .65 7.8;Peixe-cirurgião-amarelo 1 .17 .63;Peixe-anjo 2 .32 1.55;Cirurgião-azul 2 .17 .83;Peixe-mandarim 3 .04 .11",
	"Anchova 0 .8 6;Galo 0 .22 3;Linguado 0 .34 4.1;Peixe-morcego 1 .7 6.1;Peixe-sapo 1 .17 1.8;Namorado 2 1.14 16;Mero 2 23 340",
	"Boga 0 .05 .43;Olho-de-cão 0 .16 1.1;Baiacu-mirim 0 .08 .5;Peixe-soldado 1 .25 1.3;Peixe-cofre 1 .18 1.6;Peixe-trombeta 1 .15 2.6;Peixe-unicórnio 2 .53 4.7;Peixe-víbora 2 .04 .42;Peixe-pinha 3 .04 .38",
	"Xerelete 0 .15 1.7;Parati 0 .17 1.55;Roncador 0 .09 .87;Vermelho-bico-doce 1 1.2 9.4;Peixe-cabra 1 .23 1.2",
	"Badejo 0 1.3 10;Cangulo 0 .19 1.71;Peixe-pedra 1 .21 2.5;Peixe-escorpião 2 .1 2.1;Peixe-dragão 3 .05 .56;Peixe-pescador 3 .18 7",
	"Biquara 0 .12 1.3;Peixe-porco 0 .3 2.2;Cocoroca 0 .14 .85;Sargo 1 .25 2.12;Garoupa 2 1.8 28.8;Peixe-sabão 2 .18 1.29",
	"Salema 0 .26 1.4;Pirajica 0 .32 4.1;Corcoroca-listrada 0 .1 .82;Baiacu 1 .23 2.3;Peixe-bandeira 1 .04 .51;Peixe-borboleta-de-cobre 1 .06 .42;Peixe-leão 2 .18 1.3",
	"Trilha-amarela 0 .13 .72;Maria-da-toca 0 .025 .18;Peixe-lápis-do-mar 0 .04 .28;Peixe-fogo 1 .02 .25;Peixe-falcão 1 .08 .39"
].map((l) => l.split(";").map((p) => { const q = p.split(" "); return { nome: q[0], raro: +q[1], de: +q[2], ate: +q[3] }; }));
const notaDe = (r) => { const d = abs(r - .55); return r < 0 || r >= 1 ? 0 : d <= .1 ? 4 : d <= .24 ? 3 : 2; }, FALA = { 4: "Fisgada perfeita!", 3: "Boa fisgada!", 2: "Fisgou!" };
const pescaria = { e: "livre", t: 0, dur: 0, auto: false, combo: 0, peixe: null, info: null, espera: 0, erros: 0, ponta: V3(), de: V3(), perto: 0 };
const linhaFora = () => pescaria.e === "lanca" || pescaria.e === "espera" || pescaria.e === "morde" || pescaria.e === "puxa" || pescaria.e === "recolhe", podeGuiar = () => pescaria.e === "livre" || pescaria.e === "mostra", passaPesca = (e, dur = 0) => { pescaria.e = e, pescaria.t = 0, pescaria.dur = dur; };
const mochila = { peixes: new Map(), conchas: { estrela: 0, concha: 0, buzio: 0 }, total: 0, perfeitas: 0, maior: null }; // maior: { nome, kg, raro, dia, foto }, para o quadro da casa
// que peixe veio: fisgada melhor e sequência de perfeitas puxam a sorte para os raros e os pesados
function sorteiaPescado(nota, praia) {
	const f = nota === 4 ? 2 * (1 + .1 * min(10, max(0, pescaria.combo - 1))) : nota === 3 ? 1.5 : 1, g = f * sorteMolinete(nota), P = [100, 26 * f, 6 * g, 2 * g], L = CARDUME[regiaoAgora.id].filter((p) => !praia || (praia === "poca" ? p.de < .2 && p.raro < 2 : p.de < 1.5 && p.raro < 3)), n = [0, 0, 0, 0]; for (const p of L) n[p.raro]++;
	let s = Math.random() * L.reduce((a, p) => a + P[p.raro] / n[p.raro], 0); const p = L.find((q) => (s -= P[q.raro] / n[q.raro]) < 0) || L[0], teto = min(p.ate, praia === "poca" ? .35 : max(p.de * 3, praia ? 9 : 45)); return { ...p, kg: p.de + (teto - p.de) * Math.random() ** (nota === 4 ? 1.05 : 1.6) };
}
const pesoTxt = (kg) => kg < 1 ? `${Math.max(1, Math.round(kg * 1000))} g` : `${kg.toFixed(kg < 10 ? 2 : 1).replace(".", ",")} kg`;
function guardaPeixe(p) { const nova = !mochila.peixes.has(p.nome), m = mochila.peixes.get(p.nome) || { ...PEIXES_CONHECIDOS.get(p.nome) ?? p, n: 0, kg: 0 }, recorde = m.n > 0 && p.kg > m.kg; m.n++, m.kg = max(m.kg, p.kg), mochila.peixes.set(p.nome, m), mochila.total++, anotaMaior(p), poeNoViveiro(p); p.nova = nova, p.rendeu = pagaPeixe(p, nova), voaMoedas(p.rendeu, aPe.ligado ? vara.noPeixe : boia.position); mostraMochila(), GUARDA.falta = min(GUARDA.falta, .5); return recorde; }
const COR_PEIXE = (nome) => { let h = 7; for (const c of nome) h = h * 31 + c.charCodeAt(0) >>> 0; return h; };
const corpoDoPeixe = (p) => p.kg > 9 ? 3 : [0, 1, 2, 4, 5, 6][COR_PEIXE(p.nome) % 6]; // modelo de enfeite: a cor é sempre a mesma para cada espécie
const anotaNota = (nota) => { nota === 4 ? (pescaria.combo++, mochila.perfeitas++) : pescaria.combo = 0; return FALA[nota] + (nota === 4 && pescaria.combo > 1 ? ` ×${pescaria.combo}` : ""); };

// ---------- no barco
const boiaNoMar = () => { const a = bordo.g, [fx, fz] = frente(a); return lonjura(fx * (B.linha + 1), fz * (B.linha + 1)) > 1.1; };
function usaLinha() { // tecla X: lança, fisga ou recolhe
	if (aPe.ligado) return usaVara(); const p = pescaria; if (!noLeme()) return;
	if (p.e === "morde") return fisga(notaDe(p.t / p.dur)); if (p.e === "espera" && p.t > .6) return passaPesca("recolhe", RECOLHE); if (p.e === "livre" || p.e === "mostra" && p.t > .7) lanca();
}
const RECOLHE = .95;
function lanca(sozinho) {
	if (abs(leme.v) > 1.3 || leme.gas > .05) { sozinho || recado("Pare o barco para pescar"); return false; } if (!boiaNoMar()) { sozinho || recado("Vire o barco para a água livre"); return false; }
	pescaria.peixe && (pescaria.peixe.g.visible = false), pescaria.peixe = null, leme.lado = null; passaPesca("lanca", CHEGADA); return true;
}
function fisga(nota) { const p = pescaria; if (p.e !== "morde") return; voa(anotaNota(nota), nota, boia.position); p.info = { ...sorteiaPescado(nota), nota }, p.peixe = peixeDoTipo(corpoDoPeixe(p.info)); p.perto = 0; jogaGotas(boia.position), passaPesca("puxa", (1.55 + .5 * Math.random()) * (1 + .7 * p.peixe.peso)), sente("esforco", 1); }
function acorda() { const p = pescaria; if (p.e === "espera" || p.e === "lanca" && p.t > .9 || p.e === "morde") passaPesca("recolhe", RECOLHE); } // quis navegar com a linha na água
function trocaAuto() { const p = pescaria; if (aPe.ligado || bordo.rota || viagem.etapa !== "pesca") return; p.auto = !p.auto, p.espera = 0, recado(p.auto ? "Pesca automática ligada" : "Pesca automática desligada"), rotulos(); }
function mexePescaria(dt) {
	const p = pescaria; uGotaT.value += aPe.ligado ? 0 : dt; if (!noLeme()) { if (p.e !== "livre") p.e = "livre"; if (p.peixe) p.peixe.g.visible = false; return; } p.t += dt; const u = p.dur ? p.t / p.dur : 0;
	if (p.e === "lanca" && u >= 1) passaPesca("espera", (3.6 + 6.4 * Math.random()) * pressaIsca()), jogaGotas(boia.position);
	else if (p.e === "espera" && u >= 1) passaPesca("morde", (1.24 + 1.41 * Math.random()) * folgaLinha()), p.sozinho = .72 + .2 * Math.random(), sente("surpreso", .9), jogaGotas(boia.position);
	else if (p.e === "morde") { if (roda(p.t, .5) < dt) jogaGotas(boia.position); if (p.auto && u > p.sozinho) fisga(2); else if (u >= 1) p.combo = 0, voa("Escapou!", 0, boia.position), sente("decepcionado", 1.8), passaPesca("espera", 3 + 5 * Math.random()); }
	else if (p.e === "puxa") { if (u < .55 && roda(p.t, .42) < dt) jogaGotas(boia.position); if (u >= 1) { const rec = guardaPeixe(p.info); passaPesca("mostra", 2.7), mostraPescado(p.info, rec), sente("feliz", 2.4); } }
	else if (p.e === "mostra" && u >= 1) p.peixe && (p.peixe.g.visible = false), p.peixe = null, passaPesca("livre"), p.espera = 0;
	else if (p.e === "recolhe" && u >= 1) passaPesca("livre"), p.espera = 0;
	else if (p.e === "livre") { p.espera = leme.parado > .5 ? p.espera + dt : 0; if (p.auto && p.espera > .9 && !leme.gas && !bordo.fase) lanca(true) || (p.espera = -1.5); }
}
// em que pé está o pescador do barco: [etapa do modelo, passo, linha na água, extra para o modelo, força da vergada]
function pesca() {
	const { etapa, t: s } = viagem, b = bordo, p = pescaria, u = p.dur ? min(1, p.t / p.dur) : 1, D_ = leme.dentro;
	if (b.fase && !(qual && D_ > 0)) return b.fase === "recolhe" ? ["hold", min(1, b.t / PARTIDA), 1 - suave(.1, .8, b.t / PARTIDA)] : ["hold", 1, 0]; // no trecho até o cais ele fica no banco
	if (etapa === "recolhe") return ["hold", min(1, s / PARTIDA), 1 - suave(.1, .8, s / PARTIDA)];
	if (p.e === "lanca") return ["cast", u, suave(.3, .85, u)]; if (p.e === "espera") return ["wait", .5, 1]; if (p.e === "morde") return ["bite", u, 1, , .75]; if (p.e === "recolhe") return ["hold", u, 1 - suave(.1, .8, u)];
	if (p.e === "puxa") return ["reel", u, 1 - suave(.5, .96, u), , .8 + .5 * (p.peixe?.peso || 0)]; if (p.e === "mostra") return ["hold", min(1, .24 * suave(1.7, 2.7, p.t) + (p.t > 2.7 ? 1 : 0)), 0];
	if (!qual) return D_ > .35 ? ["travel", .5, 0] : ["hold", 1, 0]; // no Clássico ele dirige sentado
	if (D_ >= 1) return ["travel", .5, 0]; if (D_ <= 0) return ["hold", 1, 0]; return leme.dentroAntes < D_ ? ["hold", .21 + .79 * D_, 0, { depart: true }] : ["cast", 1, 0, { landing: -2.85 * D_ }]; // nos de cabine ele entra para dirigir e sai para pescar
}
// na praia as gotas são outras; no barco o anel da boia vive no desenho do mar
function arrumaBoia0(t, naAgua) { if (pescaria.e !== "livre" && uForcaAnel.value) uForcaAnel.value = 0; if (naAgua < .02) boia.rotation.y = 0; }
// a boia mexe conforme o momento; o peixe vem pendurado na linha
function arrumaBoia(t, dt, naAgua) {
	const p = pescaria, u = p.dur ? min(1, p.t / p.dur) : 0; if (p.e === "morde") boia.position.y -= .12 + .11 * abs(sin(p.t * 12)); else if (p.e === "espera") boia.position.y -= .05 * suave(.965, 1, sin(p.t * 1.7 + 2));
	else if (p.e === "puxa" && u < .6) { const [sx, sz] = lado_(bordo.g), [fx, fz] = frente(bordo.g), w = .8 * sin(p.t * 5) * (1 - u), v = -1.9 * suave(0, .55, u); boia.position.x += sx * w + fx * v, boia.position.z += sz * w + fz * v, boia.position.y -= .16; }
	const X = p.peixe; if (!X) { boia.visible = true; return; } if (X.g.parent !== cena) cena.add(X.g); const mostra_ = p.e === "mostra", fora = p.e === "puxa" ? suave(.52, .6, u) : 1, some = mostra_ ? 1 - suave(2.2, 2.65, p.t) : 1, s = 1.95 * tamanhoDe(p.info) * max(.01, fora * some);
	X.g.visible = fora > .02, X.g.scale.setScalar(s), X.g.position.copy(boia.position), X.g.position.y -= .3 * X.s * s + .02, X.g.rotation.set(0, -bordo.g + .5 * sin(t * 1.4), PI / 2 + .16 * sin(t * (mostra_ ? 3 : 14)) * (mostra_ ? 1 : 1.6)), X.cauda.rotation.y = .55 * sin(t * (mostra_ ? 13 : 24)), X.cx.rotation.y = .14 * sin(t * (mostra_ ? 13 : 24) - 1); boia.visible = true;
}
const tamanhoDe = (i) => i ? i.kg > 9 ? .8 : entre(.72, 1.12, suave(0, 6, i.kg)) : 1;

// ---------- o que aparece na tela: anéis em cima da boia, notas que sobem e o cartão do peixe
const pontoNaTela = (p, sobe = 0) => { const v = V3(p.x, p.y + sobe, p.z).project(camera); return v.z > 1 ? null : [(v.x * .5 + .5) * innerWidth, (.5 - v.y * .5) * innerHeight]; };
function voa(txt, nota, p) { const d = document.createElement("div"), q = pontoNaTela(p) || [innerWidth / 2, innerHeight / 2]; d.className = "voa n" + nota, d.textContent = txt, d.style.left = min(innerWidth - 130, max(130, q[0])) + "px", d.style.top = max(150, q[1] - 34) + "px", $("sobre").append(d), setTimeout(() => d.remove(), 1900); }
let recadoFim, cartaoFim; function recado(txt) { const d = $("recado"); d.textContent = txt, d.classList.add("vista"), clearTimeout(recadoFim), recadoFim = setTimeout(() => d.classList.remove("vista"), 2400); }
function mostraPescado(i, recorde) { const d = $("cartao"); d.style.setProperty("--cor", COR_RARO[i.raro]), d.innerHTML = `<b>${i.nome}</b><span>${pesoTxt(i.kg)} · <i>${RARO[i.raro]}</i>${recorde ? " · maior até agora" : i.nova ? " · espécie nova" : ""}</span>${i.rendeu ? `<em>${ICONE.moeda}+${comPonto(i.rendeu)}</em>` : ""}`, d.classList.add("vista"), clearTimeout(cartaoFim), cartaoFim = setTimeout(() => d.classList.remove("vista"), 3000); }
const anel_ = { nota: null, visivel: false };
function mexeAnel() { // vale para o barco e para a praia
	const p = pescaria, V = vara, praia = aPe.ligado && V.estado === "belisca", vivo = praia || !p.auto && p.e === "morde" && noLeme(), d = $("anel"); if (vivo !== anel_.visivel) anel_.visivel = vivo, d.hidden = !vivo, anel_.nota = null; if (!vivo) return;
	const r = praia ? V.t / V.prazo : p.t / p.dur, q = pontoNaTela(boia.position, .12), n = notaDe(r); if (!q) return; d.style.transform = `translate(${min(innerWidth - 60, max(60, q[0]))}px,${min(innerHeight - 236, q[1])}px)`, d.style.setProperty("--mira", max(.48, 1 + (.55 - r) * 1.35)); const chave = n + tecla("X", "X"); if (chave !== anel_.nota) anel_.nota = chave, d.dataset.nota = n, d.querySelector("b").textContent = "X", d.querySelector("em").textContent = n === 4 ? "Agora!" : r < .55 ? "Prepare-se" : "Fisgue!";
}
