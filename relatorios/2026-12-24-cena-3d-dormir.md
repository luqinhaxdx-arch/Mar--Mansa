# Relatório: dormir sem parecer robô

Data: 24/12/2026. Ramo: `visual/cena-3d`. Nada mudou no `main` nem no jogo que está no ar.

## O que o dono pediu
A animação de deitar e levantar estava travada, "meio que um robozão". Refinar antes do porão.

## Qual era a causa
Só o corpo inteiro girava, como uma tábua. Nenhum braço, perna ou cabeça se mexia.

## O que mudou
- **Deitar:** senta, se espreguiça com um bocejo, apoia a mão no colchão, tomba de lado, sobe uma perna, depois a outra, vira de barriga para cima, estica as pernas e se ajeita no travesseiro.
- **Dormindo:** a barriga sobe e desce com a respiração, e a mão em cima dela acompanha.
- **Levantar:** abre os olhos devagar, apoia a mão, o tronco sobe primeiro, as pernas descem uma de cada vez, ele esfrega o olho, se espreguiça e só então fica de pé.
- **Câmera:** antes ficava atrás dele. Agora vem para a frente da cama e mostra o rosto.
- **Pular:** enquanto ele deita ou levanta aparece "Pular" (A ou E). Deitando, a tela já escurece; levantando, ele se apressa, sem corte.
- Ele senta um pouco mais perto do travesseiro.

## Medidas
- Nenhuma parte dá salto entre um quadro e outro, da primeira espreguiçada até ficar de pé.
- O corpo encosta no colchão, sem flutuar nem afundar.
- Do "Dormir" até a tela escurecer: cerca de 7 segundos. Para levantar: cerca de 6. Pulando, cai para 1 ou 2.

## Testado
Dormir inteiro, pular deitando, pular levantando, "Agora não", andar depois de levantar, rotina da casa, salvar e câmera do quarto. Sem erros. Não foi testado em controle de verdade.

## Arquivos
Novo `cena-3d/fonte/sono.js` (a parte da cama saiu de `rotina.js`). Ajustes em `corpo.js`, `sentar.js`, `rosto.js`, `ape.js` e `casa.js`. Fotos em `cena-3d/fotos/dormir/`.
