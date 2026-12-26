# Maré Mansa 3D: Mar Aberto (etapas 1 e 2)

**Para testar:** dois cliques em `ABRIR-CENA-3D.html` (Chrome ou Edge). Não precisa de internet nem de instalar nada.
A cena lembra mochila, conchas, hora, barco e lugar, só neste navegador e com nome próprio. O save do jogo de hoje não é lido nem tocado. "Começar do zero", na Pausa, apaga.

| Para | Controle | Teclado e mouse |
|---|---|---|
| andar na ilha / virar o barco | analógico esquerdo | WASD |
| girar a câmera | analógico direito | arrastar o mouse ou setas |
| acelerar o barco | RT | W |
| frear; parado, dá ré | LT | S |
| lançar a linha e fisgar na hora certa | X | X ou Espaço |
| ligar e desligar a pesca automática (só no barco) | B | B |
| mochila | Y | Y ou I |
| mapa | Select | M |
| pausa | Start | P ou Esc |
| ação que aparece na tela (atracar, entrar no barco ou na casa, sentar, pegar) | A | E |
| pular | A | Espaço |
| correr | RT ou L3 | Shift |
| pegar ou guardar a vara a pé | LB | V |

Nos menus, o analógico ou o direcional escolhe, A confirma e B volta. Trocar de barco, hora e clima, gráficos, tela cheia e o painel do rosto ficam na **Pausa**.
A roda do mouse aproxima e afasta; F tira e põe o brilho; H esconde os botões. Só as Ilhas do Norte têm cais para descer: pare o barco dentro do retângulo de luz, ao lado do cais, e aperte A.

## O que tem

- **12 regiões em 3D**, com os nomes e a ordem do jogo, numa volta que se fecha. Cada uma tem cor de água e paisagem próprias.
- **Dia inteiro a cada 1 hora**, como no jogo, com as mesmas cores de céu, serras e água. "Tempo acelerado" passa rápido.
- **Clima** automático (a mesma conta do jogo) ou escolhido: céu limpo, mar agitado, tempestade e neblina.
- **Barco livre:** acelera, freia, dá ré, vira e encosta nas ilhas sem atravessar. **Viagem pelo mapa:** recolhe a linha e vai direto até a região, desviando das ilhas. A viagem é sempre inteira, sem viagem rápida; mexer no leme devolve o barco a quem joga.
- **Filtro por cima da imagem:** brilho nos reflexos da água, no sol e nas luzes da noite (desligado, suave ou forte) e o granulado do jogo de hoje, um pouco mais forte.
- **Visual Ultra (começa ligado):** texturas e relevo feitos por conta, árvores fractais com folhas recortadas, sombras suaves,
  sombra nos cantos, reflexo das ilhas e serras na água, partículas (fumaça, respingos, folhas, vaga-lumes) e raios de luz.
- **Qualidade:** quatro níveis prontos e 11 ajustes separados no botão "Gráficos". A escolha não fica guardada ao fechar.
- **Pesca:** manual, com o anel que fecha e a hora certa do jogo de hoje, ou automática. A automática só existe no barco; na praia é sempre na mão. A pé só se pesca da beira da ilha, nunca em cima do cais.
- **Peixe fisgado:** na água só aparece a silhueta, no tamanho e na forma dele. Quando sai, o modelo 3D gira no ar com nome, comprimento, peso e valor, e cai na caixa do barco. Peixe pesado briga mais e puxa a linha: o mesmo botão X segura. Ninguém perde peixe.
- **Manchas de pesca:** cada região tem lugares marcados no mar: cardume (espuma e gaivotas), água funda (azul escuro) e pedras com algas. Cada peixe tem lugar, hora e clima preferidos, e os raros só saem com tudo certo. As manchas mudam de lugar a cada 6 horas do jogo. O Grande Azul é diferente: um lugar só, sempre no mesmo canto do mar, longe das ilhas, onde vive o tubarão-baleia.
- **Tubarões:** depois do show no ar ele volta para a água e nada manso ao lado do barco, até ser vendido. Barco parado, ele dá voltas por perto.
- **Aquário ou venda:** na mochila, ou na tela que abre ao atracar, cada peixe tem "Aquário" e "Vender". Os escolhidos vão para a água quando ele desce ao porão.
- **Porão e aquário:** a porta do corredor da casa desce. Perto do vidro, o botão abre a lista para pôr e tirar peixes. São cinco tamanhos. Do terceiro em diante, uma parede do porão vira um arco de pedra e abre o salão. No último, o tanque tem 60 m de ponta a ponta e cabe um peixe de cada espécie, até o tubarão-baleia.
- **Moedas:** o peixe rende moedas quando é vendido. Com a caixa cheia, o mais comum é vendido sozinho. Peixe raro, espécie nova, fisgada boa e barco maior rendem mais.
- **Baús:** o do pé da cama e o do porão abrem e guardam as mesmas coisas (conchas, frutas, canecas e a cadeira).
- **Aquário que suja:** só enquanto se joga. Os peixes nunca morrem. Limpar custa moedas.
- **Computador do porão:** abre a Loja do Porto, com melhorias, varas, barcos e cores de barco. As varas compradas ficam na parede, onde ele troca de vara. Os barcos comprados ficam amarrados na enseada, e o escolhido vai para a vaga dourada.
- **Só fora de casa:** a vara some ao entrar e volta ao sair; a cadeira de mochila só abre do lado de fora.
- **Versão de teste:** moedas infinitas e nada exige peixes pescados. Em Pausa, "Moedas: infinitas" troca para contar de verdade, e "Escolher o peixe" faz o próximo peixe ser o que você quiser. **No lançamento:** trocar `VERSAO_DE_TESTE` para `false` em `fonte/moedas.js` e montar de novo. Os botões de teste somem e todos começam do zero, mesmo quem tiver progresso salvo do teste. "Testar barco" troca o barco sem comprar.
- **Não tem (é das próximas etapas):** som, pets, bichos visitantes e lendas.

## Para quem for continuar

Os arquivos de `fonte/` são juntados nesta ordem e dividem os mesmos nomes:

| Arquivo | O que é |
|---|---|
| `comum.js` | ondas, cores, luz e funções usadas pelos sombreadores |
| `qualidade.js` | os quatro níveis e a lista de ajustes; o estado atual fica em `Q` |
| `luz.js` | sombras suaves, sombra nos cantos (oclusão) e raios de luz |
| `texturas.js` | texturas, mapa de relevo e folhas recortadas, desenhados na placa ao abrir |
| `clima.js` | hora do dia, clima e as tabelas de cor (dia, entardecer, noite, tempestade) |
| `ceu.js` | céu, sol, lua com a fase do dia, estrelas, nuvens, serras e raio |
| `mar.js` | água, reflexo, rastro, chuva na água e silhuetas dos peixes |
| `ilhas.js` | oficina: terra, árvores, casas, faróis, rochas, arcos, cais, veleiros |
| `arvores.js` | árvores fractais (redonda, pinheiro, palmeira, seca), arbusto, junco e capim |
| `chuva.js` | mapa de onde a chuva bate, pingos e chão molhado |
| `capricho.js` | oficina das regiões modeladas à mão: peças de beirada arredondada, terreno macio, chão pintado, plantas em massa e sombra fina |
| `plantas.js` | o modelo de todas as plantas de vaso: folhas e pétalas, 11 espécies, as 5 etapas de crescimento, vasos pintados, floreiras, trepadeiras e horta |
| `molhado.js` | roupa e bota que molham e secam, pegadas e respingo do pé |
| `rosto.js` | expressões do pescador, quando cada uma aparece e o painel de teste |
| `corpo.js` | andar, correr, morro, gestos parado, pose no ar e sentado |
| `sentar.js` | bancos e cadeiras: achar, sentar, levantar e a câmera da vista |
| `vara.js` | vara, pesca da praia, peixe na mão e pegar conchas e estrelas |
| `embarque.js` | entrar e sair do barco com movimento, atracar e preparo da ilha aos poucos |
| `enseada.js` | as Ilhas do Norte: casinha, farol, cais, praia, bosque e ilhotas em volta |
| `tronco.js` | madeira maciça: o tronco da praia, com raiz, galhos e corte, e o barquinho em construção |
| `floravelas.js` | a vegetação que só existe na Enseada das Velas: veleira, leque, vergada, lírio-vela, flâmula, almofada e a Vela-mãe |
| `velaria.js` | a casa das velas: térreo, escada, segundo andar, a troca de andar e o baú com moedas e a Concha-vela |
| `enseadavelas.js` | a Enseada das Velas: baía, casa das velas, cais, barcos ancorados, vila na ilhota, o que muda de perto e os lugares para animais |
| `regioes.js` | as 12 regiões (`monta`), veleiros, luz dos faróis e a viagem |
| `raso.js` | mapa do que é sólido em cada região, para o barco não atravessar |
| `caminho.js` | acha por onde o barco passa entre as ilhas, de qualquer ponto do mar até a região escolhida |
| `leme.js` | motor, direção, batida e piloto da viagem |
| `tripula.js` | o pescador da ilha dentro do barco: banco, cabine e vara apoiada no convés |
| `vaga.js` | retângulo de luz ao lado do cais, quem está dentro dele e o caminho curto de atracar e sair |
| `pescaria.js` | pesca no barco, manual e automática, hora certa e mochila |
| `pescada.js` | a briga, a silhueta na água, o peixe girando no ar, a caixa no convés e a escolha entre aquário e venda |
| `manchas.js` | onde, quando e com que clima cada peixe aparece (`HABITO`), o sorteio, as manchas no mar, a neblina de alguns dias e o painel "Escolher o peixe" |
| `peixeforma.js` | a oficina dos peixes: corpo, olho, nadadeiras, pintura e nado |
| `peixes.js` | uma ficha por espécie (`PEIXE3D`): forma, cores, pintura e comprimento de 1 kg (`um`) |
| `tubaroes.js` | as fichas dos tubarões e o nado ao lado do barco (`COMPANHIA`) |
| `controle.js` | botões do controle, menus pelo controle e pausa |
| `barco.js` | barco, pescador, lampião e linha de pesca |
| `vida.js` | gaivotas, chuva e respingos |
| `particulas.js` | fumaça, respingos, cachoeira, folhas, vaga-lumes, faíscas e poeira de luz |
| `filtro.js` | brilho (bloom) e granulado; cada sombreador marca no canal alfa o quanto o ponto brilha |
| `casa.js` | a casa por dentro: cômodos, móveis, luz, câmera, porta e tela de carregamento |
| `gato.js` | o gatinho: formas do corpo (`FORMAS`), esqueleto (`OSSOS`), cores (`TINTA_GATO`), a pele e a câmera do carinho |
| `gatoanda.js` | o gatinho em movimento: passada, corrida, virada, pulo, rabo com molejo, onde ele sobe (`POLEIROS`), por onde anda e o que resolve fazer |
| `gatopose.js` | o gatinho parado: sentar, se lamber, se espreguiçar, deitar e dormir (`JEITOS`), e como ele desce e sobe do porão com o pescador |
| `carinho.js` | fazer carinho: o pescador se ajoelha, a mão segue o gatinho (`LINHA_CARINHO`) e ele reage |
| `gatofora.js` | o gatinho fora de casa: perdido na ilha (`CANTOS_GATO`), 12º dia na porta (`DIA_DA_PORTA`), adoção, seguir o pescador, entrar e sair dos barcos e a pergunta ao sair de casa |
| `gatomolha.js` | o gatinho na chuva (molhar, se chacoalhar, gotas), as patinhas no chão, o peixinho e a câmera do carinho na ilha |
| `bicho.js` | a oficina dos animais: transforma uma ficha (ossos, formas, pintura) em bicho de pele única, com esqueleto e sombrinha, na mesma técnica do gatinho |
| `coelho.js` | o coelho: modelo, três pelagens, gestos, pulo, fuga em zigue-zague e a entrada na toca |
| `gaivotas.js` | a gaivota: modelo, gestos parada, andar na areia, decolar, voar em curva, frear e pousar |
| `caranguejo.js` | o caranguejo: modelo, oito pernas que pisam sem escorregar, gestos das garras e o buraco na areia |
| `borboletas.js` | a borboleta: seis cores, bater de asas, voo de flor em flor e pouso que balança com a flor |
| `pombinha.js` | a pombinha: modelo, gestos e o bando que voa e pousa junto (pose e voo vêm de `gaivotas.js`) |
| `marcas.js` | pegadas dos bichos na areia, cada um com a sua; a onda e o tempo apagam |
| `fauna.js` | quem mora em cada ilha (`R.fauna`): tocas, buracos, flores, poleiros, quem assusta quem, chuva, noite e a corridinha do gatinho |
| `vasos.js` | os 8 vasos em volta da casa: escolher a semente, plantar, regar, crescer com os dias, florir, murchar sem água e a chuva que rega |
| `rotina.js` | o dia dele: café, frutas, roupas, armário da cozinha e a cadeira de praia |
| `cafe.js` | o cafezinho das ilhas: garrafa, canequinha, a animação de servir e a conquista |
| `sono.js` | deitar, dormir e levantar da cama |
| `porao.js` | o porão: tamanhos, paredes, escada, luz da água, descer e subir |
| `moveisporao.js` | móveis e enfeites do porão |
| `salao.js` | o salão dos três aquários maiores: arco, paredes, câmera, recife, e como os peixes nadam no tanque grande |
| `aquario.js` | o tanque, os peixes nadando, o viveiro do barco e o painel |
| `icones.js` | desenhos da loja e do baú |
| `papel.js` | desenho da carta náutica, feito a partir das ilhas de verdade (cores em `TINTA_DA_TERRA`) |
| `carta.js` | HUD (letreiro de baixo, atalhos do canto) e a carta viva: onde você está, para onde aponta, sua casa e os peixes de cada região |
| `moedas.js` | moedas, quanto cada peixe rende e todos os preços (`PRECOS`, aprovados pelo dono) |
| `baus.js` | os dois baús e o que está guardado |
| `limpeza.js` | o aquário que suja e a limpeza |
| `frota.js` | barcos amarrados na enseada e as fotos deles na loja |
| `computador.js` | o computador, a loja e a parede das varas |
| `trofeus.js` | as onze famílias de troféus, a estante do porão e a prateleira da sala (metas em `FAMILIAS`) |
| `laguinho.js` | o laguinho perto da casa e o treino da fisgada (lugar e tamanho em `LAGO`), e a pesca nas poças da maré (`R.poca`) |
| `chama.js` | botão da ação em cima do objeto e as bolinhas do que está perto |
| `guarda.js` | salvar e lembrar |
| `cena.js` | câmera, quadro a quadro e botões |
| `pintura.js` | guarda cor e direção das superfícies do barco para a luz ao vivo |
| `modelo.html` | a página e os botões |
| `extrair.mjs` | tira do `index.html` atual o barco, o pescador, os desenhos, o relógio do clima e o Three.js r175 |

`gerado/` e `ABRIR-CENA-3D.html` são gerados, não editar:

```bash
node --expose-internals cena-3d/fonte/extrair.mjs   # só se o jogo atual mudar
node cena-3d/fonte/montar.mjs
node cena-3d/fonte/fotos.mjs                        # refaz as fotos de cena-3d/fotos/ultra
```

- **O barco fica sempre no centro; o mundo é que anda** (`viagem.S` = lugar na volta, em metros; 520 m por região).
- Em `monta(o, L)`, `L(ângulo, distância)` é o ponto visto do barco parado (0 = fundo da vista normal, 90 = direita). O que cairia na rota é empurrado para o lado.
- As regiões abrem na versão simples e ganham o detalhe aos poucos (`trabalha`), para não travar. A mais próxima vem primeiro.
- Para ligar a viagem do jogo (etapa 3): `viaja(número da região)` começa e `viagem.etapa` diz em que pé está.

No endereço: `?r=6` região (0 a 11), `&h=21` hora, `&clima=tempestade`, `&indo=10` já navegando há 10 s, `&az=180&el=20&dist=17`
câmera, `&barco=1`, `&brilho=nao` (ou `suave`, `forte`), `&grao=nao`, `&q=leve` (ou `medio`, `alto`, `ultra`) e cada ajuste pelo nome que está em `qualidade.js` (ex.: `&volume=nao`), `&luneta=-18&fov=9` olha as ilhas de perto, `?porao=x,z,giro` já dentro do porão (`&nivel=0` a `4` para o tamanho do aquário), `&parado&limpo` para fotos iguais, `&raio` e `?medir` (tempo de cada quadro no título da aba).

**Só a superfície (decisão do dono, 22/12/2026):** o jogo 3D não mostra embaixo d'água, em nenhum ângulo. Sem linha de
corte e sem vista do fundo; a câmera desce até quase a horizontal, mas fica sempre acima das ondas. Os peixes
continuam como silhuetas vistas através da superfície: somem na vista rasante e ficam mais fracos quanto mais fundo.

**Regiões modeladas à mão.** A primeira é a Ilhas do Norte (`enseada.js`), com o visual aprovado em `referencias/ilhas-do-norte/`: cor lisa,
volume e detalhe no nível do barquinho, sem textura realista. Ela usa as medidas de quem olha da vista normal (x para a direita, z negativo para o fundo).

**Escala: a régua é o pescador** (o dono quer explorar as ilhas a pé e entrar nas casas). Em pé ele tem cerca de 3,1 e o chapéu 1,6.
Toda porta nasce com vão perto de 2,5 de largura por 4,3 de altura, para caber skin e chapéu maiores sem ninguém se abaixar; cais e caminho têm uns 4 de largura.
Em `enseada.js`, `ESCALA` aumenta tudo e afasta do olho na mesma medida, então a vista do barco não muda. `?regua` no endereço põe bonecos em pé para conferir
(nas portas, um maior: 3,6 de altura e chapéu de 2,1).

**A pé (`ape.js`, teste de andar):** câmera própria em terceira pessoa, separada da câmera do barco. O mapa de onde dá para pisar sai do próprio desenho da ilha:
para liberar outra região, ela só precisa preencher `R.chaoAPe` (chão, pisos, troncos, paredes para a câmera, ponto de partida e vaga do barco), como no fim de `enseada.js`.
Velocidade, tamanho e câmera ficam juntos em `JEITO`. O corpo é provisório: o personagem definitivo entra no lugar de `criaPescador()` e `mexeCorpo()`.
`?ape` no endereço já abre a pé; `?ape=x,z,giro,câmera` abre num ponto certo.

**De perto (`deperto.js`):** camada que só é montada quando ele desce e some quando volta ao barco: mato rasteiro que deita onde ele pisa, pedrinhas, conchas e os miúdos da casa.
As roupas do varal (`varalVivo`) são tecido de verdade: malha de pontos presa nos pregadores, com peso, vento do clima e o corpo do pescador. Cada nova ilha explorável precisa da sua camada de perto.

**Mar na praia (`costa.js`):** faixa de água própria em volta das ilhas feitas com `terreno`. O mar grande abre espaço perto da areia e a areia do fundo aparece através da água rasa.
A função `praia` diz altura, espuma e quanto a água sobe na areia; tamanho e ritmo vêm do clima. Para outra ilha, basta chamar `poeCosta` como em `enseada.js` e informar `R.costa.olho` (ponto do mar visto da praia).
`?onda=0.35` congela a onda num momento, para comparar fotos.

**Nada atravessa (`mapaDeAndar` em `ape.js`):** o mapa sai do próprio desenho da ilha. Peça mais baixa que `JEITO.pisa` vira chão e ele pisa em cima; mais alta vira obstáculo. Cada pé procura o próprio chão (`pisaNoChao`). Toda peça sólida precisa entrar em `R.chaoAPe.pecas`; árvores entram em `troncos` (batida) e `copas` (abrigo da chuva).

**Chuva (`chuva.js`):** a ilha é vista de cima, na direção da chuva, e o mapa guarda onde a gota bate. Dele saem a gota que para no telhado, o pingo no chão e nos objetos, e o que fica seco embaixo de abrigo. Vale para qualquer ilha com `R.chaoAPe`; peça que só existe de perto precisa da camada 6.

**Molhar e secar (`molhado.js`):** roupa, bota, pegadas e respingo do pé. Os tempos ficam em `TEMPO`. `?roupa=1` e `?molhado=1`, junto com `?parado`, mostram a roupa e o chão molhados sem esperar a chuva.

**Rosto (`rosto.js`):** olhos, sobrancelhas, bigode e bochechas são recortados da própria cabeça do modelo; a boca é nova e muda de forma. As oito expressões ficam em `ROSTOS`; `humor()` escolhe qual aparece. Outra parte do jogo pode pedir uma com `sente("feliz", 2)` (nome e segundos). `?rosto=feliz` prende uma expressão e `?retrato` abre com a câmera na frente dele.

**Corpo (`corpo.js`):** o pé que apoia fica preso no chão e o resto do corpo se ajeita em volta. Ladeira, arrancada, freada e curva inclinam o tronco. Parado, ele alterna os gestos de `GESTOS`. O pulo e a queda ficam em `caminha()`, em `ape.js`; força e peso ficam em `JEITO`.

**Pulo sem bugar:** no ar valem as mesmas paredes do chão, mais o mapa `teto` (o que está em cima da cabeça). Por isso ele não passa por cima de cerca nem sobe em telhado.

**Sentar (`sentar.js`):** quem desenha o banco marca o lugar com `m.assento(x, y, z, folga)`, com y no topo da tábua e a frente para +z. `{ reclina: 1 }` recosta e `{ vista: ângulo }` escolhe o lado da câmera. Bancos das próximas ilhas devem ser marcados do mesmo jeito. Precisa haver na frente um lugar livre onde ele caiba em pé.

**Mãos e vara (`vara.js`):** cada momento da pesca é uma pose em `POSES` (lugar da mão, inclinação da vara, tronco) e um tempo em `DURA`. A vara encolhe nas costas e no colo. Os peixes e a hora certa vêm de `pescaria.js`.

**Entrar e sair do barco (`embarque.js`):** `bordo.fase` diz o momento (anda, vira, pula, firma, senta, casa; na volta: recolhe, navega, encosta, solta, levanta, volta, sobe). Ele e o pescador do barco são dois bonecos; a troca acontece com os dois na mesma pose (`bordo.casa`). Barco novo precisa de `bordo` em `BARCOS` (onde ele pisa, onde senta, tamanho e peso). Ilha nova precisa de `R.chaoAPe.vaga` com `lado` e `porta`, e água funda no caminho de `tracaRota()`. A ilha é preparada em pedaços por `prontaIlha()` e `aqueceIlha()` enquanto ele pesca, para não travar na chegada.

**Um pescador só (`tripula.js`):** o boneco da ilha (`aPe.gente`) é o único que aparece, também dentro do barco. O boneco que vem no modelo do jogo fica invisível e serve de guia para o banco, a cabeça e a vara. `proporcao.mjs` só ajusta, na montagem, o lugar da vara dele e a altura do banco; se o jogo mudar esse trecho, a montagem para e avisa. `abreVara` (`barco.js`) abre a vara para o lado quando ela vai para trás.

**Tamanho dos barcos (`BARCOS` em `barco.js`):** a régua é a porta. A do Farol e a da Chalana têm a altura da porta da casa, com folga dos lados e em cima; a ordem é Clássico, Farol, Chalana. `tam` cresce o barco e as medidas dele juntas; o pescador, a vara e o banquinho ficam do tamanho de sempre. `folga` é a distância até o cais e `cabine` é a parede que a câmera respeita.

**Proa e portas (`arrumaConves` e `arrumaPorta` em `barco.js`):** nos barcos de cabine o banquinho fica junto da grade, para a linha e o peixe passarem por fora do barco. Em `bordo`, `banco` é onde ele senta, `cai` é onde ele cai do pulo e `muda` lista as peças da proa que saem do caminho. As portas abrem sempre para fora.

**Vaga (`vaga.js`), a marca padrão de todo ponto no mar com missão ou parada:** a luz é pintada na água por `vagaLuz` (`comum.js`), usada em `mar.js` e `costa.js`, com uma cortina clara por cima. Lugar e giro vêm de `R.chaoAPe.vaga` e o tamanho vem do barco em uso. `bordo.lado` diz para onde a proa fica (1 mar, -1 areia). Ilha nova precisa deixar a água livre em volta da vaga e um vão na corda do cais.

**Pegar do chão:** os objetos ficam em `R.chaoAPe.achados` (`{ x, z, y, tipo, cor }`) e os modelos em `ACHADOS`. Cada um volta para a praia um dia do jogo depois de pego.

**Casa por dentro (`casa.js`):** cenário separado (`lar.cena`), na mesma escala da ilha. Enquanto `lar.dentro` vale, `quadroLar()` desenha o quadro e o mar e as ilhas ficam parados. Cômodos e janelas estão em `LAR`; a porta de fora, em `R.chaoAPe.porta`. A câmera (`cameraLar`) fica sempre no mesmo ângulo e na mesma distância: só as paredes de fora, o chão e o teto a seguram. A parede de dentro que ficar entre ela e o pescador some (`cortaParedes`). Não pôr de volta desvio de quina nem subida automática.
Andar, colisão e sentar são os mesmos da ilha: o mapa sai das próprias peças. A câmera (`cameraLar()`) nunca sai da casa: encolhe antes das paredes (`DIVISAS`) e dos móveis altos (`ALTOS`) desliza para o lado mais aberto (`desvioLivre()`) e sobe quando falta espaço. O tamanho da casa está em `LAR.meio`, `LAR.alto`, `caixa` e `DIVISAS`. Mudou uma parede ou um móvel alto de lugar, mude também nessas listas. Outro cenário com carregamento usa `trocaCenario(texto, faz)`.
`?casa=x,z,giro,câmera,altura` abre lá dentro (`?casa` sozinho abre na porta).

**Móveis (`moveis.js`):** `moveisDaCasa()` tem o que fica no chão e `paredesDaCasa()` o que fica pendurado. Peça baixa vira obstáculo sozinha. Deixe livre a frente do que abre.

**Casa viva (`larvivo.js`):** as janelas são desenhadas com a cena de fora, por `pintaJanela()`, cada uma no recorte exato de quem olha; `TAM_VISTA` tem o tamanho e o ritmo por qualidade. A televisão usa `previsao()`, com a mesma conta do clima. As conchas mudam em `LUGARES`. A foto do recorde sai de `tiraFoto()`; o quadro, a prateleira e o relógio têm o lugar em `LAR`. A foto é guardada à parte, com `-foto` no nome.

**Dormir (`sono.js`):** `FILME` guarda dois filmes curtos, `deita` e `acorda`. Cada parte do corpo tem a sua lista de `[segundo, valor]`, então dá para mexer só na perna ou só na cabeça. `tomba` é quanto a parte deitou e `rola`, quanto ela virou de barriga para cima. `MAOS` diz onde a mão fica; as presas no colchão não saem do lugar enquanto o corpo se move. `apressaSono()` é o botão de pular.

**Rotina (`rotina.js`):** `PONTOS` lista os lugares da casa que aceitam a ação da tela. O que está na mão é `rotina.item` e o que ficou no barco é `rotina.barco`; `mexeRotina()` põe a peça na mão esquerda, no chão (durante a briga com o peixe) ou ao lado do banco (`LUGAR_BARCO`). Roupas são só cores em `ROUPAS`: `mede_roupa()` descobre uma vez a que parte cada vértice pertence e `veste()` repinta. A cadeira aberta entra nos assentos da ilha ou da casa com `cadeira: true` e sai com `fechaCadeira()`. Itens do armário entram em `ARMARIO`.

**Botão que segue (`chama.js`):** `lugarDaAcao()` diz em que ponto do cenário o botão fica; sem ponto, ele volta para o rodapé. Lugar novo em `PONTOS` precisa de `marca`. Nos painéis, item que a setinha deve escolher leva `data-foca`.

**Espelho (`pintaEspelho()` em `larvivo.js`):** desenha a casa de novo, só no recorte do vidro e só quando ele aparece na tela.

**Alturas da casa:** o ombro dele fica em 0,79 e o braço alcança 0,37 (medidas da casa). O que ele pega deve ficar entre 0,5 e 1,05. `m.baixa(f, …)` desenha um móvel mais baixo sem mudar largura nem fundo.

**Salvar (`guarda.js`):** grava sozinho a cada 10 segundos, ao pescar, ao pegar concha, ao trocar de cenário e ao fechar. Com qualquer coisa no endereço nada é lido nem gravado, para os testes saírem iguais; `?salvar=nome` usa um guardado à parte. Guardado estragado é ignorado. A escolha dos gráficos ainda não é guardada.

**Boca:** desligada a pedido do dono. Para voltar, `BOCA = true` em `rosto.js`.

**Entrar no barco (futuro):** reaproveitar os passos de `mexeSenta()` (vai, vira, sobe, fica, desce).

**Mapa do mar (`regioes.js`):** o mar é um mapa aberto. `NO_MAR` diz onde fica o meio de cada região (x para o leste, z para o sul) e `MAR` é a beira do mundo, onde a maré segura o barco. Mudar uma região de lugar é mudar dois números: a cena, a carta e as viagens acompanham.

**HUD e carta (`carta.js` e `papel.js`):** a carta é desenhada sozinha a partir das ilhas: a terra sai do mapa de batida (`raso.js`); árvores, casas, faróis e arcos saem de onde eles estão. Ilha refeita aparece certa no mapa sem desenhar nada à mão. Os ícones vêm do jogo original pelo `extrair.mjs`. Atalhos de menu ficam no canto superior direito; botão de ação fica em cima do objeto. Dentro de casa a tela não mostra hora nem clima, nem no mapa: isso é da televisão. `noPapel(x, z)` diz onde um ponto do mar cai no papel.

**Barco livre (`leme.js`):** `LEME` guarda força, freio, ré e velocidade máxima. `viagem.S` e `viagem.L` são o lugar do barco no mapa do mar e `bordo.g` é o rumo. O casco é medido por círculos (`circulos`) contra o mapa de `raso.js`, feito aos poucos com o desenho das ilhas; ilha nova entra sozinha.

**Botões (`controle.js`):** os números ficam em `BOTOES`, com o jeito padrão (Xbox) e o genérico. Os botões principais foram escolhidos pelo dono: não trocar sem perguntar.

**Pesca (`pescaria.js`):** a hora certa está em `notaDe()`, com as mesmas contas do jogo de hoje. Peixes por região em `CARDUME`.

**Peixes em 3D (`peixes.js`):** cada espécie tem uma ficha só dela, e `metrosDe()` dá o comprimento de verdade pelo peso. No aquário uma medida da cena é um metro; no mar, `METRO`. No ar, perto da câmera, a diferença entre pequeno e grande é um pouco menor, para a sardinha não sumir. O modelo do peixe fisgado é montado aos poucos durante a briga (`montagem`) e só os últimos quatro ficam na memória da placa de vídeo. Os do aquário entram no carregamento do porão e saem com ele (`carregaTanque`, `esvaziaTanque`). Espécie sem ficha usa o corpo antigo.

A segunda é a Enseada das Velas (`enseadavelas.js` e `floravelas.js`). As outras 10 continuam na oficina antiga (`ilhas.js`) até a vez delas. Para fazer a próxima, copie o jeito de `baiaDasVelas(R, o)` e chame em `monta`.
Cada ilha feita à mão preenche: `R.modelo`, `R.costa`, `R.chaoAPe` (se der para andar), `R.verde`, `R.luzes`, `R.sombra` (caixa e altura da sombra de perto), `R.montaPerto` (mato e conchas de perto), `R.mexe` (o que balança), `R.arvore` (árvore dela na carta) e `R.lugares` (cantos guardados para animais e lendas).

**Café em toda ilha (`cafe.js`):** preencha `R.cafe = { garrafa, caneca, pe: [x, z], giro, cor, lado }`: onde ficam as duas peças, onde ele para, para onde olha e a cor da caneca em `CORES_CANECA`. O tampo da mesa fica na altura de .73 do chão. O resto (servir, tomar, guardar e contar para o troféu) já vem pronto.

**Casa com segundo andar:** `R.chaoAPe` é o andar de baixo e `R.chaoAPe.cima` o de cima, com a sala em `sala` e a escada nos dois. `trocaDeAndar()` passa de um mapa para o outro no meio da escada, e o gato faz o mesmo. Exemplo em `andaresDaVelaria()`.

**Baú de tesouro:** cada ilha pode ter um, que abre uma vez só. O que já foi aberto fica em `tesouros`; a concha de cada ilha tem o nome em `NOME_TESOURO`.

**Planta nunca em cima de objeto:** `semPlanta()` em `enseadavelas.js` mantém o mato longe do tronco, do barquinho, da casa e da poça.

Fotos: etapa 1 em `fotos/`, etapa 2 em `fotos/etapa-2/` (antes do visual Ultra), visual Ultra em `fotos/ultra/`, Ilhas do Norte de perto em `fotos/ilhas-do-norte/`.
