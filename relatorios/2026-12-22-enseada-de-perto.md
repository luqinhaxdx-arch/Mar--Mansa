# Enseada vista de perto
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: roupas do varal com física de tecido, casa com mais detalhe e morro menos seco, agora que dá para andar. O personagem atual fica; depois só refinar roupa e animações.

## O que foi feito
- Varal: cinco peças de tecido com peso e vento. No temporal voam alto. O pescador empurra as roupas quando passa.
- Morro: capim, folhagens, samambaias, margaridas e cogumelos, com pintura do chão mais rica. O mato deita onde ele pisa.
- Trilha e praia: pedrinhas, conchas, algas e gravetos.
- Casa: tijolos aparentes, trepadeiras, rede com boias, calha com barril de chuva, escada, sino, peixe de madeira, galochas, tapete, bancada de vasos e horta.
- Farol: vasos e corda enrolada na entrada. A porta não mudou.

## Como foi testado
- Rota completa cais, casa, farol, praia e barco, sem prender. 140 passeios ao acaso: nenhuma vez dentro de parede ou na água.
- Tecido: vento calmo, temporal, pescador atravessando e parado no meio das roupas. Sem erro e sem rasgar.
- 28 fotos comparadas: vista do barco e outras regiões iguais. A da tempestade varia por causa do raio.
- Tempo de cada quadro a pé (Radeon RX 6650 XT, 1600x900), pior de dois pontos: Leve 2,58 ms (1200x675), Médio 3,74, Alto 5,45, Ultra 5,82. Quase igual a antes.

## Pendências
- Na primeira descida a tela escura dura mais: a imagem para por cerca de 0,8 segundo neste computador.
- Decidir a porta do farol: entrar ou retirar.
- Animações, roupa e comportamento nos barcos: não mexidos nesta etapa.
- Não testado no notebook, no Edge, no celular nem com controle de verdade.

## Save
- Nenhuma chave ou formato de save mudou.
