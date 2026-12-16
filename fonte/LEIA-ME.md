# Fonte da versão para celular

- `original.html` — o jogo original (Maré Mansa 7.1.0, edição para computador), sem alterações.
- `mobile.css`, `turn.html`, `mobile.js` — camada de adaptação para celular.
- `extras.css`, `extras.js` — novidades: neblina, lua na fase real, aurora boreal e estrelas cadentes; fisgada no tempo certo; garrafas com a história da Benedita (salvas à parte em `mare-mansa-extras`).
- `tutorial.js` — tutorial guiado da Benedita, dicas na primeira vez de cada janela e botão do mapa (estado em `mare-mansa-tutorial`).
- `build.py` — aplica a camada no original e gera o `index.html` da raiz (o que o site usa).

Para gerar de novo: `python3 fonte/build.py`
