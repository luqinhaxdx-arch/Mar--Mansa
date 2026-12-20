# Lendas da Amazônia no estilo do Ártico
- Data: 20/12/2026
- Branch e commits: `boitata-rig` (baseado em `cc8e6bc`; novo commit: "Lendas da Amazônia no estilo do Ártico: Boitatá, Boto, Mula, Onça e Naiá")
- Publicado no ar? Não (aguardando aprovação do dono; `main` e `amazonia` não foram alterados)
- O que o dono pediu: inicialmente integrar o Boitatá pelo kit em camadas; no meio do diagnóstico do kit, mudou de direção e pediu para refazer o Boitatá e o resto das lendas da Amazônia que sobraram (Boto, Mula sem cabeça, Onça Lendária e Naiá) no estilo de arte das lendas do Ártico, sem terminar a integração do kit do Boitatá.

## O que foi feito
- `fonte12/amazonia/arte-lendas.js` → reescritas as cinco funções de arte (`mmArtBoitata`, `mmArtBoto` + `mmArtBotoBody` + `mmArtHat`, `mmArtMula`, `mmArtOnca` e `mmArtNaia`) seguindo diretamente o padrão das lendas do Ártico (`Dp`, `Tp`, `Cp` e `bp`), adicionando auxiliares `mmArtWave` (espuma/ondas) e `mmArtFlameSpire` (chamas facetadas) e atualizando escalas e alturas em `mmArtLegCfg`. `mmArtIaraRig` e `mmArtMapRig` não foram alterados.
- `index.html` e `version.txt` → regerados no branch `boitata-rig` com `python -I fonte12/build12.py`.
- `patch-notes/2026-12-20-lendas-amazonia-artico.md` e `patch-notes/README.md` → nota da atualização adicionada.
- `relatorios/2026-12-20-lendas-amazonia-artico.md` e `relatorios/README.md` → relatório da tarefa adicionado.

## Como foi testado
- Build de depuração (`MM_DEBUG=... python -I fonte12/build12.py`) servido somente em `http://127.0.0.1` (servidor local).
- Capturas automatizadas com Chromium headless via Playwright em celular deitado (iPhone 15 Pro landscape) nas etapas 3 e 4 para as cinco lendas (`boitata`, `boto`, `mula`, `onca`, `naia`) e em PC (1280×720) para `boitata` e `mula`.
- Resultado: zero erros de página e zero erros no console (`ERROS_IPHONE []`, `ERROS_PC []`). Todas as lendas aparecem inteiras no tamanho real, com brilho, espuma e reflexo funcionando.
- Gerados comparativo antes/depois no tamanho real e GIF curto animado do Boitatá.

## Problemas e pendências
- O kit `fonte12/amazonia/boitata-rig/` continuou guardado sem uso no branch, pois o dono optou por refazer o Boitatá no estilo das lendas do Ártico (além de o kit original apresentar verde-escuro vazado, camada de fumaça quase vazia e deslocamento dos olhos nos quadros 2 e 3 do fogo).
- Aguardando o "pode colocar no jogo" do dono para levar `boitata-rig` (que já inclui o Mapinguari em camadas) para `amazonia` e `main`.

## Save
- Confirmado: nenhuma chave (`mare-mansa-*`), formato de save ou `build12.py` mudou, e nenhum `localStorage.clear` ou `removeItem` foi adicionado ao código do jogo.
