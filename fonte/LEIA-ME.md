# Fonte da versão para celular

> Versão antiga (7.1.0), guardada como histórico. O jogo agora é gerado a partir de `fonte11/` (versão 11.3.7).

- `original.html` — o jogo original (Maré Mansa 7.1.0, edição para computador), sem alterações.
- `mobile.css`, `turn.html`, `mobile.js` — camada de adaptação para celular.
- `extras.css`, `extras.js` — novidades: neblina, lua na fase real, aurora boreal e estrelas cadentes; fisgada no tempo certo; garrafas com a história da Benedita (salvas à parte em `mare-mansa-extras`).
- `moedas.css`, `moedas.js` — moedas dos bichos do mar na caixinha, tubarão que pausa a pesca, papagaio do pirata, Loja do Porto (melhorias e pets) e moedas de lendas e baús (salvo à parte em `mare-mansa-moedas`, também entra no código de backup).
- `pets3d.js` — cachorro, gato e papagaio em 3D com modelagem orgânica: corpo e focinho no torno (LatheGeometry), orelhas, asas, pálpebras e cauda do papagaio em contorno Bézier extrudado com bisel, patas e rabos em tubo afinado sobre curva, cabeça em esfera deformada. Cor pintada por vértice (barriga, manchas, listras) e sombra de contato; a luz é a mesma fórmula do pescador. Usados no barco, na loja e no papagaio voando. O `build.py` expõe as classes do Three.js do jogo em `globalThis.mmRig.T`.
- `tutorial.js` — tutorial guiado da Benedita, dicas na primeira vez de cada janela e botão do mapa (estado em `mare-mansa-tutorial`); no PC, mostra a placa de vídeo em Configurações e avisa quando o navegador está na GPU integrada.
- `build.py` — aplica a camada no original e gera o `index.html` da raiz (o que o site usa).

Para gerar de novo: `python3 fonte/build.py`
