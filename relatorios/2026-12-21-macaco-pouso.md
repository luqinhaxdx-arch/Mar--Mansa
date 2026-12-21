# Macaco pousa no lugar certo
- Data: 21/12/2026
- Branch: `amazonia` → `main`
- Publicado no ar? Sim (`version.txt`: 4246efb370ff)
- O que o dono pediu: "tem hora que ele não tá pousando no lugar certo no barco, ele pousa muito pra trás e fica flutuando."

## O que foi feito
- `fonte12/amazonia.py` (fim, "Pouso do macaco no lugar certo"):
  - `mmMkRaid`: com gato, o ponto de pouso era `c[0] - r * .9` (atrás da pilha, no ar). Agora é a própria pilha.
  - `mmMkTrip` e `mmSwap`: o macaco pousava no ponto do papagaio (`c[1] + .3`, acima do poleiro). Agora pousa no poleiro (`c[1]`).
  - Tamanho do macaco pulando no Farol multiplicado por 0,84, igual ao modelo parado.

## Como foi testado
- Build de teste local, celular deitado, Amazônia, barco Clássico com gato: viagem e roubo capturados quadro a quadro. Pouso no convés e nas moedas, sem erro no console.

## Problemas e pendências
- Não consegui ver os bichos no Farol no save de teste montado à mão; o ajuste do Farol é o mesmo cálculo do Clássico.

## Save
- Nenhuma chave ou formato de save mudou.
