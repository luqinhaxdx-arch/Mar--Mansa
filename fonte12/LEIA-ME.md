# Fonte da versão 11.5.2 (a versão que o jogo usa agora)

`base-11.5.2.html` é o arquivo `Jogar.html` do pacote exportado do ChatGPT (`Mare-Mansa-11.5.2-Completo.zip`,
revisão `9ff0bc8`), sem mudanças. Ele é um arquivo único (código, estilos, imagens e fontes) e já inclui tudo
o que foi feito aqui antes: balanceamento das Etapas 1 a 4, relógio do mar, lendas dinâmicas, Maré de
principiante, Maré dourada, botão de zerar e a camada de celular.

`build12.py` gera `../index.html` e `../version.txt` com os ajustes do GitHub:
- **Save:** as mesmas chaves de antes (`mare-mansa-portatil-71`), para ninguém perder o progresso.
- **Celular:** manifest e ícone para a tela inicial.
- **Atualização:** `data-release` = hash da página, igual ao `version.txt` (mostra "Nova versão disponível").
- **Patches novos:** se existir `patches.py`, ele roda com a função `once(old, new)` (troca que precisa
  aparecer uma vez só), do mesmo jeito que os arquivos da `fonte11`.

Para gerar: `python3 fonte12/build12.py`
Build de teste (nunca publicar): `MM_DEBUG=/caminho/index.html python3 fonte12/build12.py` (expõe `globalThis.__mm`).

Quando vier uma versão nova do ChatGPT: troque o `base-*.html` pelo `Jogar.html` novo, confira se o save
ainda usa `Rv = "mare-mansa-v6-r2", zv = "mare-v4-device"` e rode os testes.

A `fonte11/` fica como histórico (11.3.7 + nossos patches) e guarda o simulador de ritmo
(`fonte11/simulador/`) e as regras do balanceamento (`fonte11/BALANCEAMENTO.md`).
