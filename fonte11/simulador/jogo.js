// Simulador que roda o PRÓPRIO JOGO, sem desenhar a tela e com o relógio acelerado.
// Nenhuma fórmula é copiada aqui: peixes, visitas, pirata, caixinha, varas, mundos e preços vêm do build.
// Uso (na raiz do repositório):
//   node fonte11/simulador/jogo.js                      -> os três perfis, 14 dias
//   node fonte11/simulador/jogo.js --dias 30 --perfis monitorando,parado --rodadas 3 --json saida.json
// Precisa de Node + Playwright. Não abre o site publicado: tudo é servido da memória em 127.0.0.1.
const fs = require('fs'), os = require('os'), path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '../..');
const URL_LOCAL = 'http://127.0.0.1:8799/';

// horas: jogo ligado por dia · coleta: minutos entre visitas do jogador (esvazia a caixinha e compra)
// toca: acerta a fisgada e espanta bichos · dourado: chance de pegar cada evento dourado
const PERFIS = {
  ativo:       { nome: 'Ativo (4 h por dia, jogando)',        horas: 4,  coleta: 2,   toca: true,  dourado: .85 },
  monitorando: { nome: 'De olho (8 h por dia, 2º monitor)',   horas: 8,  coleta: 30,  toca: false, dourado: .35 },
  parado:      { nome: 'Parado (10 h por dia, olha a cada 3 h)', horas: 10, coleta: 180, toca: false, dourado: 0 },
};

const arg = (nome, padrao) => { const i = process.argv.indexOf('--' + nome); return i < 0 ? padrao : process.argv[i + 1]; };

function montarBuild() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mm-sim-'));
  execFileSync('python3', ['-I', path.join(RAIZ, 'fonte12/build12.py')], { cwd: RAIZ, env: { ...process.env, MM_DEBUG: path.join(dir, 'index.html') }, stdio: 'ignore' });
  return path.join(dir, 'index.html');
}

// relógio e sorteios sob controle do simulador (roda antes de qualquer código do jogo)
function relogio(semente) {
  let agora = Date.UTC(2027, 0, 4, 12), s = semente;
  const inicio = agora, real = Date;
  globalThis.__passa = (seg) => { agora += seg * 1000; };
  globalThis.Date = class extends real {
    constructor(...a) { a.length ? super(...a) : super(agora); }
    static now() { return agora; }
  };
  performance.now = () => agora - inicio;
  Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// tudo abaixo roda dentro da página
function instalar(perfil) {
  globalThis.requestAnimationFrame = () => 0;
  const m = globalThis.__mm, G = m.game, C = globalThis.mmCoins, p = C.S;
  const marcos = {}, fotos = [];
  // o jogo tem um "batimento" próprio que chamaria o tick sozinho: só o simulador pode andar o tempo
  const andar = G.tick.bind(G);
  let ultimo = andar(0, Date.now());
  G.tick = () => ultimo;
  let jogado = 0, ultimaColeta = 0, visto = {};
  const dourados = { mare: 0, animal: 0, pesca: 0 };
  const marca = (k) => { marcos[k] ??= +(jogado / 3600).toFixed(2); };
  const sorte = () => Math.random() < perfil.dourado;

  // rotas do jogo para os outros mares: -2 = Ártico, -3 = Amazônia (o jogo recusa se não puder)
  let destino = 0;
  function viajar(mundo) {
    if (destino >= mundo || G.crossing) return;
    try { G.steer(mundo === 2 ? -3 : -2); destino = mundo; } catch {}
  }

  const tem = (id) => p.upg[id] || 0;
  function comprar() {
    for (let guarda = 0; guarda < 60; guarda++) {
      const peixes = G.book.total || 0, renda = m.mmRate(p);
      // barcos primeiro
      if (!p.farol && peixes >= 100 && p.coins >= 3500) {
        p.coins -= 3500; p.farol = true; p.active = true; G.book.gear.cabin = true;
        p.companions = Object.keys(p.pets).slice(0, 2); marca('Farol'); continue;
      }
      const amz = Object.keys(G.book.known).filter((k) => mmSpecies[k]?.amazon).length;
      if (p.farol && !p.chalana && peixes >= 1500 && amz >= 30 && p.coins >= 1e5) {
        p.coins -= 1e5; p.chalana = true; p.ch = 1; p.active = true; G.book.gear.chalana = 1;
        p.companions = Object.keys(p.pets).slice(0, 3); marca('Chalana'); continue;
      }
      if (p.chalana && (p.rods || 0) < 2) {
        const preco = [6e4, 12e4][p.rods || 0];
        if (p.coins >= preco) { p.coins -= preco; p.rods = (p.rods || 0) + 1; p.rodSt ??= [0, 0]; G.book.gear.rods = p.rods; G.book.gear.rodSt = [...p.rodSt]; marca('Vara ' + p.rods); continue; }
      }
      // pets: parado quer o gato primeiro; quem joga, o cachorro
      const ordem = perfil.toca ? ['dog', 'cat', 'parrot'] : ['cat', 'dog', 'parrot'];
      const pet = ordem.find((id) => !p.pets[id]);
      if (pet && peixes >= C.PETS[pet].need && p.coins >= C.PETS[pet].price) {
        p.coins -= C.PETS[pet].price; p.pets[pet] = { skins: [0], skin: 0 };
        if (!p.active) p.pet ??= pet;
        else if ((p.companions ??= []).length < (p.ch ? 3 : 2)) p.companions.push(pet);
        marca(C.PETS[pet].name); continue;
      }
      // melhorias: a que se paga mais rápido
      let melhor = null;
      for (const u of C.UPG) {
        const nivel = tem(u.id), lv = u.levels[nivel];
        if (!lv || peixes < lv[0]) continue;
        let ganho = m.mmRate(p, { [u.id]: nivel + 1 }) - renda;
        // caixinha: vale o que hoje transborda entre uma visita do jogador e outra
        if (u.id === 'caixa') {
          const cabe = m.mmCapFor(p), novo = m.mmCapFor(p, nivel + 1), junta = renda * perfil.coleta / 60;
          ganho = Math.max(0, Math.min(novo, junta) - Math.min(cabe, junta)) * 60 / perfil.coleta;
        }
        // linha e molinete não entram na renda por inteiro: vale um palpite
        if (u.id === 'molinete') ganho = renda * .03;
        const horas = lv[1] / Math.max(1e-9, ganho);
        if (!melhor || horas < melhor.horas) melhor = { u, custo: lv[1], horas };
      }
      // guardando para barco, só compra o que se paga logo
      const limite = !p.farol ? 3 : !p.chalana ? 24 : 1e9;
      if (!melhor || melhor.horas > limite || p.coins < melhor.custo) break;
      p.coins -= melhor.custo; p.upg[melhor.u.id] = tem(melhor.u.id) + 1;
    }
  }

  function coletar() {
    const b = document.getElementById('mmCoinHit');
    for (const tipo of ['pointerdown', 'click']) b.dispatchEvent(new PointerEvent(tipo, { bubbles: true, button: 0 }));
  }

  function presente() {
    mmDaily?.();
    const caixa = document.getElementById('mmDaily');
    if (!caixa) return;
    const b = [...caixa.querySelectorAll('button')].find((x) => /Pegar/.test(x.textContent));
    b?.click(); caixa.remove();
  }

  // um segundo de jogo
  function passo() {
    __passa(1); jogado++;
    let f = ultimo = andar(1, Date.now());
    if (destino && !f.crossing && (f.world ?? +!!f.polar) === destino) marca(destino === 2 ? 'Amazônia' : 'Ártico');
    const t = G.t;
    const g = G.gold;
    if (g) {
      // Peixe Dourado: aparece, o jogador pega (ou não) e recolhe as moedas
      g.update(f);
      if (g.bite && !visto.bite) { visto.bite = 1; if (sorte()) { G.t = g.bite.start + g.bite.duration * .55; g.strike(); G.t = t; } }
      if (!g.bite) visto.bite = 0;
      const bando = g.flock;
      if (bando && !bando.visto) {
        bando.visto = 1; bando.got = bando.cap;
        bando.birds.forEach((x) => { x.paid = true; });
        C.payBird(bando.cap, 0, 0); bando.deadline = Date.now() + 5000;
      }
    }
    const caca = G.book.predator;
    if (caca?.pending && caca !== visto.caca) {
      visto.caca = caca;
      if (caca.gold ? sorte() : perfil.toca) document.getElementById('huntHit').onclick({ stopPropagation() {}, detail: 0 });
    }
    const pir = p.pirateClock?.raid;
    if (pir && !pir.resolved && pir.at !== visto.pir) {
      visto.pir = pir.at;
      const b = document.getElementById('pirateHit');
      if (pir.gold ? sorte() : perfil.toca) { b.hidden = false; b.onclick({ stopPropagation() {}, detail: 0 }); }
    }
    if (p.tide !== visto.tide) { visto.tide = p.tide; if (p.tide) dourados.mare++; }
    if (p.rush && p.rush !== visto.rush) { visto.rush = p.rush; dourados.animal++; }
    if (p.fishingUntil > t && !visto.pesca) dourados.pesca++;
    visto.pesca = p.fishingUntil > t;
    if (perfil.toca) {
      if (G.phase === 'bite' && !G.p.mmDone) { G.t = G.p.atBite + G.p.phases.bite * .55; G.strike(); G.t = t; }
      for (const r of mmRodsState.list) if (r.ph === 'bite') r.tap = true;
    }
  }

  globalThis.__sim = {
    dia(n) {
      presente();
      for (let s = 0; s < perfil.horas * 3600; s++) {
        passo();
        if (jogado - ultimaColeta >= perfil.coleta * 60) {
          ultimaColeta = jogado; coletar(); comprar();
          if (mmAmzReq()[2]) viajar(2); else if (Object.keys(G.book.known).length >= 50) viajar(1);
        }
        if ((G.book.total || 0) >= 100) marca('100 peixes');
      }
      __passa((24 - perfil.horas) * 3600); // jogo fechado: o relógio anda, nada é pescado
      fotos.push({ dia: n, renda: m.mmRate(p), ganho: Math.round(p.earned || 0), moedas: Math.round(p.coins), peixes: G.book.total || 0,
        especies: Object.keys(G.book.known).length, caixaCheiaMin: Math.round(m.mmCapFor(p) / m.mmRate(p) * 60), niveis: { ...p.upg } });
      return { marcos, fotos, dourados, roubado: Math.round(p.stolen || 0) };
    },
  };
}

async function rodar(navegador, html, chave, dias, semente) {
  const perfil = PERFIS[chave];
  const contexto = await navegador.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' });
  await contexto.addInitScript(relogio, semente);
  await contexto.route('**/*', (r) => r.request().url() === URL_LOCAL
    ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: html })
    : r.fulfill({ status: 404, body: '' }));
  const pagina = await contexto.newPage(), erros = [];
  pagina.on('pageerror', (e) => erros.push(e.message));
  await pagina.goto(URL_LOCAL);
  await pagina.waitForFunction(() => globalThis.__mm && globalThis.mmCoins && document.getElementById('huntHit'));
  await pagina.evaluate(instalar, perfil);
  let saida;
  for (let d = 1; d <= dias; d++) saida = await pagina.evaluate((n) => __sim.dia(n), d);
  await contexto.close();
  return { ...saida, erros };
}

const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
const meio = (a) => { const b = a.filter((x) => x != null).sort((x, y) => x - y); return b.length * 2 > a.length ? b[b.length >> 1] : null; };

(async () => {
  const dias = +arg('dias', 14), rodadas = +arg('rodadas', 1);
  const perfis = arg('perfis', Object.keys(PERFIS).join(',')).split(',');
  const html = fs.readFileSync(arg('build', null) || montarBuild(), 'utf8');
  const navegador = await chromium.launch();
  const tudo = {};
  await Promise.all(perfis.map(async (k) => {
    tudo[k] = [];
    for (let i = 0; i < rodadas; i++) tudo[k].push(await rodar(navegador, html, k, dias, 1000 + i));
  }));
  await navegador.close();
  for (const k of perfis) {
    const r = tudo[k];
    console.log('\n=== ' + PERFIS[k].nome + (rodadas > 1 ? ` (meio de ${rodadas} rodadas)` : ''));
    const nomes = [...new Set(r.flatMap((x) => Object.keys(x.marcos)))];
    const linhas = nomes.map((n) => [n, meio(r.map((x) => x.marcos[n]))]).filter((x) => x[1] != null).sort((a, b) => a[1] - b[1]);
    for (const [n, h] of linhas) console.log(`  ${n.padEnd(16)} ${String(h).padStart(7)} h de jogo (dia ${Math.floor(h / PERFIS[k].horas) + 1})`);
    for (const d of [1, 3, 7, 14, 30, 60].filter((d) => d <= dias)) {
      const v = (campo) => meio(r.map((x) => x.fotos[d - 1][campo]));
      console.log(`  dia ${String(d).padStart(2)}: ganho ${fmt(v('ganho'))} · renda ${fmt(v('renda'))}/h · caixinha enche em ${v('caixaCheiaMin')} min · ${fmt(v('peixes'))} peixes`);
    }
    const d = (c) => meio(r.map((x) => x.dourados[c]));
    console.log('  roubado pelo pirata: ' + fmt(meio(r.map((x) => x.roubado))) + ` · dourados pegos: ${d('mare')} Maré, ${d('animal')} Animal Rush, ${d('pesca')} Fishing Rush`);
    const erros = [...new Set(r.flatMap((x) => x.erros))];
    if (erros.length) console.log('  ERROS:', erros.slice(0, 5));
  }
  if (arg('json', null)) fs.writeFileSync(arg('json'), JSON.stringify(tudo));
})();
