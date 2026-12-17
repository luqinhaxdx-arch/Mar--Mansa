const { VIS_DAY, VIS_NIGHT, FISH_H } = require('./sim.js');
const roll = () => 15 + Math.floor(36 * Math.random());
// melhorias de pesca (iguais nas duas versões na Etapa 1)
const FISHING = {
  isca: [[20,100],[50,200],[120,400],[250,800],[500,1500]],
  linha: [[40,150],[150,450],[350,1000]],
  molinete: [[30,120],[120,350],[300,900]],
};
const fishRate = (st) => 3600 / (65 + 142.5 * (1 - .07 * (st.lv.isca || 0))) * (1 - .15 * (1 - [0, .2, .35, .5][st.lv.linha || 0])) / .85;
function baseShop(st, list, pets, farol) {
  const out = [];
  for (const [id, levels] of Object.entries(list)) {
    const L = st.lv[id] || 0; if (L >= levels.length) continue;
    out.push({ name: id + ' ' + (L + 1), fish: levels[L][0], cost: levels[L][1], apply: (s) => s.lv[id] = L + 1 });
  }
  for (const [id, fish, cost] of pets) if (!st.pets[id]) out.push({ name: 'pet ' + id, fish, cost, apply: (s) => s.pets[id] = 1 });
  if (st.boat < 2) out.push({ name: 'Farol', fish: farol[0], cost: farol[1], apply: (s) => s.boat = 2 });
  return out;
}
const PETS = [['dog', 100, 500], ['cat', 120, 750], ['parrot', 150, 1000]];

exports.atual = {
  name: 'Hoje',
  visitRate: (st, night) => (night ? VIS_NIGHT : VIS_DAY) * (1 + [0, 10, 25, 45, 70][st.lv.amigo || 0] / 100),
  cap: (st) => st.boat >= 2 ? 150 : [25, 40, 60][st.lv.caixa || 0],
  steal: (st) => Math.min(4, 1 + Math.floor(st.pile / 12)),
  parrot: () => 1,
  gold: () => Math.round(roll() * .9),
  discovery: () => 5,
  chest: () => 3 + Math.floor(Math.random() * 6),
  fishRate,
  shop: (st) => baseShop(st, { ...FISHING, amigo: [[0,50],[0,150],[0,250],[0,500]], caixa: [[60,250],[200,700]] }, PETS, [100, 1500]),
};

// ---------- Proposta ----------
const P = {
  amigo:   { pct: 12.5, cost: [50, 120, 250, 450, 800, 1400, 2400, 4000], fish: [0, 0, 20, 50, 90, 140, 200, 280] },
  petisco: { pct: 10, base: 60, grow: 1.2 },   // infinito
  caixa:   { caps: [25, 40, 60, 90, 130, 180, 250], cost: [120, 400, 800, 1500, 2600, 4500], fish: [0, 30, 60, 100, 150, 220] },
  farol:   { mult: 1.5, capMult: 4, cost: 2500, fish: 150 },
};
const V = (st) => (1 + P.petisco.pct / 100 * (st.lv.petisco || 0)) * (st.boat >= 2 ? P.farol.mult : 1);
const N = (st) => 1 + P.amigo.pct / 100 * (st.lv.amigo || 0);
exports.P = P; exports.V = V; exports.N = N;
exports.proposta = {
  name: 'Proposta',
  visitRate: (st, night) => (night ? VIS_NIGHT : VIS_DAY) * N(st) * V(st),
  cap: (st) => Math.round(P.caixa.caps[st.lv.caixa || 0] * (st.boat >= 2 ? P.farol.capMult : 1) * V(st)),
  steal: (st) => st.pile < .25 * exports.proposta.cap(st) ? 0 : Math.max(1, Math.round(st.pile * .05)),
  parrot: (st) => 2 * V(st),
  gold: (st) => Math.round(roll() * .9 * V(st) * N(st)),
  discovery: () => 5,
  chest: (st) => Math.round((3 + Math.floor(Math.random() * 6)) * V(st)),
  fishRate,
  shop: (st) => {
    const lv = (id) => P[id].cost.map((c, i) => [P[id].fish?.[i] || 0, c]);
    const o = baseShop(st, { ...FISHING, amigo: lv('amigo'), caixa: lv('caixa') }, PETS, [P.farol.fish, P.farol.cost]);
    const L = st.lv.petisco || 0;
    o.push({ name: 'petisco ' + (L + 1), fish: 0, cost: Math.round(P.petisco.base * P.petisco.grow ** L), apply: (s) => s.lv.petisco = L + 1 });
    return o;
  },
};
