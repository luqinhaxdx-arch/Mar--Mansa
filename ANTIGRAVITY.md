# Guia para outro agente continuar o Maré Mansa

Este arquivo explica como continuar o trabalho no jogo sem quebrar nada. Leia tudo antes de mexer.
O dono do jogo escreve em português do Brasil e fala por voz: responda em pt-BR, curto e simples,
sem porcentagens (escreva "1,5 vez" em vez de "50% a mais").

## 1. Regras que não podem ser quebradas

1. **O save do jogador é sagrado.** O jogo guarda o progresso no `localStorage` do navegador, nas chaves
   `mare-mansa-portatil-71` e `mare-mansa-portatil-71-semente` (e outras `mare-mansa-*`).
   - Nunca troque esses nomes, nunca mude o formato do save, nunca chame `localStorage.clear()` ou
     `removeItem` em código do jogo.
   - Não mexa na troca `Rv = "mare-mansa-portatil-71"` em `fonte12/build12.py`.
   - Nada é devolvido nem cobrado do jogador: níveis e moedas ficam como estão.
   - **Testes:** rode o jogo só em `http://127.0.0.1:<porta>/` (servidor local). Nunca abra o site publicado
     (`luqinhaxdx-arch.github.io`) no navegador do dono para testar: o save dele mora lá.
     As ferramentas de teste limpam o `localStorage`, e isso só é seguro no endereço local.
2. **Balanceamento** (preços, tempos, chances, renda): explique o que vai mudar e espere o "sim" do dono
   antes de fazer. Correção de bug, ajuste visual pedido e recurso pedido podem ser feitos direto.
3. **Estilo visual:** respeite o visual do jogo. Tem que funcionar no celular (iPhone 16 deitado, pelo
   GitHub Pages) e no PC (notebook com RTX 3050 e PC de mesa).
4. **Todo buff ou debuff tem cronômetro na tela.**
5. **Conteúdo caro novo** (barcos, etc.) pede também uma coleção de peixes, não só moedas.
6. Nunca coloque nome de modelo de IA, e-mail ou dado pessoal em commit, código ou arquivo.
7. Seja sincero: se uma ideia for ruim para o jogo, diga.

## 2. Onde fica cada coisa

- `index.html` + `version.txt` (raiz): o jogo publicado. **Não edite à mão**: são gerados pelo build.
- `fonte12/base-11.5.2.html`: o jogo original. **Nunca edite.**
- `fonte12/patches.py` e `fonte12/amazonia.py`: todas as mudanças, como trocas `once(velho, novo)`
  (o texto velho tem que aparecer uma vez só no arquivo).
- `fonte12/amazonia/arte.js` e `fonte12/amazonia/arte-lendas.js`: desenhos da Amazônia (canvas 2D).
- `fonte12/amazonia/<lenda>-rig/`: os kits das lendas em camadas (ver item 5).
- `patch-notes/`: notas de cada atualização. `relatorios/`: relatórios técnicos (ver item 6).
- `ferramentas/lendas.js`: tira fotos das lendas dentro do mapa da Amazônia.

## 3. Como gerar e testar

```bash
# build de verdade (gera index.html e version.txt)
python3 -I fonte12/build12.py

# build de teste, com acesso interno (globalThis.__mm). NUNCA publique este.
mkdir -p /tmp/mm/dbg
MM_DEBUG=/tmp/mm/dbg/index.html python3 -I fonte12/build12.py
grep -o 'data-release="[^"]*"' /tmp/mm/dbg/index.html | head -1 | sed 's/data-release="//;s/"//' > /tmp/mm/dbg/version.txt
cd /tmp/mm && python3 -m http.server 8766 &

# fotos de uma lenda na Amazônia (precisa de Node + Playwright com Chromium)
# argumentos: amz <lenda> <etapas>; etapa 3 = pista fantasma, 4 = aparição
BASE=http://127.0.0.1:8766/dbg/ OUT=saida-testes node ferramentas/lendas.js amz boitata 3,4
```

Antes de publicar, confira: nenhum erro no console, a lenda aparece inteira no tamanho real do jogo,
celular deitado e PC.

## 4. Git e publicação

- Repositório: `luqinhaxdx-arch/Mar--Mansa`. `main` = o que está no ar (GitHub Pages).
- `amazonia` = base de trabalho. Cada lenda nova fica no seu próprio branch até o dono aprovar.
- Branches de agora:
  - `mapinguari-rig`: Mapinguari em camadas **pronto**, esperando aprovação (não está no ar).
  - `boitata-rig`: Boitatá **em andamento** (feito a partir do `mapinguari-rig`, então já tem o Mapinguari).
- Fluxo para publicar (só depois do "pode colocar no jogo"):
  ```bash
  python3 -I fonte12/build12.py                # gera index.html e version.txt
  git add -A && git commit -m "..."            # no branch da lenda
  git checkout amazonia && git merge <branch>  # leva para a base
  git checkout main && git merge --ff-only amazonia && git push origin main amazonia <branch>
  curl -s https://raw.githubusercontent.com/luqinhaxdx-arch/Mar--Mansa/main/version.txt  # confere
  ```
- Commits com nome `luqinhaxdx-arch` e e-mail `luqinhaxdx-arch@users.noreply.github.com`.
- Envio de tags dá erro 403: não use tags.

## 5. Lendas em camadas (o trabalho atual)

O dono manda um ZIP por lenda com camadas PNG alinhadas, `rig.json` (ordem e pivôs) e `LEIA-ME.txt`.
Regras do dono para cada kit:
- "Não redesenhe … e não volte para formas básicas de código." Use as imagens do kit.
- "Não balance a imagem inteira. A animação precisa ser por camadas."
- Trabalhe num branch. Teste só aquela lenda no mapa da Amazônia. Não mexa nas outras lendas.
- Arrume emendas e buracos (pivô, sobreposição, ordem das camadas) antes de mostrar.
- No fim, mostre: (1) antes/depois dentro do mapa da Amazônia no tamanho real; (2) um GIF curto;
  (3) o que mudou nos arquivos.
- Só passe para a próxima lenda depois da aprovação do dono.

Como foi feito (copie o padrão de `iara-rig/` e `mapinguari-rig/`):
1. `fonte12/amazonia/<lenda>-rig/original/` guarda o kit sem mudança.
2. `preparar.py` reduz pela metade (alfa pré-multiplicado), recorta cada camada no seu tamanho, salva
   `.webp` e escreve `<lenda>-rig.json` (canvas, pivôs já divididos por 2, camadas com x/y/w/h).
   `funde_corte()` suaviza só a borda do corte de uma camada que fica por cima de outra (tira a linha clara).
3. `fonte12/amazonia.py` embute o rig antes de `function Gf(`:
   `globalThis.mmMapRig = {..., src: {id: dataURI}}` (veja os blocos da Iara e do Mapinguari).
4. Em `arte-lendas.js`, uma função `mmArtXxxRig(e, t, B)` desenha as camadas com
   `translate/rotate/scale` em volta dos pivôs. Ela devolve `false` enquanto as imagens não carregaram, e a
   config usa o desenho antigo nesse caso: `f: (c,u,B) => mmArtMapRig(c,u,B) || mmArtMapinguari(c,u,B)`.
   - Coordenadas: o chão/linha d'água é y = 0, o centro é x = 0; a figura fica acima (y negativo).
   - `mmArtLegCfg` no fim do arquivo tem por lenda: `glow` (cor do brilho), `gy` (altura do brilho),
     `refl` (reflexo), `water`, `fx`/`fw` (faíscas na água), `s` (escala).
   - `B` = modo leve (pista fantasma / aparelho fraco): desenhe menos efeitos.

### Boitatá (próximo passo)

Pedido do dono: "integrar só o Boitatá na Amazônia usando o ZIP, ordem e pivôs do rig.json, cabeça com
rotação pequena, corpo com respiração leve, base fixa, fumaça subindo e fogo alternando os 3 quadros.
Mostrar antes/depois no tamanho real e GIF." O LEIA-ME pede fumaça subindo e sumindo, fogo a 8-10 quadros
por segundo com brilho pulsando, e que ela "continue ameaçadora, nada fofa".

Já feito no branch `boitata-rig`: kit em `boitata-rig/original/` e `boitata-rig/preparar.py` (ainda não
rodado). **Defeito do kit:** o verde-escuro do corpo e da cabeça veio transparente (só ficaram os contornos)
e há pontinhos soltos. O `preparar.py` resolve: acha as áreas fechadas pelo contorno e pinta com o
verde-escuro das escamas, apaga os pontinhos e divide cada quadro do fogo em parte da crina (gira com a
cabeça) e parte do corpo. Confira o resultado em cima de fundo claro e escuro antes de seguir.

Plano da animação:
- Ordem: base (fixa) → fumaça (duas cópias defasadas subindo e sumindo) → corpo (respiração: escala Y de
  1 a 1,008 no pivô `corpo`) → cabeça (rotação de até 1,8° e um avanço leve no pivô `cabeca_pescoco`) →
  fogo (quadro `floor(t*9) % 3`, opacidade e brilho pulsando; a parte da crina dentro da transformação da cabeça).
- Tamanho: o desenho antigo é baixo e comprido; o novo é uma serpente enrolada e alta. Comece com uns 270
  unidades de altura (escala ≈ 0,35 da imagem já reduzida), vitórias-régias na linha d'água.
- Ajuste a config do `boitata` (hoje `gy: -40, fx: 60, fw: 200`): algo como `gy: -130, fx: 0, fw: 140`.
- Depois: patch note `patch-notes/2026-12-20-boitata-camadas.md`, linha no `patch-notes/README.md`,
  commit, push do branch, mostrar ao dono e esperar.

Lendas que ainda faltam no padrão novo (uma por vez, quando o dono mandar o ZIP): boto, mula, onça, naia.

## 6. Relatório ao fim de cada atualização (obrigatório)

Toda vez que terminar uma tarefa (mesmo sem publicar), crie `relatorios/AAAA-MM-DD-<assunto>.md` e uma
linha no topo da tabela de `relatorios/README.md`. O relatório é para o próximo agente entender o que
aconteceu, então seja exato:

```markdown
# <assunto>
- Data:
- Branch e commits: (hash curto e mensagem)
- Publicado no ar? (sim/não; se sim, o version.txt novo)
- O que o dono pediu: (palavras dele)
## O que foi feito
- arquivo → o que mudou e por quê
## Como foi testado
- comandos, resultado, erros no console
## Problemas e pendências
- o que ficou faltando, defeitos do kit, dúvidas para o dono
## Save
- confirme: nenhuma chave ou formato de save mudou
```

Além disso, toda mudança que vai para o jogo ganha um patch note em `patch-notes/` (começa com
**Resumo** curto, depois **Detalhes**) e uma linha no topo de `patch-notes/README.md` no formato
`| Data | [Título](arquivo.md) | descrição |`.
