# Prompt: análise completa do Maré Mansa (para abrir num chat novo)

Copie tudo a partir da linha "INÍCIO DO PROMPT" e cole num chat novo do Claude Code
com o repositório `luqinhaxdx-arch/Mar--Mansa` conectado.

---

INÍCIO DO PROMPT

Você vai fazer uma **análise completa do meu jogo Maré Mansa** para preparar a venda dele.
**Não é para mudar o jogo.** Quero um diagnóstico detalhado, com fotos, e um plano do que melhorar.

## Como falar comigo
- Escreva em português do Brasil, simples e direto. Eu falo por voz e leio no celular.
- Não use porcentagens. Escreva "1,5 vez", "3 vezes", "metade".
- Seja sincero. Se algo está fraco, diga que está fraco e por quê. Não concorde comigo só para agradar.
- Separe sempre o que você **viu e testou** do que você **acha** ou **supõe**.
- Quando passar um tempo sem me dar notícia, diga em poucas palavras o que está fazendo.

## O que é o jogo
- Jogo casual de pesca, meio idle, em 3D estilizado. Roda no navegador e no celular (iPhone 16 deitado,
  pelo GitHub Pages) e no PC.
- O pescador é o Seu Chico (ou a Dona Rosa). Ele pesca sozinho; o jogador toca na hora certa da fisgada,
  junta moedas, completa a coleção de peixes e compra coisas na loja.
- Mapas: **Mar Aberto**, **Ártico** e **Amazônia** (com regiões, lugares, eventos como Piracema,
  Pororoca e Encontro das Águas).
- Barcos: **Clássico**, **Farol** e **Chalana** (a Chalana é a mais nova: barco-casa com terraço,
  varas extras, rotina na viagem, âncora, lampião, sino).
- Pets: cachorro, gato e papagaio, com cores. Bichos que visitam: tartaruga, águas-vivas, tubarão,
  papagaio pirata ladrão, jacaré, boto, arara, tucano, macaco e outros.
- Lendas (Iara, Mapinguari, Boitatá, Boto, Mula, Onça, Naia e as do mar/Ártico), com pistas, etapas e
  garrafas com história. Diário, conquistas, ranking, baús, bônus diário, fantasias (roupas), Maré
  dourada, combo de fisgada.

## Regras que você não pode quebrar
1. **Não mexa no jogo.** Não edite `index.html`, `fonte12/` nem nada do jogo. Não faça merge.
   Não envie nada para o branch `main`.
2. **O save dos jogadores é sagrado.** Fica no `localStorage` (chaves `mare-mansa-*`).
   Teste **só** em `http://127.0.0.1:<porta>/`. **Nunca** abra o site publicado
   (`luqinhaxdx-arch.github.io`) para testar.
3. Não gaste créditos de serviços pagos (ElevenLabs, geradores de imagem/3D) sem me perguntar antes.
4. Não coloque nome de modelo de IA, e-mail ou dado pessoal em nenhum arquivo ou commit.
5. A sua entrega fica num branch novo chamado `analise` (veja "Entrega" no fim).

## Primeiro: leia o projeto
- `ANTIGRAVITY.md` (guia para agentes: regras, onde fica cada coisa, como gerar e testar).
- `fonte12/LEIA-ME.md`, `fonte12/build12.py` (o build), `fonte12/patches.py`, `fonte12/amazonia.py`,
  `fonte12/animacoes.py`, `fonte12/fantasias.py`, `fonte12/chalana.py`, `fonte12/chalana/chalana.js`,
  `fonte12/amazonia/` (arte 2D e as lendas em camadas), `fonte11/BALANCEAMENTO.md` (economia).
- `patch-notes/` e `relatorios/` (o histórico de tudo que foi feito) e `planos/chalana.md`.
- Como o jogo é feito hoje (confira no código):
  - Um arquivo único, `index.html` (uns 7,8 MB), gerado por `python3 -I fonte12/build12.py` a partir de
    `fonte12/base-11.5.2.html` mais trocas de texto `once(velho, novo)`.
  - 3D com three.js (`WebGLRenderer`). Barcos, pescador, pets e bichos são **montados em código** com
    formas simples (caixas, cilindros, esferas, tubos), sem arquivos de modelo 3D.
  - A Amazônia tem arte em canvas 2D. Algumas lendas são imagens em camadas (`.webp` embutidas) animadas
    por pivô.
  - Som: arquivos `.wav` embutidos e sons feitos na hora com Web Audio (osciladores).

## Como ver o jogo de verdade
- O ambiente já tem Chromium e Playwright: `require('playwright')` funciona e `chromium.launch()` não
  precisa de opções. Não reinstale. Para o 3D aparecer no teste use
  `args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']`.
- Gere a versão de teste (tem acesso interno em `globalThis.__mm`; nunca publique):
  ```bash
  mkdir -p /tmp/mm/dbg
  MM_DEBUG=/tmp/mm/dbg/index.html python3 -I fonte12/build12.py
  grep -o 'data-release="[^"]*"' /tmp/mm/dbg/index.html | head -1 | sed 's/data-release="//;s/"//' > /tmp/mm/dbg/version.txt
  cd /tmp/mm && python3 -m http.server 8766 --bind 127.0.0.1
  ```
- Para ver tudo liberado, abra primeiro `http://127.0.0.1:8766/dbg/version.txt`, grave um save de
  teste no `localStorage` e só depois abra `http://127.0.0.1:8766/dbg/`. Exemplo do estado de moedas
  (chave `mare-mansa-moedas`):
  ```json
  {"v":1,"coins":200000,"pile":40,"earned":0,"slot":-1,"upg":{},"pets":{"dog":{"skins":[0],"skin":0},"cat":{"skins":[0],"skin":0},"parrot":{"skins":[0],"skin":0}},"pet":null,"companions":["dog","cat","parrot"],"farol":true,"active":true,"chalana":true,"ch":1,"rods":2,"rodSt":[1,2],"legends":[],"chests":0,"stolen":0,"tips":{"coin":1}}
  ```
  Leia no código como liberar o Ártico e a Amazônia e como trocar de barco; `ferramentas/lendas.js`
  mostra como abrir uma lenda no mapa.
- O dia do jogo dura 1 hora real. Para ver noite, chuva e temporal, acelere o relógio do navegador no
  teste (troque `Date.now` e `performance.now` por uma versão com velocidade ajustável, só no teste).
- Telas para testar: celular deitado **852×393** (toque, `isMobile`) e PC **1366×768**. Tire as fotos
  com `deviceScaleFactor: 2`.
- O render do teste é por software: ele mostra como o jogo fica, mas **não mede desempenho** de um
  celular de verdade. Para desempenho, analise o código (número de objetos, luzes, sombras, tamanho das
  texturas, chamadas de desenho por quadro) e diga o que precisaria ser medido num aparelho real.

## Fotos que eu quero (salve em `planos/analise-fotos/`)
- Cada mapa (Mar Aberto, Ártico, Amazônia): de dia, à noite e com chuva ou temporal, no celular e no PC.
- Cada barco (Clássico, Farol, Chalana): tela cheia e de perto.
- Seu Chico e Dona Rosa de perto, com pelo menos 2 fantasias.
- Pets (cachorro, gato, papagaio) e os bichos que visitam, de perto.
- Alguns peixes de cada raridade (na coleção e na hora da captura) e algumas lendas no mapa.
- Telas: loja, coleção, diário, conquistas, mapa, personalizar, bônus diário, baú.
- Para cada foto, uma legenda curta com o que está bom e o que está ruim nela.

## A análise que eu quero
Para cada ponto: **o problema**, **por que importa** (para o jogador e para vender), **como resolver**,
**ferramenta ou modelo de IA** que ajuda, **esforço** (pequeno, médio, grande) e **impacto** (baixo,
médio, alto).

1. **Mecânica e economia.** Laço principal, ritmo, começo do jogo, metas de longo prazo, o que faz o
   jogador voltar, o que está confuso ou chato, o que falta. Não mude números: só proponha.
2. **Visual e direção de arte.** O jogo tem uma identidade clara? Cores, formas, coerência entre os 3
   mapas, entre o 3D e o 2D e entre o jogo e a interface.
3. **Modelagem 3D.** Faça uma lista de **todos** os modelos (barcos, pescador, pets, bichos, peixes,
   cenário) com uma nota de 1 a 5 e o que está errado em cada um (proporção, silhueta, detalhe,
   acabamento, se parece feito "de caixinha"). Eu **não estou satisfeito com alguns bichos e alguns
   modelos 3D**: diga quais são os piores e por onde começar.
4. **"Fotografia".** Câmera, enquadramento, luz, sombras, céu, água, reflexos, neblina, cor e
   pós-processamento (bloom, contraste, desfoque). Compare com jogos casuais bem acabados do mesmo estilo.
5. **Animação.** Pescador, pets, bichos, peixes, lendas, interface. O que parece duro ou "robótico".
6. **Som.** Liste todos os sons e músicas que existem (arquivo ou feitos na hora), a qualidade deles e
   o que falta: música por mapa, ambiente (vento, água, floresta, chuva), sons de interface, sons de
   bicho, mixagem e volumes. Diga quais ferramentas ou modelos de IA servem para cada coisa.
7. **Interface e experiência.** HUD no celular e no PC, leitura, toque, tutoriais, menus e acessibilidade.
8. **Desempenho e tamanho.** Peso do arquivo, tempo para abrir, uso de memória e bateria, o que pesa
   mais e como reduzir.
9. **Tecnologia: continuar como está ou mudar?** Compare com prós, contras, custo, risco e tempo:
   - (a) continuar em three.js montando tudo em código;
   - (b) continuar em three.js, mas com modelos feitos em Blender (glTF com compressão Draco/Meshopt e
     texturas KTX2) e animações de verdade (esqueleto);
   - (c) passar para uma engine (Godot, Unity, PlayCanvas, Babylon.js etc.).
   Diga o que acontece com o **save dos jogadores** em cada caminho (eles não podem perder o progresso)
   e qual você recomenda, com a ordem para fazer sem parar o jogo que está no ar.
10. **Ferramentas e modelos.** Quais programas e modelos de IA usar para modelagem 3D, texturas,
    animação, concept art, ícones e som. Diga o que cada um faz bem, o custo aproximado e se a licença
    permite uso comercial (fale do risco das licenças).
11. **Venda (comercialização).** O que falta para colocar o jogo à venda:
    - publicar nas lojas (app para iPhone e Android, por exemplo com Capacitor ou outro empacotador),
      ou continuar como site/PWA;
    - cosméticos e outros jeitos de ganhar dinheiro que combinam com um jogo calmo e não estragam a
      diversão;
    - salvar o progresso na nuvem e trocar de aparelho;
    - estatísticas de uso, proteção contra trapaça, termos de uso, privacidade (LGPD) e direitos de
      imagem e som;
    - página na loja: nome, ícone, fotos, vídeo curto.
12. **Plano de próximos passos.** Uma lista em ordem, separada em agora (1 a 2 semanas), médio prazo
    (1 a 2 meses) e longo prazo, com esforço e impacto, marcando o que precisa da minha aprovação
    (preços, economia, gasto com ferramentas).

## Entrega
- Crie o branch `analise` a partir do `main`. Nele, coloque:
  - `planos/analise-completa-AAAA-MM-DD.md`: a análise inteira, começando com um **resumo de uma
    página** (os 10 pontos mais importantes, do mais urgente para o menos);
  - `planos/analise-fotos/`: as fotos com nomes claros (ex.: `mar-aberto-noite-celular.png`).
- Faça commit e push **só** desse branch. Nada no `main`.
- No chat, me mande o resumo de uma página e as 10 fotos mais importantes.
- No fim, faça 3 perguntas sobre o que você precisa que eu decida para seguir.

FIM DO PROMPT
