const R = require('./ritmo.js'), P = require('./ritmo-propostas.js');
for (const c of [R.HOJE, P.H]) { console.log('\n=== ' + c.nome);
  for (const p of Object.values(R.PERFIS)) { const s = R.simula(c, p, 24 * 30, true);
    console.log(p.nome.padEnd(32), Object.entries(s.marcos).map(([k, v]) => k + ' dia ' + Math.ceil(v.dia + 1e-9)).join(' · '));
    console.log(''.padEnd(32), 'renda/h', JSON.stringify(s.renda), 'gasto em melhorias', Math.round(s.gastoUpg), 'lv', JSON.stringify(s.lv)); } }
