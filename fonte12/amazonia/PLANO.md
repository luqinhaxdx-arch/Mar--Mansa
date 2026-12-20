# Plano da Amazônia (3º mapa)

Regra: **não mexer no código da Amazônia sem avisar o jogador/dono antes**. Cada etapa é apresentada e aprovada antes de implementar.

## Já pronto
- Pinturas dos 12 lugares (fundo das molduras do peixe e da coleção): `lugar-01` a `lugar-12`.
- Pinturas das 7 lendas: `lenda-1` a `lenda-7`.
- Farol 1,3 vez mais rápido que o Clássico (20/12/2026).

## Decisões aprovadas
- Cenário feito em código, igual ao Mar Aberto e ao Ártico (céu, água, floresta, barco, mapa). Só as pinturas vêm do ElevenLabs.
- Liberação: 1.000 capturas (repetidas contam) + 40 espécies do Ártico. Sem custo em moedas.
- Renda: 1,7 vez o Mar Aberto.
- Viagem: do Mar Aberto passa pelo Ártico inteiro e depois chega; do Ártico é mais curta. Tempos saem da velocidade dos barcos no código.
- 12 lugares: Boca do Rio-Mar, Encontro das Águas, Igapó das Raízes, Lago das Vitórias-régias, Furo do Curupira, Paraná dos Jacarés, Remanso do Boto, Praia das Tartarugas, Cachoeira do Uirapuru, Várzea da Piracema, Igarapé dos Vaga-lumes, Porto da Samaúma. O mapa mostra os nomes.
- ~120 peixes reais da Amazônia (10 por lugar). Pirarucu é mítico.
- Ameaças: macaco-prego no lugar do papagaio pirata (+ macaco dourado → Animal Rush; caixinha tranca igual ao pirata). Jacaré-açu no lugar do tubarão (+ jacaré dourado).
- Eventos: Piracema (Fishing Rush da Amazônia), Pororoca (só visual), Encontro das Águas. Visitantes no barco: arara, tucano, boto.
- Clima: floresta fechada, rio estreito, igapó debaixo d'água, água escura do Rio Negro, neblina de manhã, vaga-lumes à noite, chuva tropical.
- Sons ficam para depois (ElevenLabs).

## Lendas (7)
Boto cor-de-rosa · Iara · Mula sem cabeça (aparece entre a floresta) · Boitatá · Onça-pintada lendária (Jaguaretê, no lugar do Curupira) · Mapinguari · Vitória-régia (Naiá).

**Ao adicionar as lendas, cada uma precisa de:**
1. Etapas completas, igual às lendas atuais (pista → expedição → tarefa → aparição), com quests/tarefas próprias.
2. Tempos de cada etapa (duração, prazo da pista, cronômetro visível de buff/debuff).
3. Recompensa (relíquia) e textos de aparição.
4. **Lore nas garrafas do Diário de Bordo**: histórias novas da Amazônia e de cada lenda.

## Ordem sugerida
1. Base: 3 regiões no lugar do `polar` true/false, 12 lugares e nomes no mapa, viagem, requisito, renda.
2. Visual em código.
3. 120 peixes.
4. Macacos, jacarés, visitantes.
5. 7 lendas (etapas, quests, tempos, garrafas).
6. Piracema, Pororoca, Encontro das Águas.
7. Sons.
