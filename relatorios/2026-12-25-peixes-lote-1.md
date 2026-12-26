# Peixes, lote 1, e a pesca de verdade

No ramo `visual/cena-3d`. O jogo publicado não mudou.

## O que mudou
- **12 peixes novos nas Ilhas do Norte**, cada um com modelo e pintura só dele: Sardinha, Cavalinha, Carapau, Palombeta, Peixe-espada, Bonito, Agulha-preta, Atum-branco, Olhete, Cavala-wahoo, Raia-chita e Peixe-lua. A Sardinha-laje saiu e vai voltar como variação da Sardinha; quem já tinha uma fica com Sardinha.
- **Na água, só a silhueta**, com a forma e o comprimento do peixe fisgado.
- **Ao sair da água**, o modelo 3D gira no ar com nome, comprimento, peso, raridade e valor. No barco ele cai na caixa; na praia, vai para a mão.
- **Peixe grande briga mais:** a briga é mais longa e ele puxa até três vezes. O botão X segura. Errar faz ele correr, nunca escapar.
- **Tamanho fiel:** o comprimento sai do peso. No aquário é o tamanho de verdade. No ar, perto da câmera, a diferença é um pouco menor, para a sardinha não sumir.
- **Aquário ou venda:** na mochila e na tela que abre ao atracar. As moedas entram só na venda.
- **Foto do maior peixe:** refeita, com o peixe no tamanho de verdade.
- **Peso no computador:** o modelo do peixe é montado durante a briga. Os do aquário carregam ao descer para o porão e saem da placa de vídeo na saída.

## Testado
- Bateria completa, 42 grupos, sem erro de código. Uma linha da entrada na casa não completa a segunda parte, igual à rodada anterior.
- Pesca nos três barcos e na praia, escolha, venda, marcar para o aquário, descer e subir do porão, abrir um jogo salvo com Sardinha-laje.
- Atracar com os três barcos: a tela de escolha abre sozinha.
- Tempo por quadro (1600x900, Ultra): barco 7,18 ms, porão 6,25 ms, Enseada das Velas 6,98 e 7,60 ms.

## Não testado
Controle de verdade, computador fraco, Edge e celular.

## Falta
As outras 11 regiões ainda usam os corpos antigos. Para depois: variações de cor e a melhoria para peixes grandes ou raros.
