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

**Corte da água:** na vista baixa, a água é cortada por um plano rente ao barco, sempre de frente para a câmera; é o que
mantém a tela de hoje (metade fora, metade dentro d'água) em qualquer ângulo. Quando a câmera sobe, o corte
recua para trás dela e vira mar aberto, com os peixes em silhueta vistos através da superfície.
