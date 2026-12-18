// Gera as tabelas da ANALISE-RITMO.md
const R = require('./ritmo.js'), P = require('./ritmo-propostas.js');
const cfgs = [['Hoje (com Maré de principiante)', P.rampa], ['Proposta (Etapa 4)', P.H]];
const fmt = (m, k) => m[k] ? m[k].h + ' h (dia ' + Math.ceil(m[k].dia + 1e-9) + ')' : 'mais de 30 dias';
for (const [nome, c] of cfgs) {
  console.log('\n**' + nome + '**\n\n| Perfil | 100 peixes | Farol | Renda/h no dia 1 | dia 3 | dia 7 | dia 14 |\n|---|---|---|---|---|---|---|');
  for (const p of Object.values(R.PERFIS)) {
    const s = R.simula(c, p, 24 * 30, true), r = s.renda || {};
    console.log(`| ${p.nome} | ${fmt(s.marcos, '100 peixes')} | ${fmt(s.marcos, 'Farol')} | ${r['dia 1']} | ${r['dia 3']} | ${r['dia 7']} | ${r['dia 14']} |`);
  }
}
