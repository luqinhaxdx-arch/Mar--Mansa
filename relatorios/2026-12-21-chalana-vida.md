# Chalana com vida: rotina da viagem, lanches e 8 animações
- Data: 21/12/2026
- Branch e commits: `chalana` (commits "Chalana com vida: rotina da viagem, lanches e 8 animações" e "Chalana: escada com pés e mãos nos degraus")
- Publicado no ar? Não. Está só na branch `chalana`, esperando o OK do dono para ir para o `main`.
- O que o dono pediu: "Inicie a próxima etapa". Depois, pediu para garantir que a subida da escada estivesse bem polida. É a etapa 4 do plano da Chalana: a rotina do pescador na viagem (cabine ou luneta), os lanches e as 8 animações extras. Cada animação tinha que passar no teste "não muda o tempo de pesca".

## O que foi feito
- `fonte12/chalana/chalana.js`:
  - **Rotina da viagem:** caminho pela cabine (para nas 3 janelas) ou ida à luneta (porta, escada da popa, terraço, luneta, volta). Pernas andando e subindo a escada, braços na escada e na luneta.
  - **Lanches:** maçã, banana ou sanduíche quando ele busca comida.
  - **Ajeitar as varas extras:** ele sai do banco, vai até a popa, mexe na vara e volta, longe do café, do cochilo e da mordida.
  - **Lampião:** ele vai até a porta e acende ao escurecer; apaga sozinho de manhã. O lampião tem vidro apagado e vidro aceso.
  - **Âncora:** com corrente e respingo na água.
  - **Varal, vasinhos e cortinas** balançam com o vento.
  - **Persianas** descem na chuva forte.
  - **Sino:** balança e toca com peixe Raro ou melhor.
  - **Bichos na viagem:** o cachorro vai à proa com as orelhas ao vento; o gato se espreguiça e boceja.
  - **Escada (polimento):** os pés agora pisam nos degraus (a perna dobra para alcançar o degrau certo, um pé de cada vez) e as mãos passam de degrau em degrau. Ele sobe só até o último degrau e dá um passo para o terraço; antes subia direto até a altura do terraço, em pé no ar. Perto da escada a altura do corpo segue os pés, sem a suavização que fazia os pés saírem do chão.
  - O código da rotina pega sempre as peças atuais do boneco (se a roupa ou o barco forem trocados, ele não mexe em peças antigas).
- `fonte12/chalana.py`:
  - liga o pescador à rotina e mostra a fumaça da chaminé enquanto ele usa o fogão;
  - a luz da porta só aparece com o lampião aceso;
  - avisa o sino na captura e chama a pose dos bichos na viagem.
- `fonte12/build12.py`: só a versão de teste expõe as funções da rotina. Nada muda na versão publicada.
- `patch-notes/2026-12-21-chalana-vida.md`: nota da atualização.

## Como foi testado
- Tudo em 127.0.0.1, na versão de teste, no PC (1366×768) e no celular deitado (852×393). Fotos de perto, com o jogo em câmera lenta.
- **Luneta:** porta, escada, terraço e luneta. Ele volta 1 s antes de o barco chegar.
- **Escada:** medida dentro do jogo, quadro a quadro, a distância entre o tornozelo e o degrau planejado, subindo e descendo (100 quadros):
  - pé apoiado: no máximo 1,2 cm; pé no ar: no máximo 3 cm do caminho planejado;
  - antes e depois da escada os pés ficam no chão (convés e terraço), sem pulo;
  - fotos de perto a cada 0,25 s, no PC e no celular. Na primeira foto antes do conserto dava para ver os pés deslizando e ele em pé no ar no topo.
- **Cabine:** ele aparece nas 3 janelas, sem nada atravessando a parede.
- **Lanches:** maçã, banana e sanduíche vistos em esperas diferentes.
- **Varas extras:** ele foi até a vara 2, ajeitou e voltou a sentar antes da mordida.
- **Âncora:** fotos a cada 0,2 s descendo (corrente, respingo) e subindo antes da viagem.
- **Lampião:** ao escurecer, ele foi até a porta, a luz acendeu na metade da parada e ele voltou ao banco. De dia o vidro fica apagado e sem luz.
- **Fumaça:** aparece cinza na chaminé durante o café. Antes estava clara demais e quase sumia no céu, então escureci.
- **Persianas e cortinas:** persianas descem com chuva forte (chuva forçada no teste e um temporal de verdade).
- **Varal e vasinhos:** balançam, conferido em números com o vento do jogo.
- **Bichos:** o cachorro foi à ponta da proa e o gato bocejou e se esticou no terraço.
- **Sino:** chamado com um peixe Lendário: balança. O som não dá para ouvir no teste (navegador sem som).
- **Não muda a pesca:** rodei 11 peixes com as animações ligadas e os mesmos 11 com elas desligadas, no mesmo save, sem varas extras.
  - Mordida, fisgada, puxada, viagem e peixe saíram iguais nos 11.
  - O total de moedas foi igual (54 e 54). Em 2 peixes, 1 moeda de arredondamento caiu em um peixe diferente, uma vez para cada lado.
  - Com as varas extras ligadas, os tempos também saíram iguais nos 11. Um peixe da vara principal mudou de espécie (nos dois casos ele escapou). Isso aconteceu porque as varas extras pescaram peixes diferentes antes, e o sorteio delas já é aleatório.
- **Erros:** nenhum erro na tela em nenhum teste.

## Problemas e pendências
- **Sino:** o plano dizia "ele toca o sino". Na hora da captura ele está segurando o peixe no banco, longe do sino. Por isso o sino balança e toca sozinho. Se o dono quiser, dá para pôr uma cordinha até perto do banco.
- **Peças pequenas:** sino, orelhas do cachorro e vasinhos são pequenos na tela do jogo. O movimento existe, mas aparece pouco no celular.
- **Lampião:** quando ele acende, ele fica de costas e cobre parte do lampião. Dá para ver o braço esticado e a luz acendendo.
- **Celular real:** não medi o desempenho num celular de verdade (o teste usa placa de vídeo simulada). As peças novas são poucas e simples.
- **Escada:** a mão que segura os degraus é a mesma que segura a xícara; a outra fica esticada à frente, fixa. Visto de costas, quase não aparece.
- **Publicação:** falta o dono ver e liberar para publicar.

## Save
- Nada muda no save: nenhuma chave nova, nenhum campo novo, nenhuma moeda ou nível mexido.
