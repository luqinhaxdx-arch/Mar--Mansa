// ======================================================== qualidade: do Leve ao Ultra
// Cada recurso liga e desliga sozinho; os quatro níveis são só combinações prontas.
// malha: 0 = facetas simples, 1 = fina, 2 = bem fina (é nela que as texturas e o relevo aparecem)
const NIVEIS = {
	leve: { texturas: "nao", relevo: "nao", arvores: "simples", sombras: "nao", oclusao: "nao", reflexo: "baixo", particulas: "nao", volume: "nao", nitidez: "baixa", brilho: "suave", grao: "sim" },
	medio: { texturas: "sim", relevo: "nao", arvores: "fractais", sombras: "simples", oclusao: "nao", reflexo: "medio", particulas: "poucas", volume: "nao", nitidez: "media", brilho: "suave", grao: "sim" },
	alto: { texturas: "sim", relevo: "sim", arvores: "fractais", sombras: "suaves", oclusao: "sim", reflexo: "medio", particulas: "poucas", volume: "sim", nitidez: "media", brilho: "suave", grao: "sim" },
	ultra: { texturas: "sim", relevo: "sim", arvores: "fractais", sombras: "suaves", oclusao: "sim", reflexo: "alto", particulas: "muitas", volume: "sim", nitidez: "alta", brilho: "suave", grao: "sim" }
};
const OPCOES = [
	["texturas", "Texturas", { nao: "Não", sim: "Sim" }], ["relevo", "Relevo", { nao: "Não", sim: "Sim" }], ["arvores", "Árvores", { simples: "Simples", fractais: "Fractais" }],
	["sombras", "Sombras das ilhas", { nao: "Não", simples: "Simples", suaves: "Suaves" }], ["oclusao", "Sombra nos cantos", { nao: "Não", sim: "Sim" }], ["reflexo", "Reflexo na água", { baixo: "Baixo", medio: "Médio", alto: "Alto" }],
	["particulas", "Partículas", { nao: "Não", poucas: "Poucas", muitas: "Muitas" }], ["volume", "Raios de luz", { nao: "Não", sim: "Sim" }], ["brilho", "Brilho", { nao: "Não", suave: "Suave", forte: "Forte" }],
	["grao", "Granulado", { nao: "Não", sim: "Sim" }], ["nitidez", "Nitidez", { baixa: "Baixa", media: "Média", alta: "Alta" }]
];
const NOME_NIVEL = { leve: "Leve", medio: "Médio", alto: "Alto", ultra: "Ultra" };
const nivelInicial = pedido.get("q") in NIVEIS ? pedido.get("q") : "ultra", Q = { ...NIVEIS[nivelInicial], nivel: nivelInicial };
for (const [k, , v] of OPCOES) if (pedido.get(k) in v) Q[k] = pedido.get(k);
const ultra = () => Q.nivel === "ultra", malhaFina = () => Q.texturas === "sim" || Q.relevo === "sim" ? (ultra() ? 2 : 1) : 0;
const usaProfundidade = () => Q.oclusao === "sim" || Q.volume === "sim";
