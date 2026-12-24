# Relatório: o mar virou um mapa aberto

Data: 24/12/2026. Ramo: `visual/cena-3d`. Nada mudou no `main` nem no jogo que está no ar.

## O que mudou
- **O mar não é mais uma volta.** Antes as doze regiões ficavam em fila, uma depois da outra. Agora cada uma tem o seu lugar fixo, e dá para navegar entre elas em qualquer direção.
- **A carta mostra as ilhas de verdade.** O desenho sai das próprias ilhas 3D: formato, árvores, casas, faróis, arcos e pedras. O visual continua o do jogo original.
- **Sem tracejado.** Não existe mais rota nem trilho.
- **O marcador fica onde o barco está** e aponta para onde ele está virado. Na ilha, ele vira o rosto do pescador e acompanha a caminhada. Em casa, fica na casa.
- **Viajar pelo mapa:** o barco sai de onde estiver, vai direto e desvia das ilhas e dos veleiros. A viagem é sempre inteira: não existe viagem rápida.
- **Beira do mapa:** a maré segura o barco.
- **Entre as regiões** o letreiro mostra "Mar Aberto". Os peixes são os da região mais próxima.
- O jogo guardado antes desta mudança abre no lugar equivalente.

## Provisório
As ilhas são as mesmas de antes, só colocadas nos novos lugares. Quando cada região for refeita, o mapa se redesenha sozinho.

## Testado
As 132 viagens possíveis entre as doze regiões: todas chegaram, sem bater. Também: navegar até a beira, controle simulado no mapa, mapa aberto no barco, na ilha e em casa, jogo guardado antigo e novo, atracar, desembarcar, casa, loja, troféus, conchas, pesca e um teste de ações ao acaso com dois barcos.

| Tempo por quadro (1600x900, Ultra) | Antes | Agora |
|---|---|---|
| Ilhas do Norte, no barco | 7,50 ms | 7,67 ms |
| Ilhas do Norte, a pé | 6,08 ms | 5,86 ms |
| Meio do mapa, com regiões em volta | não medido | 6,16 ms |

## Não testado
Controle de verdade, computador fraco, Edge e celular.

## Ajuste depois da revisão do dono
- Saíram a neblina e o trecho acelerado. As viagens entre regiões levam de 37 segundos a 2 minutos e 24 segundos.
- Mexer no leme durante a viagem devolve o barco a quem joga.
- O jogo também guarda o lugar do barco no meio da viagem.
- O piloto alivia antes de curva fechada perto de pedra. As 132 viagens foram refeitas por inteiro, sem batida.
