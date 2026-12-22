# Etapa 6: medidor para testar no iPhone (21/12/2026)

Feito no branch deste lote, saído do `main` publicado (`d84a54f37839`). **Publicado** no `main` com aprovação do dono ("Pode publicar").

## O que mudou

- `fonte12/medir.py` (novo): uma caixinha de medição que **só aparece** quando o endereço termina em `?medir`.
  Quem abre o jogo normal não vê nada. Ela não grava nada no save.
- `fonte12/build12.py`: chama o `medir.py`.

## O que a caixinha mostra

- tempo até o jogo abrir e até o 1º desenho do mar;
- quanto foi baixado (o Safari às vezes não informa);
- quadros por segundo: média e um número por minuto (se cair com o tempo, o celular está esquentando);
- travadas: quadros que demoraram mais de 0,1 s, e as grandes, de mais de 0,5 s;
- tamanho da imagem do jogo, qualidade, se o modo econômico ligou sozinho e o limite (60 ou 120).

Botões: **Copiar** (copia o texto para colar no chat) e **Esconder**.

## Vi e testei (PC, tela de celular deitado 852x393)

- Sem `?medir`: nenhuma caixinha.
- Com `?medir`: a caixinha apareceu, contou certo e o save ficou com as mesmas chaves.
- Os quadros por segundo no teste do PC deram 3 a 6, porque o Chrome de teste roda **sem placa de vídeo**.
  Esse número não vale; o que vale é o do iPhone.
  ![medidor](fotos-etapa-6/medidor.png)

## Roteiro para o dono no iPhone 16 (depois de publicar)

1. No Safari, abra o jogo com `?medir` no fim do endereço. Deixe o celular **deitado**.
2. Feche o Safari e abra de novo com o mesmo endereço (a 2ª vez mostra a abertura com o jogo guardado).
3. Jogue normal por **5 minutos** no Mar Aberto; se der, viaje para a Amazônia e fique mais 3 minutos.
4. Toque em **Copiar** e cole no chat. Diga também: o celular esquentou? a bateria caiu quanto?
5. Se puder, repita com o "Modo de Pouca Energia" do iPhone ligado.
