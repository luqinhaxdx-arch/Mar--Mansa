# Visual Ultra na cena 3D
- Data: 22/12/2026
- Branch: `visual/cena-3d`
- Publicado no ar? não. O `main` e o jogo atual não foram tocados.
- O que o dono pediu: displacement map, árvores fractais, alpha masking, texturas procedurais, sombras suaves, ambient occlusion, reflexo planar, partículas e luz volumétrica, tudo no Ultra, com uma seção para reduzir em PCs simples. Depois disso, refinar região por região.

## O que foi feito
- Relevo (displacement) e texturas de mato, pedra, areia, reboco, madeira e telha, criados pela própria cena. Nenhuma imagem baixada.
- Árvores fractais de quatro tipos, mais arbusto, junco e capim, com folhas recortadas (alpha masking).
- Sombras suaves nas ilhas e no barco, sombra nos cantos (ambient occlusion) e reflexo das ilhas e serras na água.
- Partículas: fumaça das chaminés, respingos, cachoeira, folhas, vaga-lumes, faíscas dos cristais e poeira de luz.
- Raios de sol e de lua, e facho de luz de verdade nos faróis (luz volumétrica).
- Botão "Gráficos": Leve, Médio, Alto e Ultra, mais 11 ajustes separados. Começa no Ultra.

## Como foi testado
- Chrome, nas 12 regiões: dia, amanhecer, entardecer, noite, mar agitado, tempestade, neblina, por trás, de cima e os três barcos. Sem erro no console.
- Todos os botões do painel clicados um por um, sem erro.
- Viagem de 15 segundos no Ultra: nenhum engasgo. Há uma travada curta logo ao abrir.
- Tempo de cada quadro neste PC (Radeon RX 6650 XT, 1600x900): Leve 1,99 ms (imagem menor, 1200x675), Médio 2,93, Alto 4,12, Ultra 5,05; a mais pesada medida no Ultra foi a Passagem das Rochas, 7,42. Para 60 quadros por segundo cabem 16 ms.

## O que ainda não está bom
- As pedras repetem um desenho de placas; aparece nos paredões grandes.
- A espuma no pé da cachoeira parece uma bola branca.
- O relevo e a sombra das ilhas aparecem pouco de longe, na vista normal.
- Bem de perto há um tracejado fino na aba do chapéu. Continua igual com cada efeito novo desligado.

## Pendências
- Não testado no notebook, no Edge, no celular nem em tela cheia.
- A escolha de qualidade não fica guardada ao fechar.
- `LICENSES.md` ainda não cita o Three.js (MIT).
- Próximo: refinar região por região, começando pelas Ilhas do Norte.

## Save
- Nenhuma chave ou formato de save mudou. A cena não usa `localStorage`.
