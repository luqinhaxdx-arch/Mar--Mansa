// O boneco que vem no modelo do barco nunca aparece: ele é só o guia de onde o pescador segura a vara (veja tripula.js).
// Aqui a vara dele chega mais perto do corpo e o banco passa a ter a altura e o lugar que cada barco pedir (boat.assento e boat.avante; boat.apoio é onde a vara descansa). Só vale para esta cena: o jogo atual não muda.
const VARA = [.6, .62, .1];
export function acertaGuia(jogo) {
	const troca = (velho, novo) => { const q = jogo.split(velho).length - 1; if (q !== 1) throw Error(`guia do pescador: esperava 1 e achei ${q} de ${velho}`); jogo = jogo.replace(velho, novo); };
	troca("al(c, .697, .62, .312)", `al(c, ${VARA})`), troca("l.position.set(.697, .62, .312)", `l.position.set(${VARA})`), troca("1.502 + .185", "(e.assento ?? 1.502) + .185"), troca("1.38 - 1.63 * O", "(e.avante ?? 1.38) - 1.63 * O"), troca("v = il(1.99, 1.73, -.48)", "v = e.apoio = il(1.99, 1.73, -.48)");
	return jogo;
}
