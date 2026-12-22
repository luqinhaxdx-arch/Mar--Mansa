# Cena de teste em 3D (etapa 1)

**Para testar:** dois cliques em `ABRIR-CENA-3D.html` (Chrome ou Edge). Não precisa de internet nem de instalar nada.
A cena não lê nem grava o save do jogo.

| Para | Faça |
|---|---|
| girar a câmera | arraste com o mouse, ou setas do teclado |
| ver de cima | arraste para baixo |
| aproximar e afastar | roda do mouse |
| voltar à vista normal | botão "Vista normal", tecla V ou dois cliques |
| girar sozinho / trocar barco / esconder botões | teclas G, B e H |

## Para quem for continuar

- `fonte/cena.js`: a cena (ondas, céu, mar, corte da água, peixes, luz, câmera). É aqui que se mexe.
- `fonte/pintura.js`: guarda cor e direção das superfícies para a luz ser feita ao vivo.
- `fonte/modelo.html`: a página e os botões.
- `fonte/extrair.mjs`: tira do `index.html` atual o barco, o pescador, os desenhos do horizonte e o Three.js r175 que já vem no jogo.
- `gerado/` e `ABRIR-CENA-3D.html` são gerados, não editar:

```bash
node --expose-internals cena-3d/fonte/extrair.mjs   # só se o jogo atual mudar
node cena-3d/fonte/montar.mjs
```

No endereço dá para pôr `?az=180&el=20&dist=17&barco=1&t=14&parado&limpo` (fotos sempre iguais) e `?medir`
(o título da aba mostra o tempo de cada quadro).

**Só a superfície (decisão do dono, 22/12/2026):** o jogo 3D não mostra embaixo d'água, em nenhum ângulo. Sem linha de
corte e sem vista do fundo; a câmera desce até quase a horizontal, mas fica sempre acima das ondas. Os peixes
continuam como silhuetas vistas através da superfície: somem na vista rasante e ficam mais fracos quanto mais fundo.

Fotos: `bash cena-3d/fonte/fotos.sh cena-3d/fotos`
