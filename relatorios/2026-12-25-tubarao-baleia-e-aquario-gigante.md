# Tubarão-baleia e aquário gigante

No ramo `visual/cena-3d`. O jogo publicado não mudou.

## O que mudou
- **Tubarão-baleia:** modelo próprio, com 12 m de verdade. Vive só no Grande Azul, um lugar fixo no canto do mar mais longe das ilhas. Aparece de dia, com céu limpo.
- **Aquário em cinco tamanhos:** os dois de antes continuam iguais. Nos três novos, uma parede do porão vira um arco de pedra e abre um salão. O último tanque tem 60 m de comprimento, 30 m de largura e 14 m de altura.
- **Salão:** bancos de frente para o vidro, passadeira, lampiões, boias gigantes, e um recife com arco de pedra, farol, baú, corais e algas altas dentro do tanque.
- **Peixes grandes:** nadam devagar, fazem curvas largas e são mansos. Os pequenos abrem caminho. Ninguém atravessa o vidro nem as pedras do arco.
- **Câmera:** no salão ela fica mais longe dele. A parede do arco some quando ficaria na frente, como já acontece na casa.
- **Pesos grandes** aparecem em toneladas.
- **Teste:** o painel "Escolher o peixe" ganhou o tubarão-baleia e um botão que leva o barco ao Grande Azul.

## Testado
- Briga, giro no ar e nado ao lado do barco, com o Clássico e a Chalana. Vender o tubarão-baleia e atracar com ele ao lado, nos três barcos.
- Comprar os quatro aumentos em sequência, pôr o tubarão-baleia no tanque, limpar o vidro, sentar no banco, salvar e abrir de novo.
- Passeio sorteado pelo salão nos três tamanhos: ele não atravessou nada e a câmera não saiu do lugar certo.
- Peixes nadando por 150 segundos simulados em cada tamanho: nenhum passou pelo vidro nem pelas pedras do arco.
- Tempo por quadro (1600x900, Ultra): salão com 187 peixes, 5,88 ms; porão antigo, 5,23 ms; barco, 6,36 ms.
- Bateria completa, 42 grupos, sem erro de código.

## O que saber
- O teste de peso usou o número real de peixes, mas a maioria ainda tem corpo repetido, porque os modelos novos não existem. Convém medir de novo quando os lotes chegarem.
- Na primeira entrada do dia com o tanque cheio, a tela de carregamento espera até 5 segundos. O resto dos peixes chega nadando.

## Não testado
Controle de verdade, computador fraco, Edge e celular.

## A aprovar
- O preço de venda ainda não conta o tamanho: o tubarão-baleia rende só umas 50 moedas. Perto de um aquário de 80.000 é pouco. Sugestão: peixe grande valer bem mais.
- Preços dos aquários: 4.000, 20.000 e 80.000 moedas. Limpeza: 150, 300 e 600.
- O tubarão-baleia está como épico, porque o nível lendário ainda não existe no jogo.
