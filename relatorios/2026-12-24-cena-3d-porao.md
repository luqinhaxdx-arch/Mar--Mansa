# Relatório: porão e aquário (lote 4 da casa)

Data: 24/12/2026. Ramo: `visual/cena-3d`. Nada mudou no `main` nem no jogo que está no ar.

## O que entrou
- **Descer e subir:** a porta do corredor mostra "Descer ao porão". Tem carregamento próprio, ele desce os últimos degraus sozinho e, na primeira vez, a câmera mostra o lugar. Para voltar, o botão perto da escada ou subir andando.
- **Porão:** pedra, vigas, lampiões, varal de luzinhas e fogareiro. Tem sofá virado para o aquário (dá para sentar), bancada de iscas, baú, rede, leme e âncora.
- **Lugares guardados para depois:** mesa do computador com um pano por cima e suporte das varas na parede (lote 5); estante de troféus vazia (lote 6).
- **Aquário no centro:** dá para dar a volta inteira e ver através dele. Tem areia, pedras em arco, corais, algas que balançam, bolhas, um farolzinho e um baú que abre. A luz da água mexe no chão, no teto e nas paredes.
- **Peixes em 3D:** os mesmos corpos da pesca, com a cor de cada um. Desviam uns dos outros e das pedras, às vezes disparam, e alguns vêm ao vidro quando ele chega perto. O aquário já começa com três.
- **Viveiro do barco:** todo peixe pescado cai nele, também na pesca automática. Cabem 20. Cheio, sai o mais comum; os raros e os marcados com estrela ficam. Só se o viveiro inteiro estiver marcado é que o peixe novo não entra.
- **Cuidar do aquário:** perto do vidro, o botão abre a lista de quem está nadando e de quem está no viveiro, para pôr, tirar e marcar. O peixe cai na água na hora.
- **Dois limites:** começa com 10 peixes pequenos (até 2 kg). O primeiro aumento leva a 20 peixes, até os médios (10 kg), e o cômodo cresce junto.

## Medidas
Tempo de um quadro em 1600x900, no computador do teste:

| Lugar | Ultra | Leve |
|---|---|---|
| Porão | 4,70 ms | 2,09 ms |
| Porão com o aquário maior | 4,75 ms | não medido |
| Casa | 6,04 ms | 3,31 ms |
| Mar | 7,44 ms | não medido |

O porão é mais leve que a casa e que o mar.

## Testado
- Descer, subir pelo botão e subir andando.
- Encostar no aquário por todos os lados, nos dois tamanhos: ele não atravessa.
- Câmera em mais de 10 mil posições: nunca fora do cômodo nem dentro da água.
- Peixes nadando 40 segundos com o tanque cheio: nenhum sai da água nem entra nas pedras.
- Pesca automática de verdade enchendo o viveiro, viveiro cheio, limite de tamanho e aumento do aquário.
- Fechar e abrir dentro do porão, e guardado estragado: abre sem travar.
- Painel só com os comandos do controle, simulados.
- Os testes antigos de casa, rotina, dormir, barco, praia e câmera: sem erros.

## Não testado
Controle de verdade, PC fraco, Edge e celular.

## O que falta ou é provisório
- **O aumento está de graça, só para testar.** O preço espera o sim do dono, e a cena 3D ainda não tem moedas.
- Os peixes ainda são os sete corpos genéricos. Os cerca de 100 modelos únicos entram em lotes.
- Os tamanhos de 35 e 60 peixes ficam para depois.
- O viveiro existe na lista, mas ainda não aparece como objeto no barco.
- Sem som.

## Arquivos
Novos: `cena-3d/fonte/porao.js`, `moveisporao.js` e `aquario.js`. Ajustes em `casa.js`, `chama.js`, `ape.js`, `cena.js`, `controle.js`, `guarda.js`, `pescaria.js`, `vara.js`, `rotina.js`, `larvivo.js`, `barco.js`, `comum.js`, `modelo.html` e `montar.mjs`. Fotos em `cena-3d/fotos/porao/`.
