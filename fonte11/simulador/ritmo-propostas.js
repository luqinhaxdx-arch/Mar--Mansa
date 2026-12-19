// Variações testadas na análise de ritmo (dez/2026). Ver ANALISE-RITMO.md.
const { HOJE } = require('./ritmo.js');
const rampa = (n) => n < 30 ? 1 / 3 : n < 100 ? 1 / 3 + (2 / 3) * (n - 30) / 70 : 1; // Maré de principiante
const v = (nome, o) => ({ ...HOJE, nome, ...o });
module.exports = {
  rampa: v('Só Maré de principiante', { rampa }),
  A: v('A: rampa + pesca 30% mais rápida + isca 9%', { rampa, espera: 100, iscaPct: .09 }),
  B: v('B: A + caixinha maior + pirata mais leve', { rampa, espera: 100, iscaPct: .09, caps: [60, 90, 130, 180, 250, 350, 500], piraLimiar: .5, piraPct: .02 }),
  C: v('C: B + peixe vale 2× + visita 1,5', { rampa, espera: 100, iscaPct: .09, caps: [60, 90, 130, 180, 250, 350, 500], piraLimiar: .5, piraPct: .02, moedaPeixe: 2.5, valorVisita: 1.5 }),
  D: v('D: C + petisco 15%', { rampa, espera: 100, iscaPct: .09, caps: [60, 90, 130, 180, 250, 350, 500], piraLimiar: .5, piraPct: .02, moedaPeixe: 2.5, valorVisita: 1.5, petiscoPct: 15 }),
};
const base = { rampa, espera: 100, iscaPct: .09, caps: [60, 90, 130, 180, 250, 350, 500], piraLimiar: .5, piraPct: .02 };
Object.assign(module.exports, {
  E: v('E: B + visita vale 2 + peixe 2×', { ...base, valorVisita: 2, moedaPeixe: 2.5 }),
  F: v('F: E + caixinha ainda maior', { ...base, valorVisita: 2, moedaPeixe: 2.5, caps: [90, 130, 180, 250, 350, 500, 700] }),
  G: v('G: visita 2,5 + peixe 2,5× + caixinha F', { ...base, valorVisita: 2.5, moedaPeixe: 3.1, caps: [90, 130, 180, 250, 350, 500, 700] }),
});
Object.assign(module.exports, {
  H: v('H: visita 2 + peixe 2× + caixinha grande', { ...base, valorVisita: 2, moedaPeixe: 2.5, caps: [120, 180, 250, 350, 500, 700, 1000] }),
  I: v('I: visita 2,25 + peixe 2,25× + caixinha grande', { ...base, valorVisita: 2.25, moedaPeixe: 2.8, caps: [120, 180, 250, 350, 500, 700, 1000] }),
});
// Caixinha menor no começo (19/12/2026): o upgrade passa a valer a pena cedo, AFK precisa coletar mais.
const H0 = module.exports.H;
Object.assign(module.exports, {
  J: { ...H0, nome: 'J: H + caixinha 60→1.000', caps: [60, 100, 160, 250, 400, 650, 1000] },
  K: { ...H0, nome: 'K: H + caixinha 80→1.000', caps: [80, 130, 200, 300, 450, 700, 1000] },
  L: { ...H0, nome: 'L: H + caixinha 45→1.000', caps: [45, 80, 130, 220, 380, 620, 1000] },
});
const J0 = module.exports.J;
Object.assign(module.exports, {
  P5: { ...J0, nome: 'P5: J + pirata leva 5% da pilha', piraLimiar: 0, piraPct: .05 },
  P10: { ...J0, nome: 'P10: J + pirata leva 10% da pilha', piraLimiar: 0, piraPct: .10 },
  P15: { ...J0, nome: 'P15: J + pirata leva 15% da pilha', piraLimiar: 0, piraPct: .15 },
});
