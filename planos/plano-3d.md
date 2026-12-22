# Plano do rework em 3D

Decidido com o dono em 22/12/2026.

## A ideia

- Um **segundo jogo, clone do atual**, todo em 3D. O jogo de hoje não muda e continua no ar.
- Câmera em **órbita**: gira 360 graus em volta do barco. A vista normal continua parecida com a de hoje.
- Lugares apertados (Amazônia: muitas árvores e um rio estreito) terão câmera mais fechada.
- **Manter a identidade visual do jogo de hoje**, inclusive já na cena de teste: mesmas cores, formas,
  personagens, barco, clima e interface. A mudança é passar para 3D e refinar, não trocar de estilo.
  Comparar lado a lado com o Mar Aberto atual (a referência que o dono mais gosta).
- Visual cartunesco e pincelado, refinado e bonito. Nada de foto realista.
- Pesca calma e relaxante, porém épica. Quem quiser mergulhar tem história e expedições
  (referência: Sea of Thieves, mas sem primeira pessoa). O pescador pesca sozinho e o jogador guia a jornada.
- Visual e mecânica mais grandiosos, aproveitando o jogo que já existe.
- **Primeiro o computador.** Celular e outros aparelhos depois.

## Como fazer

- Base recomendada: **Three.js** (abre no navegador e aproveita a lógica atual). Outra engine só se o
  Three.js não der conta; a Unreal não exporta oficialmente para navegador.
- Hoje já são 3D (feitos em código, vistos de um ângulo fixo e colados no cenário): barco, pescador, pets e
  peixes. São 2D: água, céu, ilhas, árvores, bichos visitantes e lendas.
- O ponto mais difícil deve ser ter modelos 3D bonitos. Opções: Blender, bibliotecas gratuitas, gerador de 3D
  por IA (**pago só com o "sim" do dono**). Outra ferramenta de IA só se algo concreto travar.

## Cuidados

- O clone precisa de **save separado** (outras chaves): no mesmo endereço ele dividiria o `localStorage` com o
  jogo atual e poderia estragar o progresso de quem joga.
- Testar só em `127.0.0.1`. Nada vai para o ar sem o dono pedir.

## Etapas

1. **Cena de teste (feita, visual aprovado pelo dono em 22/12/2026; branch `visual/cena-3d`, guia em `cena-3d/LEIA-ME.md`):** mar, barco atual boiando, pescador e câmera girando. O dono testa no PC dele.
   Criar o clone completo ainda não.
2. Mar Aberto completo no visual novo.
3. Ligar a pesca, a loja e o save.
4. Ártico.
5. Amazônia, com câmera mais fechada.
6. Lendas, bichos e peixes.
7. Celular.

## Embaixo d'água (decidido pelo dono em 22/12/2026)

- **O jogo 3D mostra só a superfície, em qualquer ângulo.** Sem a linha que corta a tela e sem vista do fundo do mar.
  A câmera pode ficar quase na horizontal, mas sempre acima da água. (Decidido depois de testar a cena.)
- Os peixes aparecem como **silhuetas** na água, vistas através da superfície: pequenas para peixes pequenos, grandes para peixes grandes.
- Entra já na cena de teste, com poucas silhuetas de tamanhos diferentes nadando perto do barco.
