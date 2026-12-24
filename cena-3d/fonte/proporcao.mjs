// Braços do pescador do barco com as medidas do pescador de terra. No modelo do jogo a vara fica longe do corpo e o antebraço esquerdo
// saía com mais que o dobro do tamanho. Aqui a vara chega mais perto e ombro, cotovelo e mão são refeitos. Só vale para esta cena: o jogo atual não muda.
const VARA = [.6, .62, .1], BRACO = .385, ANTE = .37; // onde a vara fica; tamanho do braço e do antebraço
const DIR = { ombro: [.048, .702, .38], mao: [VARA[0] - .017, VARA[1] - .012, VARA[2] + .06], polo: [0, -1, .7] }, ESQ = { ombro: [.1, .702, -.36], mao: [VARA[0] + .118, VARA[1] + .14, VARA[2]], polo: [0, -1, -.35] };
const n3 = (v) => +v.toFixed(3), soma = (a, b, k) => a.map((v, i) => v + b[i] * k), ponto = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
function cotovelo({ ombro, mao, polo }) { // dobra o braço para o lado do polo, com os tamanhos certos
	const d = soma(mao, ombro, -1), D = Math.min(Math.sqrt(ponto(d, d)), BRACO + ANTE - .002), n = d.map((v) => v / Math.sqrt(ponto(d, d))), p = soma(polo, n, -ponto(polo, n)), P = Math.sqrt(ponto(p, p));
	const a = (BRACO ** 2 + D * D - ANTE ** 2) / (2 * D); return soma(soma(ombro, n, a), p, Math.sqrt(Math.max(0, BRACO ** 2 - a * a)) / P).map(n3);
}
export function acertaBracos(jogo) {
	const D = [DIR.ombro, cotovelo(DIR), DIR.mao].map((v) => v.map(n3)), E = [ESQ.ombro, cotovelo(ESQ), ESQ.mao].map((v) => v.map(n3));
	const troca = (velho, novo, vezes = 1) => { const [a, b] = [velho, novo], q = jogo.match(a)?.length || 0; if (q !== vezes) throw Error(`braço do pescador: esperava ${vezes} e achei ${q} de ${a}`); jogo = jogo.replace(a, b); };
	const _ = "\\s*", re = (t) => new RegExp(t.replace(/[.*+?()[\]{}|]/g, "\\$&").replace(/ /g, _), "g");
	troca(re("l = [ .048, .702, .38 * e ], u = [ n ? .276 : .442, .422, n ? .57 : -.36 ], d = [ n ? .68 : .835, n ? .608 : .785, n ? .38 : .313 ];"), `[l, u, d] = n ? ${JSON.stringify(D)} : ${JSON.stringify(E)};`);
	troca(re("pl(a, r || s, l, u, .207, .16), G(a, r || s, ...l, .202), G(o, r || s, ...u, .17), pl(o, c, u, d, .169, .135);"), "pl(a, r || s, l, u, .175, .148), G(a, r || s, ...l, .18), G(o, r || s, ...u, .15), pl(o, r || s, u, d, .15, .125);"); // a manga é de um tom só
	troca(re("let f = il(...d).lerp(il(...u), .17);"), "let f = il(...d).lerp(il(...u), .34); r || pl(o, 13602608, [...il(...d).lerp(il(...u), .46)], [...il(...d).lerp(il(...u), .3)], .156, .156);"); // punho dobrado, como o de terra
	troca(re("[...f], d, .144, .133)"), "[...f], d, .118, .124)"), troca(re("...d, .166, .163, .164)"), "...d, .146, .143, .144)"), troca(re("d[0] - .025, d[1] + .094, d[2] + .012, .081)"), "d[0] - .022, d[1] + .082, d[2] + .01, .071)");
	troca(re("il(.048, .702, .38), s = il(.276, .422, .57), c = il(.68, .608, .38)"), `il(${D[0]}), s = il(${D[1]}), c = il(${D[2]})`);
	troca(re("al(c, .697, .62, .312)"), `al(c, ${VARA})`), troca(re("l.position.set(.697, .62, .312)"), `l.position.set(${VARA})`);
	return jogo;
}
