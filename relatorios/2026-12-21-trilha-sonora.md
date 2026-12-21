# Trilha sonora híbrida e efeitos dos bichos e moedas
- Data: 21/12/2026
- Branch e commits: `trilha-sonora` (criado a partir de `amazonia` em `8727bd8`)
- Publicado no ar? Não (aguardando "pode colocar no jogo" do dono)
- O que o dono pediu: dar mais profundidade sonora ao jogo com trilha híbrida (trilhas calmas CC0 por mapa + ambiente vivo + sons para pássaros, pirata, macaco, gato, cachorro, splash, lendas e moedas em código alternando as variações 1, 2 e 4 na moedinha e todas as 4 ao recolher a caixinha).

## O que foi feito
- `audio/` → adicionados 7 arquivos MP3 CC0 (domínio público) normalizados com `ffmpeg`: `mar-aberto.mp3`, `artico.mp3`, `amazonia.mp3`, `gaivota.mp3`, `pirata.mp3`, `gato.mp3`, `cachorro.mp3`.
- `fonte12/audio.js` → motor de áudio híbrido com crossfade entre os 3 mapas, ambiente procedural por bioma (dia/noite/chuva), efeitos em código (3 variações de moedinha, 4 variações de caixinha, macaco-prego, arara/tucano, splash, lenda) e controles de Música/Ambiente/Efeitos em `globalThis.mmSettings`.
- `fonte12/audio.py` e `fonte12/build12.py` → conexão limpa dos ganchos em `Sm`, `Om`, `Cm`, `xe`, coleta da caixinha, Animal Rush, gaivota/arara, pirata/macaco, gato e cachorro.
- `index.html` e `version.txt` → regerados no branch `trilha-sonora` (`b4d95c18be4a`).
- `patch-notes/2026-12-21-trilha-sonora.md`, `patch-notes/README.md`, `relatorios/2026-12-21-trilha-sonora.md`, `relatorios/README.md` → documentação atualizada.

## Como foi testado
- Build de depuração servido em `http://127.0.0.1` com a pasta `audio/` e testado em Chromium headless no celular deitado (iPhone 15 Pro landscape) e no PC (1280×720).
- Todos os 7 arquivos `audio/*.mp3` responderam HTTP 200; troca entre os 3 mapas e todos os efeitos sonoros rodaram sem erros de página ou de console (`ERROS []`).

## Problemas e pendências
- Aguardando o "pode colocar no jogo" do dono para levar `trilha-sonora` para `amazonia` e `main`.

## Save
- Confirmado: nenhuma chave `mare-mansa-*`, formato de save ou `build12.py` (linha do save) mudou. Os volumes separados ficam na chave isolada `mm-audio-vol`.
