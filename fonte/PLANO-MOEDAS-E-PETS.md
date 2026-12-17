# Plano · Grande atualização: moedas, melhorias e pets

> ## ✅ FEITO (dezembro de 2026)
> Tudo deste plano foi implementado em `moedas.js` / `moedas.css`, menos o que está marcado como "futuro":
> - visitas a cada 40 s; 1 moeda por bicho (gaivota no bico, golfinhos, tartaruga, foca e filhote); tubarão não dá;
> - pilha de moedas na caixinha (25 / 40 / 60), etiqueta com a quantidade, toque ou clique para guardar;
> - tubarão: "!" em cima do pescador e a pesca pausa enquanto ele estiver por perto (o cachorro espanta);
> - papagaio do pirata: rouba 1 moeda a cada 5 min com o jogo aberto e parado (o gato espanta);
> - lendas ao vivo: 8 moedas (15 nas raras); replay não dá; baús: 3 a 8 moedas ou cor nova de pet;
> - Loja do Porto com Isca, Linha reforçada, Molinete, Caixinha maior e os pets Cachorro, Gato e Papagaio (4 cores cada);
> - aviso de GPU integrada no PC (dica quando o jogo fica lento + informação em Configurações);
> - tutorial e backup incluem as moedas.
> - **Futuro (não feito):** barco 2 com 2 pets e motor mais rápido; ajuste dinâmico de qualidade no PC.

> ## ⚠️ PRIMEIRO TÓPICO DA PRÓXIMA SESSÃO: desempenho no PC com GPU
> - Notebook com RTX 3050 6 GB roda a **23–24 fps** e cai bastante. No Ultra era para rodar tudo no máximo e liso.
> - **Investigar:**
>   - O navegador pode estar usando a GPU integrada em vez da 3050 (notebook híbrido). Conferir `chrome://gpu` e mostrar um aviso dentro do jogo quando o renderer não for a GPU dedicada.
>   - Resolução: devicePixelRatio alto × tela grande. Usar uma resolução interna adaptativa (render scale) que mira 60 fps.
>   - Custo por frame:
>     - sombras;
>     - pós-processamento;
>     - quantidade de peixes e partículas;
>     - os canvas 2D de céu, neblina e aurora que adicionamos (redesenho por frame);
>     - mapa e UI redesenhando sem necessidade.
>   - Perfilar no Chrome DevTools (Performance) com GPU simulada e medir onde vai o tempo.
>   - A qualidade automática hoje só olha o celular (`Sg = !mmTouch && ...`). Fazer uma detecção de PC com GPU boa e um ajuste dinâmico: baixa a qualidade se ficar abaixo de 50 fps e sobe se sobrar folga.
> - **Meta:** 60 fps estáveis no Ultra numa 3050, sem perder visual. Depois seguir com moedas, melhorias e pets.
> - **ATUALIZAÇÃO:** a causa era o Chrome usando a GPU integrada. Com "Alto desempenho" no Windows, a 3050 rodou bem. O tópico deixa de ser urgente. Fica só:
>   - o aviso dentro do jogo quando o renderer não for a GPU dedicada, explicando como trocar;
>   - opcional: o ajuste dinâmico de qualidade.
>   - Pode ir junto com a grande atualização.

Funciona no celular (deitado) e no PC. Mantém o visual do jogo: modelos 3D no mesmo estilo dos bichos e do pescador.

## 1. Como o jogo está hoje (medido no código)
- Um bicho visita a cada **23 s**, em ciclos de 8:
  - Maré: golfinhos, tubarão, gaivota, tartaruga, tubarão, golfinhos, tartaruga, gaivota.
  - Ártico: foca, tubarão, filhote, gaivota, foca, filhote, tubarão, gaivota.
- Isso dá cerca de **156 visitas por hora**. Com 1 moeda em cada, seria moeda demais.

## 2. Moedas
- Cada visita derruba **1 moeda 3D** sempre no mesmo lugar: **em cima da caixinha do pescador**.
  - **Gaivota:** chega com a moeda no bico e a solta onde pousa (na caixinha).
  - **Golfinho e foca:** pulam e a moeda cai na caixinha.
  - **Tartaruga e filhote:** passam devagar e jogam a moeda no barco.
  - **Tubarão:** não dá moeda. É o "perigo" (ver item 3).
- Na caixinha, as moedas formam uma **torrezinha**. O primeiro barco guarda no máximo **25**.
- **Para pegar:** toque ou clique na torre e as moedas voam para o contador.
- **Lendas assistidas ao vivo dão moedas;** o replay não dá. Sugestão: 8 moedas, e 15 para o Kraken e as lendas mais raras.
- **Baú:** às vezes vem um saquinho com 3 a 8 moedas, sem substituir os itens.
- **Ritmo:** espaçar as visitas de 23 s para cerca de **40 s**. Tirando os tubarões, sobram cerca de **60 moedas por hora** de jogo ativo.

## 3. Tubarão
- Quando o tubarão aparece, surge um **"!"** sobre a cabeça do pescador, e ele **para de pescar** enquanto o tubarão estiver ali (até cerca de 17 s).
- Com o **cachorro** equipado, o cachorro late, o tubarão foge e a pesca não para.

## 4. Papagaio pirata (ladrão)
- Se houver moedas na caixinha e o jogador estiver **parado (AFK)**, um papagaio pirata aparece a cada **5 min** e **rouba 1 moeda**.
- O papagaio é um modelo novo, no estilo dos outros bichos.
- O tutorial apresenta a Benedita dizendo que "é o papagaio do pirata".
- Com o **gato** equipado, os papagaios não roubam e as moedas ficam guardadas.
- **Observação:** com a aba fechada o jogo não roda, então nada acontece. O AFK vale para o jogo aberto e parado.

## 5. Melhorias (cada uma tem 2 travas: capturas + moedas)

| Nível | Capturas | Moedas |
|---|---|---|
| Isca I | 20 | 100 |
| Isca II | 50 | 200 |
| Isca III | 120 | 400 |
| Isca IV | 250 | 800 |
| Isca V | 500 | 1500 |

- **Isca:** diminui o tempo de espera até o peixe morder: **−7% por nível, −35% no máximo**. Não muda a raridade.
- **Ideias extras para aprovar** (lentas, para horas de jogo):
  - **Linha reforçada:** janela da fisgada maior e menos peixe escapando.
  - **Caixinha maior:** o limite da torre sobe de 25 para 40 e depois 60.
  - **Molinete:** recolhe a linha mais rápido.
- **Motor:** fica para quando houver barcos novos. O código já fica preparado.

## 6. Pets (o 1º barco leva só 1 pet equipado)

| Pet | Capturas | Moedas | Poder | Cores |
|---|---|---|---|---|
| Cachorro | 100 | 500 | Espanta tubarões, com animação de latido | caramelo, preto, branco, malhado |
| Gato | 120 | 750 | Espanta os papagaios ladrões | laranja, cinza, preto, frajola |
| Papagaio | 150 | 1000 | Traz 1 moeda a cada ~4 min | verde, arara azul-amarela, vermelho |

- As cores extras vêm nos baús. Os pets ficam no barco junto do pescador.

## 7. Futuro (não agora)
- **Barco 2:** maior, leva 2 pets ao mesmo tempo e tem motor mais rápido (chegar ao Ártico mais rápido). Trava sugerida: cerca de 100 capturas e muitas moedas.

## 8. Regras técnicas
- O save do jogo **não muda de formato**. Moedas, melhorias e pets ficam em `mare-mansa-moedas` e entram no código de backup.
- Na interface:
  - um contador de moedas no topo;
  - uma tela "Loja do Porto" com abas Melhorias e Pets, no visual das janelas atuais;
  - dicas de primeira vez no tutorial.

## Contas (jogo ativo, ~60 moedas/h)
- Isca I: cerca de 2 h.
- Cachorro: cerca de 25 h.
- Gato: cerca de 40 h.
- Papagaio: cerca de 65 h.
- Todas as iscas: cerca de 50 h.

---
## Decisões da 2ª conversa (valem por cima do que está acima)
- **Moedas:** mantêm os valores acima (aprovado).
- **AFK:** é o jogo aberto e parado. Com o jogo fechado nada roda (aprovado).
- **Molinete:** entra. Na fisgada, tocar ou clicar para puxar recolhe mais rápido.
- **Peixes: ir até 300 espécies.** Hoje o catálogo tem **137** (o jogo mostra "Buscar nas 137 espécies"), então faltam **163 novas**.
  - Mesmo estilo 3D dos peixes atuais, com MUITO cuidado na modelagem: formato, cores, nadadeiras e variantes coerentes.
  - Distribuir pelas regiões da Maré e do Ártico e por raridade, seguindo o catálogo atual (lo/hi kg).
- **Travas refeitas para 300**, contando **espécies descobertas** em vez do total de peixes pescados:

| Item | Espécies | Moedas |
|---|---|---|
| Isca I | 10 | 100 |
| Isca II | 30 | 200 |
| Isca III | 70 | 400 |
| Isca IV | 140 | 800 |
| Isca V | 220 | 1500 |
| Cachorro | 80 | 1500 |
| Gato | 160 | 2500 |
| Papagaio | 240 | 4000 |

- **Ordem de trabalho quando os tokens voltarem:** primeiro a grande atualização, no PC e no celular.

---
## Decisões da 3ª conversa (valem por cima de tudo acima)
- **Sem peixes novos:** fica o catálogo atual de 137 espécies. Cancela o "ir até 300 espécies".
- **Travas contam o TOTAL de peixes pescados** (repetidos contam), não espécies novas. Voltam os números originais:

| Item | Peixes pescados | Moedas |
|---|---|---|
| Isca I | 20 | 100 |
| Isca II | 50 | 200 |
| Isca III | 120 | 400 |
| Isca IV | 250 | 800 |
| Isca V | 500 | 1500 |
| Cachorro | 100 | 500 |
| Gato | 120 | 750 |
| Papagaio | 150 | 1000 |

- **Rebalanceio (dez/2026):** pets mais baratos, a pedido: cachorro 100 peixes / 500 moedas, gato 120 / 750, papagaio 150 / 1000.

- **Tempo base de cada pescada: não muda.** O tubarão já vai atrasar um pouco. A isca continua sendo a melhoria comprada que encurta a espera.
- Ao implementar, medir quantos peixes por hora o jogo dá hoje e conferir se essas travas ficam no ritmo das moedas. Se ficarem fora, avisar antes de mudar.
