# Relatório: ajustes do barco e do cais

- Data: 23/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: corrigir os cinco pontos que ele achou no teste (com fotos).

## O que foi feito
- **Sair do barco:** ele leva a vara para as costas, apoia a mão no banco, inclina o corpo, levanta com os pés no chão do barco, vira para o cais em dois passinhos e emenda no pulo. O barco balança com o peso. O pulo não foi mexido.
- **Sentar na volta:** depois do pulo ele se vira em dois passinhos, busca o banco com a mão, senta devagar e o barco afunda um pouco. Vale para os três barcos.
- **Parede invisível no cais:** as pontas das tábuas da rampa contavam como parede. Agora só seguram os postes e a corda que se veem. O segundo par de postes foi um pouco mais para a frente, para a corda acompanhar.
- **Pesca automática:** só no barco. Na praia o botão some e o B não faz nada.
- **Água dentro do barco:** não aparece mais, nem no barco dele nem no bote parado no cais. O bote ganhou um assoalho. Não foi criada nenhuma mecânica de água entrando.
- **Ondas tremendo com o barco rápido:** as ondinhas eram pequenas demais para o desenho do mar ao longe e piscavam. O mar ganhou mais detalhe na distância média, cada onda some aos poucos antes de ficar pequena demais, e as marolinhas baixam um pouco na velocidade.

## Como foi testado
- Movimento medido quadro a quadro nos três barcos: nenhum salto de cabeça, quadril, pés ou mãos ao levantar e sentar.
- Tremor das ondas medido com o barco a toda, em mar limpo e agitado: nas distâncias em que mais aparecia, caiu para cerca de um sétimo do que era. O mar tem a mesma cara nos quatro climas, por fotos.
- Entrada do cais andada em 16 direções, de cada ponto, e atravessada reto e na diagonal. A corda da rampa segura dos dois lados.
- Água no casco: 45 momentos em mar agitado para cada barco. No Clássico ela aparecia e agora não; no Farol e na Chalana não acontecia.
- Passeio completo nos três barcos, bancos, pesca na praia (quatro peixes na mão; um minuto com a automática pedida e nenhum peixe) e botões ao acaso: nenhum erro.
- Tempo de cada quadro (Radeon RX 6650 XT), antes e agora: a pé, Leve 3,97 / 4,10 ms e Ultra 5,89 / 5,91 ms; no barco, Leve 3,07 / 2,65 ms e Ultra 6,26 / 6,26 ms.

## Pendências
- O tremor das ondas foi medido por conta, não visto em movimento. Falta o dono confirmar a olho.
- Continua a travadinha de cerca de um quarto de segundo, uns seis segundos depois de abrir.
- Em alguns rumos perto do cais, o convite para descer só aparece mudando de posição.
- A manga da blusa ainda tem a borda serrilhada nos barcos Farol e Chalana.
- A mochila esvazia ao fechar a cena. Sem som. No celular não há direção pelo toque.
- Não testado: controle de verdade, computador fraco, Edge e celular.

## Próxima etapa sugerida
Interior da casa, na ordem definida pelo dono: casa, próximas ilhas, mecânica de pesca e, por último, o som.
