// Simulador de ritmo (dez/2026): quanto tempo cada perfil leva até os marcos (Cachorro, Farol...)
// Uso: node fonte11/simulador/ritmo.js [config,...]   (configs: hoje, proposta)
// Passo de 1 minuto de jogo. Calibrado com o jogo real (save zerado, ~14 peixes/h no início,
// ~45 visitas/h de dia e ~30 à noite; dia do mar de 1 h).

const SPECIES = 136; // espécies do Mar Aberto
const speciesAt = (fish) => SPECIES * (1 - Math.exp(-fish / 280)); // curva medida (47 espécies com ~100 peixes)

const PERFIS = {
  ativo:       { nome: 'Ativo (12 h por dia)',        horasDia: 12, coleta: 2,   gold: .85, nota: 2.1, pet1: 'dog' },
  monitorando: { nome: 'Monitorando (2º monitor)',     horasDia: 10, coleta: 30,  gold: .35, nota: 1.15, pet1: 'dog' },
  afk:         { nome: 'AFK (24 h, coleta a cada 3 h)', horasDia: 24, coleta: 180, gold: 0,   nota: 1,    pet1: 'cat' },
};

const HOJE = {
  nome: 'Jogo de hoje',
  visitasH: 40, valorVisita: 1, amigoPct: 12.5, petiscoPct: 10,
  espera: 142.5, fixo: 65, iscaPct: .07, rampa: false,
  escapes: [0, .2, .35, .5, .65, .8], escapeBase: .17,
  moedaPeixe: 1.24, descoberta: 8, // calibrado: save zerado real fez ~640 moedas em 7 h (AFK, coleta a cada 30 min)
  goldMedia: 32,
  caps: [25, 40, 60, 90, 130, 180, 250], capFarol: 4, farolMult: 1.5,
  farol: [100, 3500],
  precos: {
    amigo:    [[0, 50], [0, 120], [20, 250], [50, 450], [90, 800], [140, 1400], [200, 2400], [280, 4e3]],
    caixa:    [[0, 120], [30, 400], [60, 800], [100, 1500], [150, 2600], [220, 4500]],
    isca:     [[20, 100], [50, 250], [120, 600], [250, 1400], [500, 3e3], [800, 6e3], [1200, 12e3], [1800, 24e3]],
    linha:    [[40, 150], [150, 500], [350, 1500], [700, 4e3], [1200, 1e4]],
    petisco:  Array.from({ length: 150 }, (_, t) => [0, Math.round(60 * 1.2 ** t)]),
    gelo:     Array.from({ length: 150 }, (_, t) => [500, Math.round(300 * 1.18 ** t)]),
  },
  geloPct: .25,
  pets: { dog: [100, 650], cat: [120, 1000], parrot: [150, 1300] },
  papagaioVisitasH: 30, // 2 visitas a cada 4 min
};

const aBordo = (s, id) => !!s.pets[id] && (s.farol || s.pet1 === id);
function novoEstado() { return { t: 0, moedas: 0, pilha: 0, ganho: 0, peixes: 0, esp: 0, lv: {}, farol: false, pets: {}, marcos: {}, roubo: 0, gastoUpg: 0 }; }
const L = (s, id) => s.lv[id] || 0;
const V = (c, s) => c.valorVisita * (1 + c.petiscoPct / 100 * L(s, 'petisco')) * (s.farol ? c.farolMult : 1) * (1 + .003 * s.esp) * (c.barcoMult || 2) ** (s.barco || 0);
function peixesH(c, s) {
  let espera = c.espera * (1 - c.iscaPct * L(s, 'isca'));
  if (c.rampa) espera *= c.rampa(s.peixes);
  return 3600 / (c.fixo + espera) * (1 - c.escapeBase * (1 - c.escapes[L(s, 'linha')]));
}
function rendaH(c, s, p) { // moedas por hora (sem descobertas), para decidir compras
  const vis = c.visitasH * (1 + c.amigoPct / 100 * L(s, 'amigo')) + (aBordo(s, 'parrot') ? c.papagaioVisitasH : 0);
  const peixe = peixesH(c, s) * c.moedaPeixe * p.nota * (1 + c.geloPct * L(s, 'gelo'));
  const gold = 4.8 * p.gold * c.goldMedia * (1 + c.amigoPct / 100 * L(s, 'amigo')) / c.valorVisita;
  return (vis + peixe + gold) * V(c, s);
}
const cap = (c, s) => c.caps[L(s, 'caixa')] * (s.farol ? c.capFarol : 1) * V(c, s);

function opcoes(c, s) {
  const o = [];
  for (const [id, niveis] of Object.entries(c.precos)) {
    const n = L(s, id), lv = niveis[n];
    if (lv && s.peixes >= lv[0]) o.push({ id, custo: lv[1], aplica: () => { s.lv[id] = n + 1; } });
  }
  return o;
}

function simula(c, p, horasMax = 24 * 14, longo = false) {
  const s = novoEstado();
  let ultimaColeta = 0, prox = 0, hJogo = 0;
  const marca = (k) => { if (!(k in s.marcos)) s.marcos[k] = { h: +(hJogo / 60).toFixed(1), dia: +(s.t / 60 / 24).toFixed(2) }; };
  for (s.t = 0; s.t < horasMax * 60; s.t++) {
    const hDia = (s.t / 60) % 24;
    if (longo) for (const d of [1, 3, 7, 14, 30]) if (s.t === d * 24 * 60 - 1) (s.renda ??= {})['dia ' + d] = Math.round(rendaH(c, s, p));
    if (longo && hDia < p.horasDia && [2, 6, 12, 24, 48, 96, 168, 300].includes(hJogo / 60 + 1 / 60) ) {}

    if (hDia >= p.horasDia) continue; // fora da sessão
    hJogo++;
    if (longo && [2, 6, 12, 24, 48, 96, 168, 300].includes(hJogo / 60)) (s.fotos ??= []).push({ h: hJogo / 60, renda: Math.round(rendaH(c, s, p)), retorno: s.ultimaMelhor?.retorno, juntar: s.ultimaMelhor?.juntar, barco: s.farol ? 1 + (s.barco || 0) : 0, lv: { ...s.lv } });
    // visitas e peixes caem na caixinha
    const visH = c.visitasH * (1 + c.amigoPct / 100 * L(s, 'amigo')) + (aBordo(s, 'parrot') ? c.papagaioVisitasH : 0);
    const peixesMin = peixesH(c, s) / 60;
    const entra = (visH / 60 + peixesMin * c.moedaPeixe * p.nota * (1 + c.geloPct * L(s, 'gelo'))) * V(c, s);
    s.pilha = Math.min(cap(c, s), s.pilha + entra);
    // descobertas (carteira)
    s.peixes += peixesMin;
    const e2 = speciesAt(s.peixes); s.moedas += (e2 - s.esp) * c.descoberta; s.ganho += (e2 - s.esp) * c.descoberta; s.esp = e2;
    // Gold Fish (carteira)
    const g = 4.8 / 60 * p.gold * c.goldMedia * (1 + c.amigoPct / 100 * L(s, 'amigo')) * V(c, s) / c.valorVisita; s.moedas += g; s.ganho += g; // o Gold Fish não sobe com o valor base da visita
    // pirata (a cada ~3,5 min, sem gato)
    if (!aBordo(s, 'cat') && s.t % 4 === 0 && s.pilha >= 1) { const r = s.pilha >= cap(c, s) * (c.piraLimiar ?? .25) ? s.pilha * (c.piraPct ?? .05) : 1; s.pilha -= r; s.roubo += r; }
    // coleta
    if (hJogo - ultimaColeta >= p.coleta) { ultimaColeta = hJogo; s.moedas += s.pilha; s.ganho += s.pilha; s.pilha = 0; }
    // marcos
    if (s.peixes >= 100) marca('100 peixes');
    // compras: pets e Farol têm prioridade quando liberados; melhorias se o retorno vier em até 3 h
    if (hJogo >= prox) {
      prox = hJogo + 5;
      if (!s.farol && s.peixes >= c.farol[0] && s.moedas >= c.farol[1]) { s.moedas -= c.farol[1]; s.farol = true; marca('Farol'); }
      const nb = s.farol && c.barcos?.[s.barco || 0];
      if (nb && s.moedas >= nb) { s.moedas -= nb; s.barco = (s.barco || 0) + 1; marca('Barco ' + (s.barco + 2)); }
      for (const [id, [need, preco]] of Object.entries(c.pets)) if (!s.pets[id] && s.peixes >= need && s.moedas >= preco && (s.farol ? id !== p.pet1 : id === p.pet1)) { s.moedas -= preco; s.pets[id] = 1; s.pet1 ??= id; marca('pet ' + id); }
      for (let k = 0; k < 4; k++) {
        const base = rendaH(c, s, p), cands = opcoes(c, s).map((o) => {
          const lv = { ...s.lv }; o.aplica(); const ganho = rendaH(c, s, p) - base; const capNovo = cap(c, s); s.lv = lv;
          // caixinha: vale pelo que deixa de transbordar entre coletas
          const extraCap = o.id === 'caixa' ? Math.max(0, Math.min(capNovo, base * p.coleta / 60) - cap(c, s)) * 60 / p.coleta : 0;
          return { ...o, retorno: o.custo / Math.max(1e-9, ganho + extraCap) };
        }).sort((a, b) => a.retorno - b.retorno);
        const b = cands[0];
        // guardando para o Farol: só compra o que se paga rápido
        const proxBarco = s.farol && c.barcos?.[s.barco || 0];
        const limite = s.farol ? (longo ? (proxBarco ? 8 : 1e9) : 6) : 3;
        if (longo && k === 0) s.ultimaMelhor = b ? { retorno: b.retorno, juntar: b.custo / Math.max(1, base) } : null;
        if (!b || b.retorno > limite || s.moedas < b.custo) break;
        s.moedas -= b.custo; s.gastoUpg += b.custo; b.aplica();
      }
    }
    if (!longo && s.farol && Object.keys(s.pets).length >= 2) break;
    if (longo) {
      const fin = ['amigo', 'caixa', 'isca', 'linha'].every((id) => L(s, id) >= c.precos[id].length);
      fin && marca('melhorias com fim no máximo');
      L(s, 'isca') >= 4 && marca('Isca IV');
      s.esp >= 100 && marca('100 espécies');
    }
  }
  return s;
}

module.exports = { HOJE, PERFIS, simula, rendaH, peixesH, speciesAt };

if (require.main === module) {
  const CFGS = { hoje: HOJE };
  try { Object.assign(CFGS, require('./ritmo-propostas.js')); } catch (e) {}
  for (const nome of (process.argv[2] || Object.keys(CFGS).join(',')).split(',')) {
    const c = CFGS[nome]; console.log('\n=== ' + c.nome);
    for (const p of Object.values(PERFIS)) {
      const s = simula(c, p);
      const m = Object.entries(s.marcos).map(([k, v]) => k + ' ' + v.h + ' h de jogo (dia ' + Math.ceil(v.dia + 1e-9) + ')').join(' · ');
      console.log(p.nome.padEnd(32), m);
    }
  }
}
