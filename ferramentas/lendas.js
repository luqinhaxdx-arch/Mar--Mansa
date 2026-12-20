const { chromium, devices } = require('playwright');
const WARP = () => {
  const rD = Date.now.bind(Date), rP = performance.now.bind(performance);
  let aR = rP(), aV = rP(), speed = 1;
  const v = () => aV + (rP() - aR) * speed;
  performance.now = () => v(); Date.now = () => Math.round(rD() - rP() + v());
  globalThis.__warp = { set speed(s) { aV = v(); aR = rP(); speed = s; } };
};
const SH = (process.env.OUT || 'saida-testes') + '/'; require('fs').mkdirSync(SH + 'lendas', { recursive: true });
const BASE = process.env.BASE || 'http://127.0.0.1:8766/dbg/';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ ...devices['iPhone 15 Pro landscape'] });
  await c.addInitScript(WARP);
  const p = await c.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push('PE ' + e.message + ' @ ' + (e.stack||'').split('\n').slice(1,3).join(' | '))); p.on('console', (m) => m.type() === 'error' && errs.push('CE ' + m.text().slice(0, 200)));
  await p.goto(BASE + 'version.txt');
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mare-mansa-tutorial', JSON.stringify({ done: true })); });
  await p.goto(BASE); await p.waitForTimeout(9000);
  for (let k = 0; k < 20; k++) { const l = p.locator('#mmTut:not([hidden]) .mmNext, text=Pular, text=Entendi').first(); if (await l.isVisible().catch(() => 0)) await l.click({ timeout: 1500 }).catch(() => 0); else break; await p.waitForTimeout(300); }
  // ---- Pirata Dourado → Animal Rush
  const st = () => p.evaluate(() => { const g = __mm.game, s = __mm.save; return { amazon: s.amazon, crossing: g.crossing }; });
  await p.evaluate(() => { const s = __mm.save, k = (id) => s.known[id] ??= { at: 1, best: 2, first: 1, firstVariant: 0, count: 1, forms: { 0: { at: 1, best: 2, first: 1, count: 1 } } };
    for (let i = 0; i < 60; i++) k(i); for (let i = 137; i < 180; i++) k(i); s.total = 1200; });
  const W = process.argv[2] === 'artico' ? -2 : process.argv[2] === 'mar' ? null : -3;
  if (W) { await p.evaluate((w) => __mm.game.steer(w), W); await p.evaluate(() => __warp.speed = 60);
    for (let i = 0; i < 60; i++) { await p.waitForTimeout(700); const s = await p.evaluate(() => !__mm.game.crossing); if (s && i > 3) break; } }
  for (let k = 0; k < 4; k++) { const l = p.locator('text=Pegar presente, text=Entendi, #earnedToast').first(); if (await l.isVisible().catch(() => 0)) await l.click({ timeout: 1500 }).catch(() => 0); await p.waitForTimeout(400); }
  await p.evaluate(() => { for (const d of document.querySelectorAll('dialog[open]')) d.close(); });

  await p.addStyleTag({content:'#mmDaily,#earnedToast{display:none!important}'}).catch(()=>0);
  await p.evaluate(() => __warp.speed = 1);
  const ids = (process.argv[3] || 'boto,iara,mula,boitata,onca,mapinguari,naia').split(',');
  const steps = (process.argv[4] || '2,3,4').split(',').map(Number);
  for (const id of ids) for (const st of steps) {
    await p.evaluate(([id, st]) => { const d = __mm.save.diary; d.notes[id] = { step: st, at: 1, start: 1, repeat: 3600, clueSeed: 5, caught: 0, unread: false, wait: 600, next: 1e12 }; globalThis.mmExtras.startReplay(id); }, [id, st]);
    await p.waitForTimeout(st === 4 ? +(process.env.WAIT || 6000) : 4000);
    await p.screenshot({ path: SH + 'lendas/' + id + '-' + st + '.png' }); console.log('shot', id, st);
    await p.evaluate(() => document.querySelector('#mmReplayChip button')?.click());
    await p.waitForTimeout(300);
  }
  if (process.argv[5] === 'diario') {
    await p.click('#bottles'); await p.waitForTimeout(800);
    await p.click('button[data-volume="4"]'); await p.waitForTimeout(1200);
    await p.screenshot({ path: SH + 'lendas/diario-amz.png' });
    await p.click('button[data-tale="naia"]').catch(()=>0); await p.waitForTimeout(1200);
    await p.screenshot({ path: SH + 'lendas/diario-naia.png' });
    await p.click('button[data-volume="3"]'); await p.waitForTimeout(1000);
    await p.screenshot({ path: SH + 'lendas/diario-exp.png' });
    await p.click('button[data-volume="2"]'); await p.waitForTimeout(800);
    await p.screenshot({ path: SH + 'lendas/diario-garrafas.png' });
    await p.evaluate(() => { for (const d of document.querySelectorAll('dialog[open]')) d.close(); });
    // garrafas: na Amazônia só caem as da Amazônia
    const r = await p.evaluate(async () => { const out = []; const R = Math.random; Math.random = () => 0; for (let k = 0; k < 9; k++) { __warp.speed = 1e3; await new Promise((r) => setTimeout(r, 300)); __warp.speed = 1; globalThis.mmOnCatch({}, 9); out.push(mmExtras.x.bottles.slice()); } Math.random = R; return out.map((e) => e.join(',')); });
    console.log('garrafas', JSON.stringify(r));
  }
  console.log('ERROS', JSON.stringify(errs.slice(0, 10)));
  await b.close();
})();
