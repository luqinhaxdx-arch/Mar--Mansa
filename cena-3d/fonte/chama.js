// ======================================================== chama: o botão da ação fica em cima da coisa (fogão, porta, banco) e acompanha a câmera
// De longe aparece só uma bolinha; chegando perto e de frente, ela vira o botão com o nome da ação. O que não tem lugar no cenário (tomar um gole, levantar) continua no rodapé.
const chama = { onde: V3(), preso: null, bolas: [] };
function lugarDaAcao(P) { // ponto da ação, nas medidas da ilha ou da casa
	if (!P || !aPe.ligado || aPe.senta) return null; if (P.ponto) return P.ponto.marca; if (P.achado) return [P.achado.x, P.achado.y + .24, P.achado.z]; if (P.tv) return MARCA_TV; if (P.A) return [P.A.x, P.A.y + .4, P.A.z];
	if (P.tanque) return P.marca; if (P.porta) { if (lar.porao) return PORAO.marca; if (lar.dentro) return P.desce ? MARCA_DESCE : MARCA_PORTA; const D = aPe.regiao.chaoAPe.porta; return [D.x - sin(D.giro) * .55, D.y + 1, D.z - cos(D.giro) * .55]; } if (P.barco) { const [x, z, y] = portaDe(); return [x, y + .6, z]; } return null;
}
const MARCA_PORTA = [LAR.porta[0], 1.25, 4.8], MARCA_DESCE = [LAR.porao[0], 1.15, -4.78], MARCA_TV = [-3.5, 1.42, .3];
function naTela([x, y, z]) { const p = chama.onde.set(x, y, z).applyMatrix4(aPe.regiao.modelo.matrixWorld), d = p.distanceTo(camera.position), f = p.clone().applyMatrix4(camera.matrixWorldInverse).z; p.project(camera); return f > -.2 ? null : [(p.x * .5 + .5) * innerWidth, (.5 - p.y * .5) * innerHeight, d]; }
function segueAcao() {
	const b = $("bAcao"), O = lugarDaAcao(b.hidden ? null : aPe.perto), q = O && naTela(O), solto = !q; if (solto !== chama.solto) chama.solto = solto, solto ? $("acoes").append(b) : $("segue").append(b), b.classList.toggle("segue", !solto), solto && (b.style.transform = "");
	if (q) { if (chama.preso !== aPe.perto?.txt + O) { chama.preso = aPe.perto?.txt + O, b.classList.remove("nasce"), b.offsetWidth, b.classList.add("nasce"); } const w = b.offsetWidth; b.style.transform = `translate(${limita2(q[0] - 24, 12, innerWidth - w - 12).toFixed(1)}px,${limita2(q[1] - 24, 84, innerHeight - 150).toFixed(1)}px)`; } else chama.preso = null;
	// bolinhas do que está perto, no mesmo cômodo. A cadeira escondida não ganha bolinha: é para achar
	let L = []; if (lar.dentro && !(lar.porao && porao.filme > 0) && !aPe.senta && !rotina.A && !rotina.sono && !lar.troca && !varaOcupa() && !painelAberto()) { const add = (m, d, longe) => { if (O && Math.hypot(O[0] - m[0], O[2] - m[2]) < .3) return; const a = suave(longe, longe - .7, d); if (a > .03) L.push([m, a]); }; if (lar.porao) add(PORAO.marca, Math.hypot(PORAO.porta[0] - aPe.x, PORAO.porta[1] - aPe.z), 3.4); else for (const P of PONTOS) if (P.id !== "cadeira" && comodoEm(P.em[0], P.em[2]) === lar.comodo && P.diz()) add(P.marca, Math.hypot(P.em[0] - aPe.x, P.em[2] - aPe.z), 2.7); if (!lar.porao && lar.comodo === "sala") add(MARCA_PORTA, Math.hypot(LAR.porta[0] - aPe.x, LAR.porta[1] - aPe.z), 3.2); if (!lar.porao && lar.comodo === "corredor") add(MARCA_DESCE, Math.hypot(LAR.porao[0] - aPe.x, LAR.porao[1] - aPe.z), 3.2); }
	while (chama.bolas.length < L.length) { const i = document.createElement("i"); $("segue").append(i), chama.bolas.push(i); }
	chama.bolas.forEach((i, n_) => { const p = L[n_] && naTela(L[n_][0]); i.style.opacity = p ? L[n_][1].toFixed(2) : 0; if (p) i.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; });
}
const limita2 = (v, a, b) => max(a, min(b, v));
