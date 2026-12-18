const { run, PROFILES, H } = require('./sim.js');
const C = require('./cfg.js');
const which = process.argv.slice(2);
const KEYS = ['amigo 1', 'caixa 1', 'pet dog', 'pet cat', 'pet parrot', 'Farol', 'amigo 4', 'amigo 8', 'petisco 10', 'petisco 20', 'petisco 30', 'caixa 2', 'caixa 6', 'isca 5', 'isca 8', 'linha 5', 'molinete 5'];
const fmt = (s, hd) => s == null ? '—' : (s / H < 24 ? (s / H).toFixed(1) + ' h' : (s / H).toFixed(0) + ' h') + ' (' + (s / H / hd).toFixed(1) + 'd)';
for (const cname of (process.env.CFGS || 'atual,proposta').split(',')) {
  console.log('\n=== ' + C[cname].name + ' ===');
  for (const [pk, prof] of Object.entries(PROFILES)) {
    const N = 12, acc = {}; let earned = 0, dayRate = {}, stolen = 0, rate10 = 0, rateEnd = 0;
    for (let i = 0; i < N; i++) {
      const { st, milestones } = run(C[cname], prof, 120);
      for (const k of KEYS) (acc[k] ??= []).push(milestones[k]);
      earned += st.earned / N; (globalThis.fe ??= {})[cname+pk] = ((globalThis.fe[cname+pk]) || 0) + (st.fishEarned || 0) / N; for (const d of [1, 7, 30, 90, 120]) dayRate[d] = (dayRate[d] || 0) + (st.daily[d - 1] - (st.daily[d - 2] || 0)) / prof.hoursDay / N; stolen += st.stolen / N;
    }
    const med = (a) => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length < a.length / 2 ? null : b[Math.floor(b.length / 2)]; };
    console.log('\n' + prof.label + ` — ganho em 120 dias: ${earned.toFixed(0)}, roubado: ${stolen.toFixed(0)}`);
    console.log('  dos peixes: ' + ((globalThis.fe||{})[cname+pk]||0).toFixed(0));
    console.log('  moedas/h no dia: ' + Object.entries(dayRate).map(([d, v]) => d + '→' + v.toFixed(0)).join('  '));
    for (const k of KEYS) console.log('  ' + k.padEnd(11) + fmt(med(acc[k]), prof.hoursDay));
  }
}
