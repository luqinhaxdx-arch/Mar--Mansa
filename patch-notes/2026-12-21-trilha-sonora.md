# Trilha sonora e efeitos dos bichos e moedas — 21/12/2026

## Resumo

- Cada mapa do jogo agora tem sua própria trilha sonora calma e ambiente vivo, com troca suave ao viajar: **Mar Aberto**, **Ártico** e **Amazônia**.
- Os bichos e eventos ganharam sons próprios: gaivota, arara/tucano, papagaio do pirata, macaco-prego, gato protegendo a caixinha, cachorro espantando tubarão/orca/jacaré, splash na água e acorde mágico nas lendas.
- As moedas ganharam 3 variações suaves em código que se alternam, e recolher a caixinha (ou Animal Rush) alterna entre 4 cascatas de moedas.
- Em Configurações, agora existem controles separados de **Música**, **Ambiente** e **Efeitos**.
- Nada muda em moedas, níveis ou saves.

## Detalhes

- **Trilhas CC0 (domínio público) em `audio/`**, carregadas sob demanda só quando o som está ligado (não aumentam o tamanho do `index.html`):
  - `audio/mar-aberto.mp3` (*Deep Blue Ambient Piano*)
  - `audio/artico.mp3` (*First Snow*)
  - `audio/amazonia.mp3` (*Forest Glade*)
- **Ambiente vivo por mapa** (`fonte12/audio.js`): ondas no Mar Aberto, brisa polar e sinos sutis de gelo no Ártico, rio com passarinhos de dia e grilos suaves à noite na Amazônia, mais chuva dinâmica.
- **Efeitos sonoros:**
  - Samples reais CC0 em `audio/`: `gaivota.mp3`, `pirata.mp3`, `gato.mp3`, `cachorro.mp3`.
  - Em código Web Audio (`fonte12/audio.js`): moedinha (alternando 3 variações: Stardew, Clássica Moderna e Plim Aquático), recolher caixinha / Animal Rush (alternando 4 variações em cascata), macaco-prego, arara/tucano, splash da isca e acorde de lenda.
- **Configurações:** 3 controles independentes (Música, Ambiente e Efeitos) salvos na chave isolada `mm-audio-vol`.
- **Save:** nenhuma chave `mare-mansa-*` ou formato de save mudou.
