// ======================================================== hora do dia e clima
// As cores são as do jogo de hoje (céu: Od/kd/Ad/jd; serras: nf; água: Hd), misturadas do mesmo jeito.
const CORES = { // dia, entardecer, noite, tempestade; o céu vai do horizonte para o alto
	ceu: [["#fff1c6", "#ffe09b", "#76bec9", "#94bbbd"], ["#f7edc9", "#ffbd73", "#427ba1", "#558099"], ["#b5dcd8", "#f49a82", "#244782", "#3b5673"],
		["#65b9cb", "#a87197", "#102454", "#243b57"], ["#247f9e", "#48508c", "#07132f", "#101d36"], ["#155a80", "#2b336e", "#040b20", "#0a1326"]],
	serra: [["#92bbbb", "#c08a87", "#1a3756"], ["#bfd1c4", "#ebac8a", "#275276"], ["#6fa6ab", "#95697a", "#102a48"], ["#80b3b4", "#c9867d", "#17365f"]],
	astro: ["#fff4bc", "#ffc07a", "#c6fff4", "#a9c4cf"], ilha: ["#fffaf0", "#ffc9a8", "#4a70a8", "#8fa8bd"], bruma: ["#c3e2d9", "#e5a390", "#1c4068", "#5f7f94"],
	nevoa: ["#e4f3ef", "#f3cdb8", "#355a7c", "#8fa9b5"], nuvem: ["#ffffff", "#ffd3bd", "#8fb4d8", "#8aa0b0"]
};
for (const k in CORES) CORES[k] = Array.isArray(CORES[k][0]) ? CORES[k].map((l) => l.map(rgb)) : CORES[k].map(rgb);

const tempo = {
	hora: pedido.has("h") ? +pedido.get("h") : 9.35, rapido: false, seg: 0, dia: 0,
	modo: pedido.get("clima") || "auto", // auto, limpo, agitado, tempestade, neblina
	noite: 0, entardecer: 0, temporal: 0, agitado: 0, chuva: 0, nevoa: 0, clarao: 0, escuro: 0, raio: -1
};
const NO_CLIMA = { limpo: [0, 0, 0, 0], agitado: [0, 1, 0, 0], tempestade: [1, 1, 1, 0], neblina: [0, 0, 0, .95] };
function passaTempo(dt, seco) {
	tempo.seg += dt, tempo.hora += dt / (tempo.rapido ? 7.5 : 150); // igual ao jogo: um dia inteiro a cada 1 hora
	if (tempo.hora >= 24) tempo.hora -= 24, tempo.dia++;
	const c = J.climaDoJogo(tempo.seg, 7429869, (tempo.hora - 7) * 15e4), h = tempo.hora;
	tempo.noite = c.night, tempo.entardecer = c.dusk;
	const manha = suave(4.6, 6.2, h) * (1 - suave(8.2, 9.2, h)) * (tempo.dia % 5 === 1 ? .8 : 0);
	const [t, m, a, v] = NO_CLIMA[tempo.modo] || [c.storm, c.sea, c.shower, manha];
	const s = seco ? 1 : 1 - exp(-dt * .55), naRegiao = (regiaoAgora.nevoa || 0) * (1 - suave(300, 520, distancia(regiaoAgora)));
	tempo.temporal += (t - tempo.temporal) * s, tempo.agitado += (m - tempo.agitado) * s, tempo.chuva += (a - tempo.chuva) * s;
	tempo.nevoa += (max(v, naRegiao * (1 - tempo.temporal * .6)) - tempo.nevoa) * s;
	tempo.escuro = max(tempo.noite, .77 * tempo.temporal);
	// relâmpago: poucos por minuto e suaves, com a mesma curva do jogo
	const ciclo = 9.6, k = floor(tempo.seg / ciclo), idade = roda(tempo.seg, ciclo) - 2 - J.sorteio(k * 731 + 5)() * 4.6;
	tempo.clarao = pedido.has("raio") ? .8 : tempo.temporal * (idade < 0 ? 0 : exp(-idade * 4) * suave(0, 1, idade * 22));
	if (tempo.clarao > .01 && tempo.raio !== k) tempo.raio = k, novoRaio(k);
	tempo.nome = tempo.temporal > .38 ? "Tempestade" : max(tempo.nevoa) > .45 ? "Neblina" : tempo.agitado > .33 ? "Mar agitado" : c.night > .68 ? "Noite estrelada" : c.dusk > .38 ? h > 12 ? "Entardecer" : "Amanhecer" : "Céu limpo";

	const { noite: N, entardecer: E, temporal: T, escuro: L } = tempo, cor4 = ([d, e, i, p]) => mist(mist(mist(d, e, E), i, N), p, T * (1 - N * .58));
	CORES.ceu.forEach((l, i) => linear(U.uCeu.value[i], cor4(l)));
	CORES.serra.forEach(([d, e, i], k) => linear(U.uSerra.value[k], mist(mist(d, e, E), i, L)));
	for (const [u, k] of [["uCorAstro", "astro"], ["uCorIlha", "ilha"], ["uCorBruma", "bruma"], ["uCorNevoa", "nevoa"], ["uCorNuvem", "nuvem"]]) linear(U[u].value, cor4(CORES[k]));
	U.uHora.value.set(N, E, T), U.uEscuro.value = L, U.uAgitado.value = tempo.agitado, U.uChuva.value = tempo.chuva;
	U.uNevoa.value = max(tempo.nevoa, viagem.nevoa), U.uBanco.value = viagem.nevoa > 0 ? viagem.nevoa ** 3 : 0, U.uRaio.value.x = tempo.clarao;
	// o sol nasce à esquerda e se põe à direita da vista normal, sempre baixo como no desenho do jogo
	const alt = sin((h - 6) / 24 * 2 * PI), dir = (v, fi, el) => v.set(sin(fi * GRAU) * cos(el * GRAU), sin(el * GRAU), -cos(fi * GRAU) * cos(el * GRAU));
	dir(U.uSol.value, -8 + 2.2 * (h - 9.35), 2 + 5.9 * alt), dir(U.uLua.value, -13 + 1.9 * roda(h - 18, 24), 3.4 + 3.4 * max(-.5, -alt));
	U.uAstro.value.copy(N > .5 ? U.uLua.value : U.uSol.value);
	U.uFaseLua.value = roda((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5, 29.530588853) / 29.530588853;
	if (pedido.has("parado")) U.uFaseLua.value = .36;
	U.uForcaLamp.value = suave(.1, .55, L) * (1 + .05 * sin(tempo.seg * 9) * sin(tempo.seg * 5.3));
}
