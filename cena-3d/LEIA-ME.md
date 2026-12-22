# Maré Mansa 3D: Mar Aberto (etapas 1 e 2)

**Para testar:** dois cliques em `ABRIR-CENA-3D.html` (Chrome ou Edge). Não precisa de internet nem de instalar nada.
A cena não lê nem grava o save do jogo.

| Para | Faça |
|---|---|
| viajar para outra região | botão "Mapa" (tecla M) e clique no nome |
| trocar a hora e o clima | botão "Hora e clima" (tecla C) |
| ligar e desligar o brilho e o granulado | botão "Gráficos"; a tecla F tira e põe o filtro para comparar |
| girar a câmera | arraste com o mouse, ou setas do teclado |
| ver de cima | arraste para baixo |
| aproximar e afastar | roda do mouse |
| voltar à vista normal | botão "Vista normal", tecla V ou dois cliques |
| girar sozinho / trocar barco / esconder botões | teclas G, B e H |

## O que tem

- **12 regiões em 3D**, com os nomes e a ordem do jogo, numa volta que se fecha. Cada uma tem cor de água e paisagem próprias.
- **Dia inteiro a cada 1 hora**, como no jogo, com as mesmas cores de céu, serras e água. "Tempo acelerado" passa rápido.
- **Clima** automático (a mesma conta do jogo) ou escolhido: céu limpo, mar agitado, tempestade e neblina.
- **Viagem:** recolhe a linha, navega com rastro e respingos, chega e lança. Trecho longo passa por um banco de neblina que encurta o caminho.
- **Filtro por cima da imagem:** brilho nos reflexos da água, no sol e nas luzes da noite (desligado, suave ou forte) e o granulado do jogo de hoje, um pouco mais forte.
- **Não tem (é das próximas etapas):** pesca de verdade, loja, moedas, save, pets, bichos visitantes e lendas.

## Para quem for continuar

Os arquivos de `fonte/` são juntados nesta ordem e dividem os mesmos nomes:

| Arquivo | O que é |
|---|---|
| `comum.js` | ondas, cores, luz e funções usadas pelos sombreadores |
| `clima.js` | hora do dia, clima e as tabelas de cor (dia, entardecer, noite, tempestade) |
| `ceu.js` | céu, sol, lua com a fase do dia, estrelas, nuvens, serras e raio |
| `mar.js` | água, reflexo, rastro, chuva na água e silhuetas dos peixes |
| `ilhas.js` | oficina: terra, árvores, casas, faróis, rochas, arcos, cais, veleiros |
| `regioes.js` | as 12 regiões (`monta`), veleiros, luz dos faróis e a viagem |
| `barco.js` | barco, pescador, lampião e linha de pesca |
| `vida.js` | gaivotas, chuva e respingos |
| `filtro.js` | brilho (bloom) e granulado; cada sombreador marca no canal alfa o quanto o ponto brilha |
| `cena.js` | câmera, quadro a quadro, mapa e botões |
| `pintura.js` | guarda cor e direção das superfícies do barco para a luz ao vivo |
| `modelo.html` | a página e os botões |
| `extrair.mjs` | tira do `index.html` atual o barco, o pescador, os desenhos, o relógio do clima e o Three.js r175 |

`gerado/` e `ABRIR-CENA-3D.html` são gerados, não editar:

```bash
node --expose-internals cena-3d/fonte/extrair.mjs   # só se o jogo atual mudar
node cena-3d/fonte/montar.mjs
node cena-3d/fonte/fotos.mjs                        # refaz as fotos de cena-3d/fotos/etapa-2
```

- **O barco fica sempre no centro; o mundo é que anda** (`viagem.S` = lugar na volta, em metros; 520 m por região).
- Em `monta(o, L)`, `L(ângulo, distância)` é o ponto visto do barco parado (0 = fundo da vista normal, 90 = direita). O que cairia na rota é empurrado para o lado.
- Para ligar a viagem do jogo (etapa 3): `viaja(número da região)` começa e `viagem.etapa` diz em que pé está.

No endereço: `?r=6` região (0 a 11), `&h=21` hora, `&clima=tempestade`, `&indo=10` já navegando há 10 s, `&az=180&el=20&dist=17`
câmera, `&barco=1`, `&brilho=nao` (ou `suave`, `forte`), `&grao=nao`, `&parado&limpo` para fotos iguais, `&raio` e `?medir` (tempo de cada quadro no título da aba).

**Só a superfície (decisão do dono, 22/12/2026):** o jogo 3D não mostra embaixo d'água, em nenhum ângulo. Sem linha de
corte e sem vista do fundo; a câmera desce até quase a horizontal, mas fica sempre acima das ondas. Os peixes
continuam como silhuetas vistas através da superfície: somem na vista rasante e ficam mais fracos quanto mais fundo.

Fotos: etapa 1 em `fotos/`, etapa 2 em `fotos/etapa-2/`.
