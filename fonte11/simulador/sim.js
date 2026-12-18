// Simulador da economia de moedas do Maré Mansa (Etapa 1)
// Passo de 10 s de jogo. Perfis definem horas por dia, frequência de coleta e Gold Fish.
const H = 3600;
const RANK_W = [64.918, 23, 8, 3, .9, .09, .08, .01, .002]; // tabela f
const SEA = [43, 33, 23, 17, 11, 4, 4, 1, 0];              // espécies do Mar Aberto por raridade
const FISH_H = 14.5;                                        // medido (isca 0)
// visitas com moeda por hora (analítico × 0.82 medido), sem Amigo: dia / noite
const VIS_DAY = 55 * .82, VIS_NIGHT = 37 * .82;

const PROFILES = {
  ativo:       { hoursDay: 3, night: 0.6, collectEvery: 60,    gold: .85, hook: 1.5, label: 'Ativo (em casa, jogando)' },
  monitorando: { hoursDay: 8, night: 0,   collectEvery: 1800,  gold: .35, hook: 1.1, label: 'Monitorando (2º monitor)' },
  afk:         { hoursDay: 8, night: 0,   collectEvery: 7200,  gold: 0,   label: 'AFK (aba aberta)' },
};

function run(cfg, prof, days = 120, log = false) {
  const st = { coins: 0, pile: 0, fish: 0, t: 0, lv: {}, pets: {}, boat: 1, known: SEA.map(() => 0), earned: 0, stolen: 0, buys: [] };
  let nextRaid = 120 + 180 * Math.random(), nextGold = 750, nextCollect = prof.collectEvery, parrotClock = 0, fishAcc = 0;
  const dt = 10, secDay = prof.hoursDay * H;
  const milestones = {};
  const mark = (k) => { if (!(k in milestones)) milestones[k] = st.t; };
  for (let day = 0; day < days; day++) {
    for (let s = 0; s < secDay; s += dt) {
      st.t += dt;
      const night = s / secDay < prof.night;
      const R = cfg.visitRate(st, night);                 // moedas/h de visitas (antes da caixinha)
      const cap = cfg.cap(st);
      // visitas
      const add = R * dt / H;
      const room = Math.max(0, cap - st.pile);
      st.pile += Math.min(room, add);
      // papagaio pet
      if (st.pets.parrot) { parrotClock += dt; if (parrotClock >= 240) { parrotClock -= 240; const v = cfg.parrot(st); st.coins += v; st.earned += v; } }
      // pirata
      if ((nextRaid -= dt) <= 0) { nextRaid = 120 + 180 * Math.random(); if (!st.pets.cat && st.pile > 0) { const k = Math.min(st.pile, cfg.steal(st)); st.pile -= k; st.stolen += k; } }
      // coleta
      if ((nextCollect -= dt) <= 0) { nextCollect = prof.collectEvery; st.coins += st.pile; st.earned += st.pile; st.pile = 0; }
      // Gold Fish
      if ((nextGold -= dt) <= 0) { nextGold = 540 + 420 * Math.random() + 60; if (Math.random() < prof.gold) { const v = cfg.gold(st); st.coins += v; st.earned += v; } }
      // pesca + descobertas + baús
      fishAcc += cfg.fishRate(st) * dt / H;
      while (fishAcc >= 1) {
        fishAcc--; st.fish++;
        let r = Math.random() * 100, k = 0; while (k < 8 && (r -= RANK_W[k]) > 0) k++;
        if (cfg.fishCoin) { const v0 = cfg.fishCoin(st, k) * (prof.hook || 1), v = cfg.fishToPile ? Math.min(v0, Math.max(0, cfg.cap(st) - st.pile)) : v0; if (cfg.fishToPile) st.pile += v; else { st.coins += v; st.earned += v; } st.fishEarned = (st.fishEarned || 0) + v; }
        if (SEA[k] && Math.random() < 1 - st.known[k] / SEA[k]) { st.known[k]++; const v = cfg.discovery(st, k); st.coins += v; st.earned += v; }
        if (Math.random() < .065) { const v = Math.random() < .37 / .82 ? cfg.chest(st) : 0; st.coins += v; st.earned += v; }
      }
      // compras (o mais barato disponível)
      const opts = cfg.shop(st).filter(o => o.fish <= st.fish);
      opts.sort((a, b) => a.cost - b.cost);
      const o = opts[0];
      if (o && st.coins >= o.cost) { st.coins -= o.cost; o.apply(st); st.buys.push([st.t, o.name, o.cost]); mark(o.name); }
    }
    (st.daily ??= []).push(st.earned);
    // fim do dia: coleta o que sobrou na caixinha ao voltar
    st.coins += st.pile; st.earned += st.pile; st.pile = 0;
  }
  return { st, milestones };
}
module.exports = { run, PROFILES, VIS_DAY, VIS_NIGHT, FISH_H, H };
