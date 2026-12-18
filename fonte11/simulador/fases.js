// Ritmo por fase: renda, quanto a melhor compra demora para se pagar e para juntar, por horas de jogo.
const R = require('./ritmo.js'), P = require('./ritmo-propostas.js');
const c1 = P[process.env.C1 || 'rampa'], c2 = { ...P[process.env.C2 || 'H'], nome: 'Proposta + barcos futuros', barcos: (process.env.BARCOS || '250000,2500000,25000000').split(',').map(Number) };
const f = (x) => x == null ? '-' : x < 1 ? Math.round(x * 60) + ' min' : x.toFixed(1) + ' h';
for (const c of [c1, c2]) { console.log('\n=== ' + c.nome);
  for (const p of Object.values(R.PERFIS)) { const s = R.simula(c, p, 24 * 60, true);
    console.log(p.nome);
    for (const o of s.fotos || []) console.log(`  ${String(o.h).padStart(3)} h de jogo | renda ${String(o.renda).padStart(7)}/h | melhor compra se paga em ${f(o.retorno).padStart(7)} | junta em ${f(o.juntar).padStart(7)} | barco ${o.barco}`);
    console.log('  marcos:', Object.entries(s.marcos).filter(([k]) => /Farol|Barco|máximo|Isca IV/.test(k)).map(([k, v]) => k + ' ' + v.h + ' h').join(' · '));
  } }
