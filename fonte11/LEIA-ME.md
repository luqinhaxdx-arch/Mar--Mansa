# Fonte da versão 11.3.7 (Segredos do Oceano)

Esta é a versão que o jogo usa agora (`index.html` da raiz). Ela foi feita no ChatGPT a partir da 7.1.0 deste repositório e trouxe muita coisa nova: Ártico (257 espécies), barco Farol com 2 pets, itens da loja, Gold Fish, Diário de Bordo com expedições, Personalizar, ranking e mais. Ela já inclui tudo da 7.1.0: pets 3D, moedas, tutorial, garrafas, clima e camada de celular.

Os arquivos vieram do site do jogo no ChatGPT, sem mudanças:
- `main.js`: o jogo inteiro (Three.js incluído).
- `style.css`, `port.css`, `diary.css`: estilos.
- `*.webp`, `marca.svg`, `icon.svg`, `lib/*.woff2`: imagens e fontes.
- `pagina.html`: a página original do site.

`build11.py` junta tudo num arquivo único (`../index.html`) que funciona no GitHub Pages e também aberto direto do zip. Ajustes que ele faz:
- **Save:** usa as mesmas chaves da versão do GitHub (`mare-mansa-portatil-71`), então quem já jogava continua de onde parou.
- **Sem servidor:** relógio do mar pelo aparelho; aviso de atualização por `version.txt`; o ranking da turma só funciona no link do ChatGPT, então aqui ele mostra um aviso e os recordes pessoais.
- **Celular:** textos de "clique" viram "toque".
- **PC 1111–1350 px:** botões compactos na barra de baixo, para o Aquário não ficar coberto.

Para gerar de novo: `python3 fonte11/build11.py`

A pasta `fonte/` guarda a versão 7.1.0 antiga, só como histórico.
