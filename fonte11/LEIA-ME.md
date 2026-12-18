> **Histórico.** O jogo agora é gerado pela `fonte12/` (versão 11.5.2, que já inclui tudo daqui). Esta pasta continua com o simulador e as regras do balanceamento.

# Fonte da versão 11.3.7 (Segredos do Oceano)

Esta é a versão que o jogo usa agora (`index.html` da raiz). Ela foi feita no ChatGPT a partir da 7.1.0 deste repositório e trouxe muita coisa nova: Ártico (257 espécies), barco Farol com 2 pets, itens da loja, Gold Fish, Diário de Bordo com expedições, Personalizar, ranking e mais. Ela já inclui tudo da 7.1.0: pets 3D, moedas, tutorial, garrafas, clima e camada de celular.

Os arquivos vieram do site do jogo no ChatGPT, sem mudanças:
- `main.js`: o jogo inteiro (Three.js incluído).
- `style.css`, `port.css`, `diary.css`: estilos.
- `*.webp`, `marca.svg`, `icon.svg`, `lib/*.woff2`: imagens e fontes.
- `pagina.html`: a página original do site.

`build11.py` junta tudo num arquivo único (`../index.html`) que funciona no GitHub Pages e também aberto direto do zip. Ajustes que ele faz:
- **Save:** usa as mesmas chaves da versão do GitHub (`mare-mansa-portatil-71`), então quem já jogava continua de onde parou.
- **Sem servidor:** relógio do mar pelo aparelho; aviso de atualização por `version.txt`; o ranking da turma só funciona no link do ChatGPT, então aqui ele mostra um aviso e os recordes pessoais.
- **Celular:** textos de "clique" viram "toque" (também na dica das lendas e nos avisos de notificação).
- **PC 1111–1350 px:** botões compactos na barra de baixo, para o Aquário não ficar coberto.
- **Pistas das expedições (círculo dourado):** no celular a área de toque tem no mínimo 34 px de raio. O toque/clique na pista vale mesmo quando ela fica por cima de um botão da barra (a pista do Kraken ficava em cima do botão "Fossa das Sombras" e abria o mapa).
- **Diário no celular deitado:** lista e página da lenda lado a lado, cada uma com rolagem própria, e a gravura menor, para o botão "Iniciar e navegar" aparecer sem rolar. A rolagem é mantida quando o diário se atualiza.
- **Expedição iniciada durante a travessia:** ao chegar no mar da lenda, o barco segue sozinho para a região dela.

Para gerar de novo: `python3 fonte11/build11.py`

Build de teste (nunca publicar): `MM_DEBUG=/caminho/index.html python3 fonte11/build11.py` gera uma cópia com `globalThis.__mm` exposto, usada nos testes automáticos das lendas.

A pasta `fonte/` guarda a versão 7.1.0 antiga, só como histórico.

## Balanceamento (Etapas 1, 2 e 3)
Economia de moedas refeita: veja `BALANCEAMENTO.md`. As mudanças ficam em `balanceamento.py`
(carregado pelo `build11.py`); relógio do mar e lendas em `lendas.py`; ritmo (Maré de principiante, Etapa 4, Maré dourada e botão de zerar a partida) em `ritmo.py`. Patch notes em `patch-notes/` na raiz; análise de ritmo em `ANALISE-RITMO.md`. Simulador em `simulador/` (`node fonte11/simulador/report.js`).
