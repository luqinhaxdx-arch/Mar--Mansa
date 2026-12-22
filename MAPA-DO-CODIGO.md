# Mapa do código do Maré Mansa

Para achar cada sistema sem reler o jogo inteiro. Linhas = `fonte12/base-11.5.2.html` (a base, nunca editada).
Os nomes de função são os da base minificada (curtos, como `dd`, `Uy`). Os patches trocam texto com `once(velho, novo)`.

## Como o jogo é montado

`fonte12/build12.py` lê a base e roda, nesta ordem: `patches.py` → `amazonia.py` → `fantasias.py` →
`animacoes.py` → `chalana.py` → `audio.py` → `lote1.py`. Cada arquivo troca trechos da base (ou do que o
anterior já trocou). Saída: `index.html` e `version.txt`.

Dentro da base, o código fica num `<script type="module">` (linha 1322 até 30165), em regiões:

| Região | Linhas | O que é |
|---|---|---|
| `public/v4/bonus.js` | 1322 | bônus dourados (Maré dourada, `freeGold`, `reserve`) |
| `public/v4/rush.js` | 1398 | Fishing Rush (`rushState`) |
| `public/v4/predator.js` | 1497 | tubarão/orca e o castigo (`fishingUntil`, botão de espantar) |
| `public/v4/pirate.js` | 1619 | relógio do papagaio pirata (`pirate()`) |
| `public/v4/heartbeat.js` | 1688 | pulso de vida da aba |
| `public/v4/guide.js` | 1737 | tutorial e dicas da Benedita (`chapters()`, dicas em 1776-1790) |
| `public/v4/porto.js` | 1991 | o resto do jogo (todo minificado) |

## Sistemas

| Sistema | Onde na base | Função / nome | Patches |
|---|---|---|---|
| **Save / `localStorage`** | 29456-29490 | `Rv`/`zv` (chaves), `$` (o save), `Kv()` grava, `globalThis.mmSave = Kv` | `build12.py` troca `Rv`/`zv` (não mexer) |
| Chaves extras | 16791 celular, 17065 extras, 19393 moedas, 20566 tutorial | `mare-mansa-celular`, `-extras`, `-moedas`, `-tutorial` | — |
| Backup antigo (4 chaves) | 16850-16990 | `Du()`: `T()` caixa, `w()` valida, botões `data-bk` | — |
| Exportar / importar save (todas as chaves) | — | `mmSaveBox`, `mmSaveExport`, `mmSaveRead` | `lote1.py` item 8 |
| Zerar partida | 29856-29870 | dentro de `Uy()` | — |
| **Configurações** (tela) | 29813-29870 | `Uy()`; `${globalThis.mmSettings?.()}` junta blocos de outros módulos | `audio.py` (volume), `lote1.py` |
| FPS / qualidade | 28945 `rv()` padrão, 29471 celular, 29826 botões | `$.limit`, `$.quality`, `Zv()` modo eco, `Qv()` aplica, `pb()` máx. | `patches.py` linha 3 (piscadas), `lote1.py` item 7 |
| **Pesca e fisgada** | 15558 Gold Fish; 17146-17200 botão "!" | `Dl()` (fisgada dourada), `ju()` cria `#mmHook` | `patches.py` 130 (fisgada perfeita e lendas) |
| Moedas do peixe | 19436 | dentro de `dd()`: `ht("+N moedas", "Pelo peixe, na caixinha")` | `chalana.py` 133 (varas extras) |
| **Visitas** (bichos) | 19815 | `globalThis.mmVisit` dentro de `dd()`; caixa de visitas `rd` em 19239 | `patches.py` 26, `amazonia.py` 617-647 |
| **Pirata** | 1619 (relógio), 1675 (quanto leva) | `pirate()`; ladrão desenhado em `dd()` | `patches.py` 115 e 345; `amazonia.py` 638 (macaco) |
| **Caixinha** (pilha no barco) | 20296-20540 | `dd()`: `mt()` texto que sobe, `ht()` texto de moedas, `yt()` aviso `#mmCoinToast`, balão `#mmCoinHit .mmPill` | `patches.py` 26, `lote1.py` item 6 (`mmFloatFix`) |
| **Loja** | 19452-19640 (melhorias), 15668 (itens) | `dd()`: `openShop: Pt`; itens com `cost` e `minutes` | `patches.py` 26 |
| **Pets** | 18010 cão, 18470 gato, 18931 papagaio (3D); preço 19552-19630 | `ze.build`, `Ke()` lugar no barco | `amazonia.py` 740-876 (macaco), `chalana.py` 83 |
| **Barcos** | 19239 `nd` (preço do Farol), `cd()` troca de barco | `cd(e, t, n)`, `_e` velocidade | `chalana.py` (Chalana), `patches.py` 377 (Farol mais rápido) |
| **Mapas** | `rh()` posição, `bh()` Mar Aberto, `Nh()` Ártico, 2223 regiões `r()`/`n()` | `jh()` barquinho, `Vy()` redesenha | `amazonia.py` 7-29 e 430-475 (`mmAmzMap`, `amazonia/mapa.js`) |
| Viagem entre mundos | 28998-29130 (`_y`, `steer()` 29067), 29182 `fv()` (quadro do mundo) | `ub.world`, `mmFlow()`, `mmBW($)` | `amazonia.py` 357-399 |
| **Clima e hora** | 17056-17145 | `ju()`: `mmMist`, `mmMoon`, `mmSky` (guarda `mmCold`), `mmPhase` (nome da fase) | `amazonia.py` 603-615 (céu e chuva da floresta), `lote1.py` item 2 |
| Céu desenhado | 22502 | `af()` chama `mmSky`; na Amazônia não roda (`I.jungle >= 1`) | `amazonia.py` 606 |
| **Lendas e diário** | 15988-16040 lendas do mar, 16528 `lu`, `uu()` condições, `Hl` todas | `Bl`/`Vl` listas, `ru` região, `tu` etapas, `mm()` pista | `patches.py` 130; `amazonia.py` 649-720 (`amazonia/lendas.js`, `arte-lendas.js`) |
| Garrafas / histórias | 17374 | `globalThis.mmExtras` (`STORY`, `startReplay`) | `amazonia.py` 663-669 |
| **Baús** | 20295 | `globalThis.mmChest` em `dd()`; `#boxDock` | `patches.py` 382, `fantasias.py` 70 |
| **Presente diário** | — | `#mmDaily`, `globalThis.mmDaily` | `patches.py` 183-276 (dias e CSS), `lote1.py` item 5 |
| **Ranking** | 29264-29420 | `yv()`: `y()` busca, `C()` recordes, `w()` tela, `S()` placar | `lote1.py` item 1 |
| **Som** | 24594 `Sm()`, 24622 `Om()` | motor novo `globalThis.mmAudio` | `audio.py` + `fonte12/audio.js` |
| **HUD e avisos** | 29458 `Hv()` (`#alert`), 16529 `mmLegToast`, 1497 `#sharkPause`/`#effectTimers` | `ht()`/`yt()` em `dd()` (moedas), `.mmTip` dicas | `patches.py` 148 (pausa), `lote1.py` itens 3 e 5 |
| Conquistas | 15950-15980 | lista de medalhas (`gold1`…, grupo "Peixe Dourado") | `amazonia.py` 554-591 e 702 |
| Desenho do barco e pescador | `V_` barco, `z_` pescador, `Gf()` tubarão/jacaré | — | `fantasias.py`, `animacoes.py`, `chalana.py`, `amazonia/bichos.js` |
| Fantasias | — | `fantasias/fantasias.js` | `fantasias.py` |

Variáveis úteis: `$` = save principal, `_y` = estado da viagem, `ub` = quadro atual, `mmGame` = jogo (`book` = save),
`mmCoins.S` = save das moedas (`mare-mansa-moedas`), `mmWorldNow` = mundo (0 Mar Aberto, 1 Ártico, 2 Amazônia).
Build de teste: `MM_DEBUG=...` expõe `globalThis.__mm`.

## Números da economia (não mudar sem o "sim" do dono)

| Número | Valor hoje | Onde |
|---|---|---|
| Renda base | `mmBase = 45` | base 19247 |
| Multiplicador do Ártico | `mmArtico = 1.25` | base 19247 |
| Multiplicador da Amazônia | `mmAmazonia = 1.7` | `amazonia.py` 396 |
| Valor do peixe | `mmVal()`: +0,1 por nível de petisco × Farol × coleção (+0,003 por espécie) | base 19256-19262 (`mmColl` 19249) |
| Bônus do Farol | `mmFarol = 1.5` (moedas), `mmFarolCap = 2` (caixinha) | base 19247 + `patches.py` 29 |
| Bônus da Chalana | moedas ×1,75, caixinha ×2,5 (`mmChK.val`, `mmChK.cap`) | `chalana/chalana.js` 312 |
| Velocidade dos barcos | Farol 1,3, Chalana 1,6, vento ×1,25 (`_e`) | `chalana.py` 62, `patches.py` 377 |
| Preço do Farol | `nd = 3500`, libera com 100 capturas | base 19239 e 1759 |
| Preço da Chalana | 100 000 moedas, 1500 capturas, 30 da Amazônia; varas 60 000 e 120 000 | `chalana/chalana.js` 312 |
| Pets | Cachorro 650 (100 capturas), Gato 1000 (120), Papagaio 1300 (150) | base 19552-19630 |
| Caixinha (capacidade por nível) | 60, 180, 400, 800, 1500, 2600 | `patches.py` 33 |
| Caixa de visitas `rd` | 20, 40, 75, 130, 220, 380, 650 (× `mmVisV = 2`) | `patches.py` 27, base 19239 |
| Melhorias (níveis e preços) | amigo, petisco, isca, linha, molinete, gelo, caixa | base 19452-19550 |
| Peso das melhorias | amigo +0,125 visitas; gelo +0,25; isca/linha mudam `mmFishH` | base 19256-19275 |
| Itens de 15 min | Isca especial 70, Isca premium 150, Apito 150, Vento 50, Amuleto 100 | base 15674-15711 |
| Pirata: quando vem | normal 120 a 240 s, dourado 1080 a 1680 s, nova tentativa 30 a 60 s | base 1622-1624 |
| Pirata: quanto leva | 10% da pilha (mínimo 1) | `patches.py` 116 |
| Castigo do tubarão/orca | pausa com cronômetro; Fishing Rush 90 s de pesca | base 1539, `patches.py` 12 e 148 |
| Bônus dourados | cada um espera 5 min para repetir; Maré dourada 2 min em dobro | `patches.py` 51, base 19412 |
| Gold Fish (Peixe Dourado) | evento de 20 s com coleta nos papagaios | base 15558-15640 |
| Presente diário | 5 dias (10 min de renda, isca, 20 min + baú, apito, 1 h + Pirata Dourado); fantasia a cada 20 dias | `patches.py` 183 |
| Ir à Amazônia | 1000 capturas e 40 espécies do Ártico (`mmAmzNeed`) | `amazonia.py` 387 |
| Ir ao Ártico | 50 espécies (`S(e)`) | base (`var x = ..., S = ...`) |
