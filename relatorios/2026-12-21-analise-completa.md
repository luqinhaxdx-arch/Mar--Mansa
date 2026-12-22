# Análise completa do Maré Mansa para venda

- **Data:** 21/12/2026
- **Branch:** `analise` (criado a partir da `main`, commit `31e3872`)
- **Publicado na `main`:** não (nenhum arquivo do jogo foi alterado)

## O que foi feito
- Auditoria completa do código atual (`index.html`, `fonte12/`, `audio/`, `manifest.webmanifest`, `icon-512.png`), medindo tamanho real de cada bloco, 392 patches `once()`, arquitetura de renderização (Canvas 2D + Three.js WebGL2 ortográfico offscreen + shader submerso), lista de modelos 3D, catálogo de 377 espécies, 9 raridades, 21 lendas, economia, áudio híbrido e conformidade comercial.
- Captura e revisão visual de **65 fotos** em servidor local `http://127.0.0.1` (`deviceScaleFactor: 2`) no celular deitado (`852×393`), celular em pé (`393×852`) e PC (`1366×768`), salvas em `planos/analise-fotos/`.
- Escrita do diagnóstico completo em `planos/analise-completa-2026-12-21.md`, com resumo de uma página dos 10 pontos mais urgentes, todas as 12 seções pedidas, legendas de bom/ruim para cada uma das 65 fotos e plano priorizado de curto, médio e longo prazo.

## Principais achados verificados
- `index.html` tem 7,80 MB brutos (5,15 MB compactado), dos quais 5,94 MB são 24 imagens WebP em base64 baixadas antes de o motor iniciar.
- Bugs visíveis encontrados na `main`: menção ao ChatGPT na tela de Ranking; rodapé exibindo "Aurora boreal" à noite na Amazônia; ícone de tubarão na pausa do jacaré; textos em inglês ("Gold Fish" e "GOLD FISH · AGORA!"); alertas aparecendo atrás do Presente Diário sem fundo escuro; chuva duplicada tocando em dois motores de áudio ao mesmo tempo; e bloqueio total com celular em pé.
- Piores modelos 3D vistos de perto: Papagaio (nota 2/5), peixes Lendários/Tubarões/Abissais (nota 2/5), paredão liso da Chalana (nota 2,5/5) e mãos/pés rígidos dos pescadores.
- Quebra de direção de arte na Amazônia (fundo submerso marrom quase vazio e 3 estilos diferentes entre Boitatá, Iara e Mapinguari pixelado).

## Arquivos alterados/criados
- `planos/analise-completa-2026-12-21.md` (criado)
- `planos/analise-fotos/*.png` (65 fotos criadas)
- `relatorios/2026-12-21-analise-completa.md` (criado)
- `relatorios/README.md` (linha adicionada no topo)

## Como foi testado
- Build local de diagnóstico gerado em pasta temporária fora do repositório (`MM_DEBUG=... python -I fonte12/build12.py`) e servido exclusivamente em `http://127.0.0.1:<porta>/dbg/` via Playwright + Chromium (SwiftShader).
- Nenhuma chave de save real alterada; nenhum acesso ao site publicado; nenhum arquivo do jogo modificado (`git diff --name-only main` contém apenas os arquivos da análise e relatório).

## Segunda rodada (mesmo dia, à noite)
- Testes refeitos com **placa de vídeo real** (a primeira rodada usou desenho por software), sempre em `http://127.0.0.1`, com perfil de navegador temporário e build de teste fora do repositório.
- **Correções:** o aviso "Jogo lento", a imagem borrada e o serrilhado forte de algumas fotos vinham do teste por software; o barco faz **6 a 35** desenhos 3D por quadro (medido), não "250 a 400".
- **Novos achados:** trocar de endereço ou virar app zera o save de todos (falta "Exportar/Importar save"); jogo fechado 2 h não ganha nada (testado); a hora do jogo segue o tempo jogado, ao contrário do `BALANCEAMENTO.md`; o celular começa com limite de 120 quadros por segundo; o aviso de moedas cobre o balão da caixinha; o momento da captura é igual do Comum ao Abissal.
- Seção 13 nova em `planos/analise-completa-2026-12-21.md`, correções no texto das Seções 8, 11 e 12 e no resumo, e 27 fotos novas em JPG (3,9 MB) na parte G do Anexo.
- Nenhum arquivo do jogo alterado.
