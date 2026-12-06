# Slay the Spire 2 — referência de cartas

Referência de design para o **Carnaval Manager**. Dados do jogo na versão **v0.114.0** (branch beta, que já inclui o 6º personagem, The Fool), extraídos dos arquivos do jogo com nomes e textos da **localização oficial em português**. Nome em inglês entre parênteses.

**Como ler:** `6 (9)` = valor base (valor com a carta melhorada). Custo em ⚡ energia; ★ = custo em Estrelas (Regent). `X` = gasta toda a energia. `—` = não jogável. Coluna *Melhoria* só aparece quando a melhoria muda algo além de números.

## Panorama

Total: **717 cartas** (incluindo fichas, condições, maldições e cartas de evento).

### Cartas por personagem e raridade

| Personagem | Básica | Comum | Incomum | Rara | Ancestral | Total |
|---|---|---|---|---|---|---|
| Ironclad | 3 | 20 | 38 | 27 | 2 | 90 |
| Silent | 4 | 20 | 38 | 27 | 2 | 91 |
| Regent | 4 | 20 | 38 | 27 | 2 | 91 |
| Necrobinder | 4 | 20 | 38 | 27 | 2 | 91 |
| Defect | 4 | 20 | 38 | 27 | 2 | 91 |
| The Fool (só beta) | 3 | 20 | 38 | 28 | 2 | 91 |
| Incolores | 0 | 0 | 40 | 26 | 0 | 66 |

### Curva de custo (cartas de personagem, sem básicas)

| Personagem | 0 | 1 | 2 | 3 | 4+ | X | só ★ | Ataque / Técnica / Poder |
|---|---|---|---|---|---|---|---|---|
| Ironclad | 12 | 45 | 18 | 7 | 1 | 2 | 0 | 36 / 30 / 19 |
| Silent | 16 | 37 | 20 | 10 | 0 | 2 | 0 | 24 / 44 / 17 |
| Regent | 8 | 47 | 14 | 3 | 1 | 1 | 11 | 29 / 38 / 18 |
| Necrobinder | 9 | 50 | 15 | 7 | 2 | 2 | 0 | 32 / 34 / 19 |
| Defect | 15 | 45 | 16 | 6 | 1 | 2 | 0 | 28 / 37 / 20 |
| The Fool (só beta) | 13 | 50 | 15 | 5 | 1 | 2 | 0 | 33 / 34 / 19 |
| Incolores | 20 | 30 | 9 | 6 | 0 | 1 | 0 | 20 / 33 / 13 |

### Palavras-chave mais usadas

Exaurir (131), Injogável (28), Etérea (19), Manter (16), Inata (10), Sagaz (8), Perpétua (7)

## Cartas

### Ironclad (90)

#### Básica (3)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Defesa** (Defend) | 1 | Técnica | Receba 5 (8) de Proteção. |
| **Golpe** (Strike) | 1 | Ataque | Cause 6 (9) de dano. |
| **Esmagar** (Bash) | 2 | Ataque | Cause 8 (10) de dano. Aplique 2 (3) de Vulnerável. |

#### Comum (20)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Ira** (Anger) | 0 | Ataque | Cause 6 (8) de dano. Adicione uma cópia desta carta na sua Pilha de Descarte. |  |
| **Armamentos** (Armaments) | 1 | Técnica | Receba 5 de Proteção. Aprimore uma carta na sua Mão. | melhorada: Receba 5 de Proteção. Aprimore TODAS as cartas na sua Mão. |
| **Avançar** (Breakthrough) | 1 | Ataque | Perca 1 PV. Cause 9 (13) de dano a TODOS os inimigos. |  |
| **Cabeçada** (Headbutt) | 1 | Ataque | Cause 9 (12) de dano. Coloque uma carta da sua Pilha de Descarte no topo da sua Pilha de Compra. |  |
| **Destruição** (Havoc) | 1 (0) | Técnica | Jogue a carta no topo da sua Pilha de Compra e a Exaure. |  |
| **Espada Bumerangue** (Sword Boomerang) | 1 | Ataque | Cause 3 de dano a um inimigo aleatório 3 (4) vezes. |  |
| **Estremecer** (Tremble) | 1 | Técnica | *Exaurir.* Aplique 3 (4) de Vulnerável. |  |
| **Estrondo** (Thunderclap) | 1 | Ataque | Cause 4 (7) de dano e aplique 1 de Vulnerável a TODOS os inimigos. |  |
| **Golpe Duplo** (Twin Strike) | 1 | Ataque | Cause 5 (7) de dano duas vezes. |  |
| **Golpe de Abertura** (Setup Strike) | 1 | Ataque | Cause 7 (9) de dano. Receba 3 (4) de Força neste turno. |  |
| **Golpe de Empunhadura** (Pommel Strike) | 1 | Ataque | Cause 9 de dano. Compre 1 carta. | melhorada: Cause 10 de dano. Compre 2 cartas. |
| **Investida** (Body Slam) | 1 (0) | Ataque | Cause dano equivalente à sua Proteção. |  |
| **Menosprezar** (Shrug It Off) | 1 | Técnica | Receba 8 (11) de Proteção. Compre 1 carta. |  |
| **Obstinação** (True Grit) | 1 | Técnica | Receba 7 de Proteção. Exaure 1 carta aleatória. | melhorada: Receba 9 de Proteção. Exaure 1 carta. |
| **Onda Férrea** (Iron Wave) | 1 | Ataque | Receba 5 (7) de Proteção. Cause 5 (7) de dano. |  |
| **Provocar** (Taunt) | 1 | Técnica | Receba 6 (7) de Proteção. Aplique 1 (2) de Vulnerável. |  |
| **Punho de Magma** (Molten Fist) | 1 | Ataque | *Exaurir.* Cause 10 (14) de dano. Dobre a quantidade de Vulnerável no inimigo. |  |
| **Cinzas** (Cinder) | 2 | Ataque | Cause 18 (24) de dano. Exaure 1 carta aleatória. |  |
| **Golpe Aperfeiçoado** (Perfected Strike) | 2 | Ataque | Cause 6 de dano. Causa 2 (3) de dano adicional por CADA UMA das suas cartas contendo "Golpe". |  |
| **Parede Sanguínea** (Blood Wall) | 2 | Técnica | Perca 2 PV. Receba 16 (20) de Proteção. |  |

#### Incomum (38)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Agredir** (Bully) | 0 | Ataque | Cause 4 de dano. Causa 2 (3) de dano adicional por cada Vulnerável no inimigo. |  |
| **Escudo Demoníaco** (Demonic Shield) · co-op | 0 | Técnica | *Exaurir.* Perca 1 PV. Conceda a outro jogador Proteção equivalente à sua Proteção. | perde Exaurir |
| **Fúria** (Rage) | 0 | Técnica | Sempre que você jogar um Ataque neste turno, receba 3 (5) de Proteção. |  |
| **Rancor** (Spite) | 0 | Ataque | Cause 5 de dano. Se você perdeu PV neste turno, golpeie 2 (3) vezes. |  |
| **Revolta** (Outrage) · co-op | 0 | Ataque | Cause 9 (13) de dano. Adicione uma cópia desta carta em TODAS as Pilhas de Descarte. |  |
| **Sangria** (Bloodletting) | 0 | Técnica | Perca 3 PV. Receba 2 (3)⚡. |  |
| **Êxtase de Batalha** (Battle Trance) | 0 | Técnica | Compre 3 (4) cartas. Você não pode comprar mais cartas neste turno. |  |
| **Armadura Pétrea** (Stone Armor) | 1 | Poder | Receba 4 (6) de Blindagem. |  |
| **Brutalidade** (Vicious) | 1 | Poder | Sempre que você aplicar Vulnerável, compre 1 carta. | melhorada: Sempre que você aplicar Vulnerável, compre 2 cartas. |
| **Colosso** (Colossus) | 1 | Técnica | Receba 4 (7) de Proteção. Você sofre 50% menos dano de inimigos Vulneráveis neste turno. |  |
| **Crueldade** (Cruelty) | 1 | Poder | Inimigos Vulneráveis sofrem 25 (50)% de dano adicional. |  |
| **Desmantelar** (Dismantle) | 1 | Ataque | Cause 8 (10) de dano. Se o inimigo estiver Vulnerável, golpeie duas vezes. |  |
| **Golpe Cinéreo** (Ashen Strike) | 1 | Ataque | Cause 6 de dano. Causa 3 (4) de dano adicional por cada carta na sua pilha de Cartas Exauridas. |  |
| **Hemocinesia** (Hemokinesis) | 1 | Ataque | Perca 2 PV. Cause 15 (20) de dano. |  |
| **Inferno** | 1 | Poder | No início do seu turno, perca 1 PV. Sempre que você perder PV no seu turno, cause 6 (9) de dano a TODOS os inimigos. |  |
| **Inflamar** (Inflame) | 1 | Poder | Receba 2 (3) de Força. |  |
| **Lâmina Infernal** (Infernal Blade) | 1 (0) | Técnica | *Exaurir.* Adicione um Ataque aleatório na sua Mão. Ele não tem custo neste turno. |  |
| **Malabarismo** (Juggling) | 1 | Poder | Adicione uma cópia do terceiro Ataque que você jogar a cada turno na sua Mão. | ganha Inata |
| **Novo Fôlego** (Second Wind) | 1 | Técnica | Exaure todas as cartas que não sejam Ataques da sua Mão. Receba 5 (7) de Proteção por cada carta Exaurida. |  |
| **Olho Maligno** (Evil Eye) | 1 | Técnica | Receba 8 (11) de Proteção. Receba 8 (11) de Proteção adicional se você Exauriu uma carta neste turno. |  |
| **Pacto Ardente** (Burning Pact) | 1 | Técnica | Exaure 1 carta. Compre 2 (3) cartas. |  |
| **Resistir à Dor** (Feel No Pain) | 1 | Poder | Sempre que uma carta for Exaurida, receba 3 (4) de Proteção. |  |
| **Ritual Esquecido** (Forgotten Ritual) | 1 | Técnica | *Exaurir.* Se você Exauriu uma carta neste turno, receba 3 (4)⚡. |  |
| **Ruptura** (Rupture) | 1 | Poder | Sempre que você perder PV no seu turno, receba 1 (2) de Força. |  |
| **Saquear** (Pillage) | 1 | Ataque | Cause 6 (9) de dano. Compre cartas até você comprar uma carta que não seja um Ataque. |  |
| **Tambores de Guerra** (Drum of Battle) | 1 | Técnica | Compre 2 cartas. Quando esta carta for Exaurida, receba 2 (3)⚡. |  |
| **Voracidade** (Rampage) | 1 | Ataque | Cause 10 de dano. Aumenta o dano desta carta em 5 (10) neste combate. |  |
| **Barreira Flamejante** (Flame Barrier) | 2 | Técnica | Receba 12 (16) de Proteção. Sempre que você sofrer um ataque neste turno, cause 4 (6) de dano. |  |
| **Estouro** (Stampede) | 2 (1) | Poder | No final do seu turno, jogue 1 Ataque aleatório na sua Mão contra um inimigo aleatório. |  |
| **Implacável** (Unrelenting) | 2 | Ataque | Cause 14 (20) de dano. O próximo Ataque que você jogar custa 0⚡. |  |
| **Incandescer** (Blaze) · co-op | 2 | Técnica | Conceda a outro jogador 5 (7) de Força. |  |
| **Revide!** (Fight Me!) | 2 | Ataque | Cause 5 (6) de dano duas vezes. Receba 3 (4) de Força. O inimigo recebe 1 de Força. |  |
| **Soco Ascendente** (Uppercut) | 2 | Ataque | Cause 13 de dano. Aplique 1 (2) de Fraqueza. Aplique 1 (2) de Vulnerável. |  |
| **Pancada Massiva** (Bludgeon) | 3 | Ataque | Cause 32 (42) de dano. |  |
| **Pisotear** (Stomp) | 3 | Ataque | Cause 12 (15) de dano a TODOS os inimigos. Custa 1⚡ a menos por cada Ataque jogado neste turno. |  |
| **Prever uma Luta** (Expect a Fight) | 3 | Técnica | Receba 15 (20) de Proteção. Ataques na sua Mão custam 1⚡ a menos até serem jogados. |  |
| **Uivo do Além** (Howl from Beyond) | 3 | Ataque | Cause 18 (24) de dano a TODOS os inimigos. No final do seu turno, esta carta é jogada se estiver na sua pilha de Cartas Exauridas. |  |
| **Redemoinho** (Whirlwind) | X | Ataque | Cause 5 (8) de dano a TODOS os inimigos X vezes. |  |

#### Rara (27)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Força Primitiva** (Primal Force) | 0 | Técnica | Transforme todos os Ataques na sua Mão em Rocha Gigante. | melhorada: Transforme todos os Ataques na sua Mão em Rocha Gigante+. |
| **Marcar** (Brand) | 0 | Técnica | Perca 1 PV. Exaure 1 carta. Receba 1 (2) de Força. |  |
| **Oferenda** (Offering) | 0 | Técnica | *Exaurir.* Perca 6 de PV. Receba 2⚡. Compre 3 (5) cartas. |  |
| **Pacto Encerrado** (Pact's End) | 0 | Ataque | Se você possuir 3 ou mais cartas na sua pilha de Cartas Exauridas, cause 18 (24) de dano a TODOS os inimigos. |  |
| **Agressividade** (Aggression) | 1 | Poder | No início do seu turno, coloque um Ataque aleatório da sua Pilha de Descarte na sua Mão e o Aprimore. | ganha Inata |
| **Avivar** (Stoke) | 1 | Técnica | Exaure a sua Mão. Adicione 1 carta aleatória na sua Mão para cada carta Exaurida. | melhorada: Exaure a sua Mão. Adicione 1 carta aleatória Aprimorada na sua Mão para cada carta Exaurida. |
| **Conflagração** (Conflagration) | 1 | Ataque | Cause 2 de dano a TODOS os inimigos 4 (5) vezes. |  |
| **Consumir** (Feed) | 1 | Ataque | *Exaurir.* Cause 10 (12) de dano. Se for Letal, aumente seus PV Máximos em 3 (4). |  |
| **Dominar** (Dominate) | 1 | Técnica | *Exaurir.* Aplique 1 (2) de Vulnerável. Receba 1 de Força por cada Vulnerável no inimigo. |  |
| **Espancar** (Thrash) | 1 | Ataque | Cause 4 (6) de dano duas vezes. Exaure um Ataque aleatório da sua Mão e adicione o dano dele nesta carta. |  |
| **Manto Carmesim** (Crimson Mantle) | 1 | Poder | No início do seu turno, perca 1 PV e receba 7 (10) de Proteção. |  |
| **Soco Duplo** (One-Two Punch) | 1 | Técnica | Neste turno, seu próximo Ataque é jogado uma vez adicional. | melhorada: Neste turno, seus próximos 2 Ataques são jogados uma vez adicional. |
| **Tanque** (Tank) · co-op | 1 (0) | Poder | Sofra 50% mais dano de inimigos. Aliados sofrem 50% menos dano de inimigos. |  |
| **Abraço Sombrio** (Dark Embrace) | 2 (1) | Poder | Sempre que uma carta for Exaurida, compre 1 carta. |  |
| **Ainda Não** (Not Yet) | 2 | Técnica | *Exaurir.* Cure 10 (13) PV. |  |
| **Despedaçar** (Tear Asunder) | 2 | Ataque | Cause 5 (7) de dano. Golpeie uma vez adicional por cada vez que você perdeu PV neste combate. |  |
| **Fogo Demoníaco** (Fiend Fire) | 2 | Ataque | *Exaurir.* Exaure a sua Mão. Cause 7 (10) de dano por cada carta Exaurida. |  |
| **Impenetrável** (Impervious) | 2 | Técnica | *Exaurir.* Receba 30 (40) de Proteção. |  |
| **Inabalável** (Unmovable) | 2 (1) | Poder | Na primeira vez que você receber Proteção de uma carta a cada turno, dobre a quantidade recebida. |  |
| **Instigador Infernal** (Hellraiser) | 2 (1) | Poder | Sempre que você comprar uma carta contendo "Golpe", ela é jogada contra um inimigo aleatório. |  |
| **Pira** (Pyre) | 2 | Poder | Receba 1 (2)⚡ no início de cada turno. |  |
| **Titã Couraçado** (Juggernaut) | 2 | Poder | Sempre que você receber Proteção, cause 6 (8) de dano a um inimigo aleatório. |  |
| **Barricada** (Barricade) | 3 (2) | Poder | Proteção não é removida no início do seu turno. |  |
| **Desmembrar** (Mangle) | 3 | Ataque | Cause 20 (26) de dano. O inimigo perde 10 (15) de Força neste turno. |  |
| **Forma Demoníaca** (Demon Form) | 3 | Poder | No início do seu turno, receba 3 (4) de Força. |  |
| **Meia-noite** (Midnight) · co-op | 12 | Ataque | Cause 60 (72) de dano. Custa 1⚡ a menos por cada carta Exaurida neste combate por QUALQUER jogador. |  |
| **Cascata** (Cascade) | X | Técnica | Jogue as X cartas do topo da sua Pilha de Compra. | melhorada: Jogue as X+1 cartas do topo da sua Pilha de Compra. |

#### Ancestral (2)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Quebrar** (Break) | 1 | Ataque | Cause 20 (30) de dano. Aplique 5 (7) de Vulnerável. |
| **Corrupção** (Corruption) | 3 (2) | Poder | Técnicas custam 0⚡. Sempre que você jogar uma Técnica, a Exaure. |

### Silent (91)

#### Básica (4)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Neutralizar** (Neutralize) | 0 | Ataque | Cause 3 (4) de dano. Aplique 1 (2) de Fraqueza. |
| **Defesa** (Defend) | 1 | Técnica | Receba 5 (8) de Proteção. |
| **Golpe** (Strike) | 1 | Ataque | Cause 6 (9) de dano. |
| **Sobrevivente** (Survivor) | 1 | Técnica | Receba 8 (11) de Proteção. Descarte 1 carta. |

#### Comum (20)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Antecipar** (Anticipate) | 0 | Técnica | Receba 2 (4) de Destreza neste turno. |  |
| **Defletir** (Deflect) | 0 | Técnica | Receba 4 (7) de Proteção. |  |
| **Fatiar** (Slice) | 0 | Ataque | Cause 6 (9) de dano. |  |
| **Preparação** (Prepared) | 0 | Técnica | Compre 1 carta. Descarte 1 carta. | melhorada: Compre 2 cartas. Descarte 2 cartas. |
| **Arremesso de Adaga** (Dagger Throw) | 1 | Ataque | Cause 9 (12) de dano. Compre 1 carta. Descarte 1 carta. |  |
| **Dança das Lâminas** (Blade Dance) | 1 | Técnica | *Exaurir.* Adicione 3 (4) Lâminas na sua Mão. |  |
| **Esquivar e Rolar** (Dodge and Roll) | 1 | Técnica | Receba 4 (6) de Proteção. No próximo turno, receba 4 (6) de Proteção. |  |
| **Estocada Venenosa** (Poisoned Stab) | 1 | Ataque | Cause 6 (8) de dano. Aplique 3 (4) de Veneno. |  |
| **Golpe Inicial** (Leading Strike) | 1 | Ataque | Cause 3 (6) de dano. Adicione 2 Lâminas na sua Mão. |  |
| **Lamento Penetrante** (Piercing Wail) | 1 | Técnica | *Exaurir.* TODOS os inimigos perdem 6 (8) de Força neste turno. |  |
| **Manto e Adaga** (Cloak and Dagger) | 1 | Técnica | Receba 6 de Proteção. Adicione 1 Lâmina na sua Mão. | melhorada: Receba 6 de Proteção. Adicione 2 Lâminas na sua Mão. |
| **Rajada de Adagas** (Dagger Spray) | 1 | Ataque | Cause 4 (6) de dano a TODOS os inimigos duas vezes. |  |
| **Salto Evasivo** (Backflip) | 1 | Técnica | Receba 5 (8) de Proteção. Compre 2 cartas. |  |
| **Salto Mortal** (Flick-Flack) | 1 | Ataque | *Sagaz.* Cause 7 (9) de dano a TODOS os inimigos. |  |
| **Soco Oportunista** (Sucker Punch) | 1 | Ataque | Cause 8 (10) de dano. Aplique 1 (2) de Fraqueza. |  |
| **Veneno Mortal** (Deadly Poison) | 1 | Técnica | Aplique 5 (7) de Veneno. |  |
| **Intocável** (Untouchable) | 2 | Técnica | *Sagaz.* Receba 6 (9) de Proteção. |  |
| **Mordida de Serpente** (Snakebite) | 2 | Técnica | *Manter.* Aplique 7 (10) de Veneno. |  |
| **Predadora** (Predator) | 2 | Ataque | Cause 15 (20) de dano. No próximo turno, compre 2 cartas. |  |
| **Ricochete** (Ricochet) | 2 | Ataque | *Sagaz.* Cause 3 de dano a um inimigo aleatório 4 (5) vezes. |  |

#### Incomum (38)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Adagas Ocultas** (Hidden Daggers) | 0 | Técnica | Descarte 2 cartas. Adicione 2 Lâminas na sua Mão. | melhorada: Descarte 2 cartas. Adicione 2 Lâminas+ na sua Mão. |
| **Aposta Calculada** (Calculated Gamble) | 0 | Técnica | *Exaurir.* Descarte a sua Mão, então compre a mesma quantidade de cartas. | ganha Manter |
| **Concocção** (Concoct) · co-op | 0 | Técnica | Escolha outro jogador. Sempre que os Ataques do jogador escolhido causarem dano não bloqueado neste turno, eles aplicam 3 (4) de Veneno. |  |
| **Corte Preciso** (Precise Cut) | 0 | Ataque | Cause 13 de dano. Causa 2 a menos de dano por cada outra carta na sua Mão. |  |
| **Desvanecer** (Fade) · co-op | 0 | Técnica | *Manter.* Outro jogador recebe 6 (9) de Destreza neste turno. |  |
| **Esquivar** (Sidestep) | 0 | Técnica | No próximo turno, receba 1 (2)⚡. |  |
| **Expor** (Expose) | 0 | Técnica | *Exaurir.* Remova qualquer Artefato e Proteção do inimigo. Aplique 2 (3) de Vulnerável. |  |
| **Plano de Fuga** (Escape Plan) | 0 | Técnica | Compre 1 carta. Se você comprar uma Técnica, receba 3 (5) de Proteção. |  |
| **Punhalada Traiçoeira** (Backstab) | 0 | Ataque | *Exaurir, Inata.* Cause 11 (15) de dano. |  |
| **Acelerante** (Accelerant) | 1 | Poder | Veneno é ativado 1 vez adicional. | melhorada: Veneno é ativado 2 vezes adicionais. |
| **Acrobacias** (Acrobatics) | 1 | Técnica | Compre 3 (4) cartas. Descarte 1 carta. |  |
| **Borbulha Venenosa** (Bubble Bubble) | 1 | Técnica | Se o inimigo estiver Envenenado, aplique 9 (12) de Veneno. |  |
| **Corte Ecoante** (Echoing Slash) | 1 | Ataque | Causa 10 (13) de dano a TODOS os inimigos. Repete este efeito para cada inimigo derrotado. |  |
| **Dardos** (Flechettes) | 1 | Ataque | Cause 5 (7) de dano por cada Técnica na sua Mão. |  |
| **Desfecho** (Finisher) | 1 | Ataque | Cause 6 (8) de dano por cada Ataque jogado neste turno. |  |
| **Desfocar** (Blur) | 1 | Técnica | Receba 5 (8) de Proteção. Proteção não será removida no início do seu próximo turno. |  |
| **Estrangular** (Strangle) | 1 | Ataque | Cause 8 (10) de dano. Sempre que você jogar uma carta neste turno, o inimigo perde 2 (3) PV. |  |
| **Gases Tóxicos** (Noxious Fumes) | 1 | Poder | No início do seu turno, aplique 2 (3) de Veneno a TODOS os inimigos. |  |
| **Lâminas Espectrais** (Phantom Blades) | 1 | Poder | Lâminas recebem Manter. A primeira Lâmina que você jogar a cada turno causa 8 (11) de dano adicional. |  |
| **Lâminas Infinitas** (Infinite Blades) | 1 | Poder | No início do seu turno, adicione 1 Lâmina na sua Mão. | ganha Inata |
| **Miragem** (Mirage) | 1 | Técnica | *Exaurir.* Receba Proteção equivalente à quantidade de Veneno em TODOS os inimigos. | perde Exaurir |
| **Perícia** (Expertise) | 1 | Técnica | Compre 2 (3) cartas. Mantenha a sua Mão neste turno. |  |
| **Pontaria** (Accuracy) | 1 | Poder | Lâminas causam 4 (6) de dano adicional. |  |
| **Postura Ágil** (Footwork) | 1 | Poder | Receba 2 (3) de Destreza. |  |
| **Truque na Manga** (Hand Trick) | 1 | Técnica | Receba 7 (10) de Proteção. Adicione Sagaz a uma Técnica na sua Mão neste turno. |  |
| **Bruma** (Haze) | 2 | Técnica | Aplique 4 (6) de Veneno e 1 (2) de Fraqueza a TODOS os inimigos. |  |
| **Disparada** (Dash) | 2 | Ataque | Receba 10 (13) de Proteção. Cause 10 (13) de dano. |  |
| **Frasco Saltitante** (Bouncing Flask) | 2 | Técnica | Aplique 3 de Veneno a um inimigo aleatório 3 (4) vezes. |  |
| **Rasteira** (Leg Sweep) | 2 | Técnica | Aplique 2 (3) de Fraqueza. Receba 11 (14) de Proteção. |  |
| **Salto Predador** (Pounce) | 2 | Ataque | Cause 14 (20) de dano. A próxima Técnica que você jogar custa 0⚡. |  |
| **Sinfonia Afiada** (Blade Symphony) · co-op | 2 (1) | Técnica | Adicione 2 Lâminas na Mão de TODOS os jogadores. |  |
| **Truque na Manga** (Up My Sleeve) | 2 | Técnica | Adicione 3 (4) Lâminas na sua Mão. Reduza o custo desta carta em 1. |  |
| **Velocista** (Speedster) | 2 | Poder | Sempre que você comprar uma carta durante o seu turno, cause 3 de dano a TODOS os inimigos. | ganha Inata |
| **Cravar Projétil** (Pinpoint) | 3 | Ataque | Cause 15 (19) de dano. Custa 1⚡ a menos por cada Técnica jogada neste turno. |  |
| **Estrategista** (Tactician) | 3 | Técnica | *Sagaz.* Receba 1 (2)⚡. |  |
| **Memento Mori** | 3 | Ataque | *Sagaz.* Cause 19 (23) de dano ao inimigo com menos PV. |  |
| **Reflexo** (Reflex) | 3 | Técnica | *Sagaz.* Compre 2 (3) cartas. |  |
| **Espetar** (Skewer) | X | Ataque | Cause 8 (11) de dano X vezes. |  |

#### Rara (27)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Adrenalina** (Adrenaline) | 0 | Técnica | *Exaurir.* Receba 1 (2)⚡. Compre 2 cartas. |  |
| **Assassinar** (Assassinate) | 0 | Ataque | *Exaurir, Inata.* Cause 10 (13) de dano. Aplique 1 (2) de Vulnerável. |  |
| **Grande Desfecho** (Grand Finale) | 0 | Ataque | Somente pode ser jogada se não houver cartas na sua Pilha de Compra. Cause 60 (75) de dano a TODOS os inimigos. |  |
| **A Caçada** (The Hunt) | 1 | Ataque | *Exaurir.* Cause 10 (15) de dano. Se for Letal, receba uma recompensa de carta adicional. |  |
| **Ferramentas do Ofício** (Tools of the Trade) | 1 (0) | Poder | No início do seu turno, compre 1 carta e descarte 1 carta. |  |
| **Imagem Residual** (Afterimage) | 1 | Poder | Sempre que você jogar uma carta, receba 1 de Proteção. | ganha Inata |
| **Lâmina Nanquim** (Blade of Ink) | 1 | Técnica | Adicione 2 (3) Lâminas com Nanquim na sua Mão. |  |
| **Mesclar às Sombras** (Shadowmeld) | 1 (0) | Técnica | Dobre a quantidade de Proteção recebida neste turno. |  |
| **Onda Corrosiva** (Corrosive Wave) | 1 | Técnica | Sempre que você comprar uma carta neste turno, aplique 2 (3) de Veneno a TODOS os inimigos. |  |
| **Passo Sombrio** (Shadow Step) | 1 (0) | Técnica | Descarte a sua Mão. No próximo turno, Ataques causam o dobro de dano. |  |
| **Surto** (Burst) | 1 | Técnica | Neste turno, sua próxima Técnica é jogada uma vez adicional. | melhorada: Neste turno, suas próximas 2 Técnicas são jogadas uma vez adicional. |
| **Tempestade de Aço** (Storm of Steel) | 1 | Técnica | Descarte a sua Mão. Adicione 1 Lâmina na sua Mão por cada carta descartada. | melhorada: Descarte a sua Mão. Adicione 1 Lâmina+ na sua Mão por cada carta descartada. |
| **Armadilha Afiada** (Knife Trap) | 2 | Técnica | Jogue cada Lâmina na sua pilha de Cartas Exauridas contra o inimigo. | melhorada: Aprimore e jogue cada Lâmina na sua pilha de Cartas Exauridas contra o inimigo. |
| **Envenenar** (Envenom) | 2 | Poder | Sempre que um Ataque causar dano não bloqueado, aplique 1 (2) de Veneno. |  |
| **Flanquear** (Flanking) · co-op | 2 (1) | Técnica | O inimigo sofre o dobro de dano dos ataques de outros jogadores neste turno. |  |
| **Furtividade** (Sneaky) · co-op | 2 | Poder | *Sagaz.* Sempre que outro jogador atacar um inimigo, receba 1 (2) de Proteção. |  |
| **Leque de Facas** (Fan of Knives) | 2 | Poder | Lâminas agora golpeiam TODOS os inimigos. Adicione 4 (5) Lâminas na sua Mão. |  |
| **Planejamento de Mestre** (Master Planner) | 2 (1) | Poder | Sempre que você jogar uma carta de Técnica, ela recebe Sagaz. |  |
| **Planos Bem Feitos** (Well-Laid Plans) | 2 (1) | Poder | No final do seu turno, você não descarta a sua Mão. |  |
| **Rastrear** (Tracking) | 2 (1) | Poder | Inimigos com Fraqueza sofrem 50% mais dano dos seus Ataques. |  |
| **Abrasivo** (Abrasive) | 3 | Poder | *Sagaz.* Receba 1 de Destreza. Receba 4 (6) de Espinhos. |  |
| **Epidemia** (Outbreak) | 3 | Técnica | Aplique 9 (12) de Veneno a TODOS os inimigos. Veneno é ativado imediatamente. |  |
| **Forma Ofídica** (Serpent Form) | 3 | Poder | Sempre que você jogar uma carta, cause 4 (6) de dano a um inimigo aleatório. |  |
| **Homicídio** (Murder) | 3 (2) | Ataque | Cause 1 de dano. Causa 1 de dano adicional por cada carta comprada neste combate. |  |
| **Pesadelo** (Nightmare) | 3 (2) | Técnica | *Exaurir.* Escolha uma carta. No próximo turno, adicione 3 cópias da carta escolhida na sua Mão. |  |
| **Tempo Dilatado** (Bullet Time) | 3 (2) | Técnica | Você não pode comprar cartas adicionais neste turno. TODAS as cartas na sua Mão não possuem custo neste turno. |  |
| **Indisposição** (Malaise) | X | Técnica | *Exaurir.* O inimigo perde X de Força. Aplique X de Fraqueza. | melhorada: O inimigo perde X+1 de Força. Aplique X+1 de Fraqueza. |

#### Ancestral (2)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Suprimir** (Suppress) | 0 | Ataque | *Inata.* Cause 11 (17) de dano. Aplique 3 (5) de Fraqueza. |
| **Forma Espectral** (Wraith Form) | 3 | Poder | Receba 2 (3) de Intangível. No início do seu turno, perca 1 de Destreza. |

### Regent (91)

#### Básica (4)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Estrela Cadente** (Falling Star) | 0 + 2★ | Ataque | Cause 8 (12) de dano. Aplique 1 de Fraqueza. Aplique 1 de Vulnerável. |
| **Defesa** (Defend) | 1 | Técnica | Receba 5 (8) de Proteção. |
| **Golpe** (Strike) | 1 | Ataque | Cause 6 (9) de dano. |
| **Venerar** (Venerate) | 1 | Técnica | Receba 2 (3)★. |

#### Comum (20)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Manto Estelar** (Cloak of Stars) | 0 + 1★ | Técnica | Receba 7 (10) de Proteção. |  |
| **Pulso Astral** (Astral Pulse) | 0 + 3★ | Ataque | Cause 6 (8) de dano a TODOS os inimigos duas vezes. |  |
| **Rota de Colisão** (Collision Course) | 0 | Ataque | Cause 10 (14) de dano. Adicione um Escombros na sua Mão. |  |
| **Saiba o Seu Lugar** (Know Thy Place) | 0 | Técnica | *Exaurir.* Aplique 1 de Fraqueza. Aplique 1 de Vulnerável. | perde Exaurir |
| **Acumular Luz** (Gather Light) | 1 | Técnica | Receba 8 (11) de Proteção. Receba 1★. |  |
| **Brilho** (Glow) | 1 | Técnica | Receba 1 (2)★. Compre 1 carta. No próximo turno, compre 1 carta. |  |
| **Corte de Fótons** (Photon Cut) | 1 | Ataque | Cause 10 de dano. Compre 1 carta. Coloque 1 carta da sua Mão no topo da sua Pilha de Compra. | melhorada: Cause 13 de dano. Compre 2 cartas. Coloque 1 carta da sua Mão no topo da sua Pilha de Compra. |
| **Espólios de Guerra** (Spoils of Battle) | 1 | Técnica | Forje 6 (9). Compre 2 cartas. |  |
| **Estrela Guia** (Guiding Star) | 1 + 1★ | Ataque | Cause 12 (13) de dano. No próximo turno, compre 2 (3) cartas. |  |
| **Forjado na Guerra** (Wrought in War) | 1 | Ataque | Cause 7 (9) de dano. Forje 7 (9). |  |
| **Golpe Solar** (Solar Strike) | 1 | Ataque | Cause 9 (10) de dano. Receba 1 (2)★. |  |
| **Indiferença Cósmica** (Cosmic Indifference) | 1 | Técnica | Receba 6 (9) de Proteção. Coloque uma carta da sua Pilha de Descarte no topo da sua Pilha de Compra. |  |
| **Lança Crescente** (Crescent Spear) | 1 + 1★ | Ataque | Cause 8 de dano. Causa 2 (3) de dano adicional por TODAS as suas cartas que possuam um custo de 1★. |  |
| **RETIRE-SE!** (BEGONE!) | 1 | Técnica | Escolha uma carta na sua Mão para Transformá-la em Golpe de Lacaio. | melhorada: Escolha uma carta na sua Mão para Transformá-la em Golpe de Lacaio+. |
| **Refinar Lâmina** (Refine Blade) | 1 | Técnica | Forje 8 (12). No próximo turno, receba 1⚡. |  |
| **Ruído Distrator** (Patter) | 1 | Técnica | Receba 8 (10) de Proteção. Receba 2 (3) de Vigor. |  |
| **Subjugar** (Crush Under) | 1 | Ataque | Cause 8 (9) de dano a TODOS os inimigos. Todos os inimigos perdem 1 (2) de Força neste turno. |  |
| **Tesouro Oculto** (Hidden Cache) | 1 | Técnica | Receba 1★. No próximo turno, receba 3 (4)★. |  |
| **Fluxo Reluzente** (Glitterstream) | 2 | Técnica | Receba 11 (13) de Proteção. No próximo turno, receba 5 (7) de Proteção. |  |
| **Grandeza Celestial** (Celestial Might) | 2 | Ataque | Cause 6 de dano 3 (4) vezes. |  |

#### Incomum (38)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Alinhamento** (Alignment) | 0 + 2★ | Técnica | Receba 2 (3)⚡. |  |
| **Aposta Real** (Royal Gamble) | 0 + 5★ | Técnica | *Exaurir.* Receba 9★. | ganha Manter |
| **Constelação** (Constellation) · co-op | 0 + 2★ | Técnica | Outro jogador compra 1 carta, recebe 1⚡ e 9 (12) de Proteção. |  |
| **Disparo Gama** (Gamma Blast) | 0 + 3★ | Ataque | Cause 13 (18) de dano. Aplique 2 de Fraqueza. Aplique 2 de Vulnerável. |  |
| **Disparo Lunar** (Lunar Blast) | 0 | Ataque | Cause 4 (5) de dano por cada Técnica jogada neste turno. |  |
| **Generosidade** (Largesse) · co-op | 0 | Técnica | Outro jogador adiciona 1 carta Incolor aleatória na própria Mão. | melhorada: Outro jogador adiciona 1 carta Incolor aleatória Aprimorada na própria Mão. |
| **Irradiar** (Radiate) | 0 | Ataque | Cause 3 (4) de dano a TODOS os inimigos por cada 1★ recebida neste turno. |  |
| **Monólogo** (Monologue) | 0 | Técnica | Sempre que você jogar uma carta neste turno, receba 1 de Força neste turno. | ganha Manter |
| **Muro de Partículas** (Particle Wall) | 0 + 2★ | Técnica | Receba 9 (12) de Proteção. Retorne esta carta para a sua Mão. |  |
| **Poeira Estelar** (Stardust) | 0 + X★ | Ataque | Cause 5 (7) de dano a um inimigo aleatório X vezes. |  |
| **Quasar** | 0 + 2★ | Técnica | Escolha 1 entre 3 cartas Incolores para adicionar na sua Mão. | melhorada: Escolha 1 entre 3 cartas Incolores Aprimoradas para adicionar na sua Mão. |
| **AVANTE!!** (CHARGE!!) | 1 | Técnica | Escolha 2 cartas na sua Pilha de Compra para Transformar em Bombardeios de Lacaio. | melhorada: Escolha 2 cartas na sua Pilha de Compra para Transformar em Bombardeios de Lacaio+. |
| **Aparar** (Parry) | 1 | Poder | Espada Soberana agora concede 10 (14) de Proteção. |  |
| **Buraco Negro** (Black Hole) | 1 | Poder | Sempre que você gastar ou receber 1★, cause 3 (4) de dano a TODOS os inimigos. |  |
| **Cintilar** (Glimmer) | 1 | Técnica | Compre 3 (4) cartas. Coloque 1 carta da sua Mão no topo da sua Pilha de Compra. |  |
| **Conquistador** (Conqueror) | 1 | Técnica | Forje 3 (5). Espada Soberana causa o dobro de dano ao inimigo neste turno. |  |
| **Convergência** (Convergence) | 1 | Técnica | No próximo turno, receba 1⚡ e 1 (2)★. Mantenha a sua Mão neste turno. |  |
| **Convocar à Frente** (Summon Forth) | 1 | Técnica | Coloque Espada Soberana na sua Mão. Forje 8 (11). |  |
| **Devastar** (Devastate) | 1 + 4★ | Ataque | Cause 35 (45) de dano. |  |
| **Filho das Estrelas** (Child of the Stars) | 1 | Poder | Sempre que você gastar 1★, receba 2 (3) de Proteção por cada 1★ gasta. |  |
| **Fornalha** (Furnace) | 1 | Poder | No início do seu turno, Forje 5 (7). |  |
| **Golpe Cintilante** (Shining Strike) | 1 | Ataque | Cause 8 (11) de dano. Receba 2★. Coloque esta carta no topo da sua Pilha de Compra. |  |
| **Manifestar Autoridade** (Manifest Authority) | 1 | Técnica | Receba 7 de Proteção. Adicione 1 carta Incolor aleatória na sua Mão. | melhorada: Receba 8 de Proteção. Adicione 1 carta Incolor Aprimorada aleatória na sua Mão. |
| **Pilar da Criação** (Pillar of Creation) | 1 | Poder | Sempre que você criar uma carta, receba 2 (3) de Proteção. |  |
| **Pálido Ponto Azul** (Pale Blue Dot) | 1 | Poder | Se você jogar 5 ou mais cartas em um turno, compre 1 carta no início do seu próximo turno. | melhorada: Se você jogar 5 ou mais cartas em um turno, compre 2 cartas no início do seu próximo turno. |
| **Refletir** (Reflect) | 1 + 3★ | Técnica | Receba 15 (20) de Proteção. O dano bloqueado de ataques é refletido ao seu atacante neste turno. |  |
| **Ressonância** (Resonance) | 1 + 2★ | Técnica | Receba 1 (2) de Força. TODOS os inimigos perdem 1 de Força. |  |
| **Soco Régio** (Kingly Punch) | 1 | Ataque | Cause 8 (10) de dano. Sempre que você comprar estar carta, aumente seu dano em 4 (6) neste combate. |  |
| **Supermassivo** (Supermassive) | 1 | Ataque | Cause 5 de dano. Causa 3 (4) de dano adicional por cada carta que você criou neste combate. |  |
| **Terraformação** (Terraforming) | 1 | Técnica | Receba 7 (10) de Vigor. |  |
| **Tramar** (Plot) · co-op | 1 | Técnica | No próximo turno, TODOS os jogadores compram 2 (3) cartas. |  |
| **Baluarte** (Bulwark) | 2 | Técnica | Receba 12 (15) de Proteção. Forje 10 (13). |  |
| **Desvio de Espectro** (Spectrum Shift) | 2 (1) | Poder | No início do seu turno, adicione 1 carta Incolor aleatória na sua Mão. |  |
| **Hegemonia** (Hegemony) | 2 | Ataque | Cause 15 (18) de dano. No próximo turno, receba 2 (3)⚡. |  |
| **Profetizar** (Prophesize) | 2 | Técnica | Compre 6 (9) cartas. |  |
| **Órbita** (Orbit) | 2 (1) | Poder | A cada 4⚡ que você gastar, receba 1⚡. |  |
| **Nocaute** (Knockout Blow) | 3 | Ataque | Cause 30 (38) de dano. Se esta carta derrotar um inimigo, receba 5★. |  |
| **Chute Régio** (Kingly Kick) | 4 | Ataque | Cause 27 (35) de dano. Sempre que você comprar esta carta, reduza seu custo em 1. |  |

#### Rara (27)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Big Bang** | 0 | Técnica | *Exaurir.* Compre 1 carta. Receba 1⚡. Receba 1★. Forje 5. | ganha Inata |
| **Cometa** (Comet) | 0 + 5★ | Ataque | Cause 33 (44) de dano. Aplique 3 de Fraqueza. Aplique 3 de Vulnerável. |  |
| **Decisões, Decisões** (Decisions, Decisions) | 0 + 6★ | Técnica | *Exaurir.* Compre 3 (5) cartas. Escolha uma Técnica na sua Mão e a jogue 3 vezes. |  |
| **Que Assim Seja** (Make It So) | 0 | Ataque | Cause 6 (9) de dano. A cada 3 Técnicas que você jogar em um turno, coloque esta carta na sua Mão. |  |
| **Arsenal** | 1 | Poder | Sempre que você criar um carta, receba 1 de Força. | ganha Inata |
| **Conclusão Inevitável** (Foregone Conclusion) | 1 | Técnica | No próximo turno, coloque 2 (3) cartas da sua Pilha de Compra na sua Mão. |  |
| **Estrela em Colapso** (Dying Star) | 1 + 3★ | Ataque | *Etérea.* Cause 9 (11) de dano a TODOS os inimigos. TODOS os inimigos perdem 9 (11) de Força neste turno. |  |
| **Impostos** (Royalties) | 1 | Poder | No final do combate, receba 30 (40) de Ouro. |  |
| **Lâmina Perseguidora** (Seeking Edge) | 1 | Poder | Forje 7 (11). Espada Soberana agora causa dano a TODOS os inimigos. |  |
| **Moldar** (Beat into Shape) | 1 | Ataque | Cause 5 (7) de dano. Forje 5 (7). Forje mais 5 (7) por cada outra vez que você golpeou o inimigo neste turno. |  |
| **O Ferreiro** (The Smith) | 1 + 4★ | Técnica | Forje 30 (40). |  |
| **Pequeno Milagre** (Bundle of Joy) | 1 | Técnica | *Exaurir.* Adicione 3 (4) cartas Incolores aleatórias na sua Mão. |  |
| **Pouso Forçado** (Crash Landing) | 1 | Ataque | Cause 21 (26) de dano a TODOS os inimigos. Preencha sua Mão com Escombros. |  |
| **Sou Invencível** (I Am Invincible) | 1 | Técnica | Receba 10 (13) de Proteção. No final do seu turno, se esta carta estiver no topo da sua Pilha de Compra, jogue-a. |  |
| **Tirania** (Tyranny) | 1 | Poder | *Exaurir.* No início do seu turno, compre 1 carta e Exaure 1 carta da sua Mão. | ganha Inata |
| **Tutor** · co-op | 1 (0) | Técnica | Outro jogador escolha uma carta na própria Pilha de Compra para adicionar na própria Mão. |  |
| **Égide de Nêutrons** (Neutron Aegis) | 1 + 5★ | Poder | Receba 8 (11) de Blindagem. |  |
| **GUARDAS!!!** (GUARDS!!!) | 2 | Técnica | *Exaurir.* Transforme qualquer quantidade de cartas na sua Mão em Sacrifício de Lacaio. | melhorada: Transforme qualquer quantidade de cartas na sua Mão em Sacrifício de Lacaio+. |
| **Gênesis** (Genesis) | 2 | Poder | No início do seu turno, receba 2 (3)★. |  |
| **Martelo Herdado** (Heirloom Hammer) | 2 | Ataque | Cause 20 (25) de dano. Escolha uma carta Incolor na sua Mão. Adicione uma cópia desta carta na sua Mão. |  |
| **Mestre Espadachim** (Sword Sage) | 2 (1) | Poder | Espada Soberana recebe Repetir 1. |  |
| **Mãos à Obra** (Hammer Time) · co-op | 2 (1) | Poder | Sempre que você Forjar, todos os aliados também Forjam. |  |
| **Olhar do Monarca** (Monarch's Gaze) | 2 (1) | Poder | Sempre que você atacar um inimigo, ele perde 1 de Força neste turno. |  |
| **Sete Estrelas** (Seven Stars) | 2 (1) + 7★ | Ataque | Cause 7 de dano a TODOS os inimigos 7 vezes. |  |
| **Bombardeio** (Bombardment) | 3 | Ataque | *Exaurir.* Cause 18 (24) de dano. No início do seu turno, esta carta é jogada se estiver na sua pilha de Cartas Exauridas. |  |
| **Forma do Vazio** (Void Form) | 3 | Poder | *Etérea.* Encerre o seu turno. As primeiras 2 cartas que você jogar a cada turno não possuem custo. | perde Etérea |
| **Perfuração Celestial** (Heavenly Drill) | X | Ataque | Cause 8 (10) de dano X vezes. Se X for 4 ou mais, dobre X. |  |

#### Ancestral (2)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Chuva de Meteoros** (Meteor Shower) | 0 + 2★ | Ataque | Cause 14 (21) de dano a TODOS os inimigos. Aplique 2 de Fraqueza e Vulnerável a TODOS os inimigos. |
| **O Trono Selado** (The Sealed Throne) | 1 (0) + 3★ | Poder | Sempre que você jogar uma carta, receba 1★. |

### Necrobinder (91)

#### Básica (4)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Defesa** (Defend) | 1 | Técnica | Receba 5 (8) de Proteção. |
| **Golpe** (Strike) | 1 | Ataque | Cause 6 (9) de dano. |
| **Guarda-costas** (Bodyguard) | 1 | Técnica | Vincule 5 (7). |
| **Irromper** (Unleash) | 1 | Ataque | Ostheo causa 6 de dano. Causa dano adicional equivalente aos PV atuais de Ostheo. |

#### Comum (20)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Cutucar** (Poke) | 0 | Ataque | Ostheo causa 6 (9) de dano. |  |
| **Fogo-fátuo** (Wisp) | 0 | Técnica | *Exaurir.* Receba 1⚡. | ganha Manter |
| **Desafiar** (Defy) | 1 | Técnica | *Etérea.* Receba 6 (9) de Proteção. Aplique 1 de Fraqueza. |  |
| **Disparo Sepulcral** (Graveblast) | 1 | Ataque | *Exaurir.* Cause 4 (6) de dano. Coloque uma carta da sua Pilha de Descarte na sua Mão. | perde Exaurir |
| **Drenar Vitalidade** (Drain Power) | 1 | Ataque | Cause 10 (12) de dano. Aprimore 2 (3) cartas aleatórias na sua Pilha de Descarte. |  |
| **Estalo** (Snap) | 1 | Ataque | Ostheo causa 7 (10) de dano. Adicione Manter a uma carta na sua Mão. |  |
| **Flagelo** (Scourge) | 1 | Técnica | Aplique 13 de Ruína. Compre 1 carta. | melhorada: Aplique 16 de Ruína. Compre 2 cartas. |
| **Golpe Assolador** (Blight Strike) | 1 | Ataque | Cause 8 (10) de dano. Aplique Ruína equivalente ao dano causado. |  |
| **Golpe Escultor** (Sculpting Strike) | 1 | Ataque | Cause 9 (12) de dano. Adicione Etérea a uma carta na sua Mão. |  |
| **Guardiã de Túmulos** (Grave Warden) | 1 | Técnica | Receba 8 (11) de Proteção. Adicione uma Alma na sua Pilha de Compra. |  |
| **Invocação** (Invoke) | 1 | Técnica | No próximo turno, Vincule 2 (3) e receba 2 (3)⚡. |  |
| **Profanar** (Defile) | 1 | Ataque | *Etérea.* Cause 13 (17) de dano. |  |
| **Pulso Negativo** (Negative Pulse) | 1 | Técnica | Receba 5 (6) de Proteção. Aplique 7 (11) de Ruína a TODOS os inimigos. |  |
| **Pós-vida** (Afterlife) | 1 | Técnica | *Exaurir.* Vincule 6 (9). |  |
| **Saquear Alma** (Reave) | 1 | Ataque | Cause 10 de dano. Adicione uma Alma na sua Pilha de Compra. | melhorada: Cause 13 de dano. Adicione uma Alma+ na sua Pilha de Compra. |
| **Semear** (Sow) | 1 | Ataque | *Manter.* Cause 8 (11) de dano a TODOS os inimigos. |  |
| **Terror** (Fear) | 1 | Ataque | *Etérea.* Cause 7 (8) de dano. Aplique 1 (2) de Vulnerável. |  |
| **Chamar Atenção** (Pull Aggro) | 2 | Técnica | Vincule 4 (5). Receba 7 (9) de Proteção. |  |
| **Nivelar** (Flatten) | 2 | Ataque | Ostheo causa 12 (16) de dano. Esta carta custa 0⚡ se Ostheo já atacou neste turno. |  |
| **Ceifar** (Reap) | 3 | Ataque | *Manter.* Cause 27 (33) de dano. |  |

#### Incomum (38)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Buscar** (Fetch) | 0 | Ataque | Ostheo causa 3 (6) de dano. Se esta for a primeira vez que esta carta é jogada neste turno, compre 1 carta. |  |
| **Mão Destra** (Right Hand Hand) | 0 | Ataque | Ostheo causa 4 (6) de dano. Sempre que você jogar uma carta de custo 2⚡ ou mais, retorne esta carta da sua Pilha de Descarte para a sua Mão. |  |
| **Amizade** (Friendship) | 1 | Poder | Perca 2 (1) de Força. Receba 1⚡ no início de cada turno. |  |
| **Analisar** (Parse) | 1 | Técnica | *Etérea.* Compre 3 (4) cartas. |  |
| **Assombrar** (Haunt) | 1 | Poder | Sempre que você jogar uma Alma, um inimigo aleatório perde 7 (9) PV. |  |
| **Avance!** (Sic 'Em) | 1 | Ataque | Ostheo causa 5 (6) de dano. Sempre que Ostheo golpear um inimigo neste turno, Vincule 3 (4). |  |
| **Calcificar** (Calcify) | 1 | Poder | Os ataques do Ostheo causam 4 (6) de dano adicional. |  |
| **Captura Espiritual** (Capture Spirit) | 1 | Técnica | O inimigo perde 3 (4) PV. Adicione 3 (4) Almas na sua Pilha de Compra. |  |
| **Contagem Regressiva** (Countdown) | 1 | Poder | No início do seu turno, aplique 6 (9) de Ruína a um inimigo aleatório. |  |
| **Dança Macabra** (Danse Macabre) | 1 | Poder | Sempre que você jogar uma carta que custe 2⚡ ou mais, receba 4 (6) de Proteção. |  |
| **Debilitar** (Debilitate) | 1 | Ataque | Cause 10 (12) de dano. Vulnerável e Fraqueza possuem o dobro de efetividade contra o inimigo pelos próximos 2 (3) turnos. |  |
| **Dilúvio de Páginas** (Pagestorm) | 1 (0) | Poder | Sempre que você comprar uma carta Etérea, compre 1 carta. |  |
| **Dragar** (Dredge) | 1 | Técnica | *Exaurir.* Coloque 3 cartas da sua Pilha de Descarte na sua Mão. | ganha Manter |
| **Estímulo** (Spur) | 1 | Técnica | *Manter.* Vincule 3 (5). Ostheo cura 5 (7) PV. |  |
| **Fragmentos Ósseos** (Bone Shards) | 1 | Ataque | Se Ostheo estiver vivo, ele causa 9 (12) de dano a TODOS os inimigos e você recebe 9 (12) de Proteção. Ostheo é sacrificado. |  |
| **Letalidade** (Lethality) | 1 | Poder | *Etérea.* O primeiro Ataque de cada turno causa 50 (75)% de dano adicional. |  |
| **Limiar da Morte** (Death's Door) | 1 | Técnica | Receba 6 (7) de Proteção. Se você aplicou Ruína neste turno, receba Proteção 2 vezes adicionais. |  |
| **Marcha Fúnebre** (Death March) | 1 | Ataque | Cause 8 de dano. Causa 4 (6) de dano adicional por cada carta comprada neste turno. |  |
| **Mortalha** (Shroud) | 1 | Poder | Sempre que você aplicar Ruína, receba 3 (4) de Proteção. |  |
| **Perfura-Véu** (Veilpiercer) | 1 | Ataque | Cause 10 (13) de dano. A próxima carta Etérea que você jogar custa 0⚡. |  |
| **Purificar** (Cleanse) | 1 | Técnica | Vincule 3 (5). Exaure 1 carta da sua Pilha de Compra. |  |
| **Putrefazer** (Putrefy) | 1 | Técnica | *Exaurir.* Aplique 2 (3) de Fraqueza. Aplique 2 (3) de Vulnerável. |  |
| **Puxar das Profundezas** (Pull from Below) | 1 | Ataque | Cause 5 (7) de dano por cada carta Etérea jogada neste combate. |  |
| **Sacudir** (Rattle) | 1 | Ataque | Ostheo causa 7 (9) de dano. Golpeia uma vez adicional para cada outra vez que ele atacou neste turno. |  |
| **Sem Escapatória** (No Escape) | 1 | Técnica | Aplique 10 (15) de Ruína, mais 5 de Ruína adicional para cada 10 de Ruína já aplicada neste inimigo. |  |
| **Tempo Emprestado** (Borrowed Time) | 1 | Técnica | Receba 4 (6)⚡. Cartas custam 1⚡ adicional neste turno. |  |
| **Toque Debilitante** (Enfeebling Touch) | 1 | Técnica | *Etérea.* O inimigo perde 8 (11) de Força neste turno. |  |
| **Vínculo de Alma** (Soulbound) · co-op | 1 | Poder | Escolha outro jogador. Sempre que você criar uma Alma, adicione uma Alma na Pilha de Compra do jogador escolhido. | ganha Inata |
| **Ceifadora** (Deathbringer) | 2 | Técnica | Aplique 21 (26) de Ruína e 1 de Fraqueza a TODOS os inimigos. |  |
| **Desvincular** (Severance) | 2 | Ataque | Cause 13 (18) de dano. Adicione uma Alma na sua Pilha de Compra, na sua Mão e na sua Pilha de Descarte. |  |
| **Legião de Ossos** (Legion of Bone) · co-op | 2 | Técnica | TODOS os jogadores Vinculam 6 (8). |  |
| **Manipulação Corpórea** (Sleight of Flesh) | 2 | Poder | Sempre que você aplicar um efeito negativo a um inimigo, cause 9 (13) de dano. |  |
| **Postergar** (Delay) | 2 | Técnica | Receba 11 (13) de Proteção. No próximo turno, receba 1 (2)⚡. |  |
| **Submundo** (Underworld) · co-op | 2 | Técnica | *Exaurir.* Sempre que outros jogadores causarem dano de ataque neste turno, aplique esta quantidade de Ruína. | perde Exaurir |
| **Toca Aqui** (High Five) | 2 | Ataque | Ostheo causa 11 (13) de dano e aplica 2 (3) de Vulnerável a TODOS os inimigos. |  |
| **Melancolia** (Melancholy) | 3 | Técnica | Receba 13 (17) de Proteção. Reduza o custo desta carta em 1⚡ sempre que alguém for derrotado. |  |
| **Enterrar** (Bury) | 4 | Ataque | Causa 52 (63) de dano. |  |
| **Melodia Fúnebre** (Dirge) | X | Técnica | *Exaurir.* Vincule 3 X vezes. Adicione X Almas na sua Pilha de Compra. | melhorada: Vincule 4 X vezes. Adicione X Almas+ na sua Pilha de Compra. |

#### Rara (27)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Destino Compartilhado** (Shared Fate) | 0 | Técnica | *Exaurir.* Perca 2 de Força. O inimigo perde 2 (3) de Força. |  |
| **Morte-Vida** (Undeath) | 0 | Técnica | Receba 7 (9) de Proteção. Adicione uma cópia desta carta na sua Pilha de Descarte. |  |
| **Oblívio** (Oblivion) | 0 | Técnica | Sempre que você jogar uma carta neste turno, aplique 3 (4) de Ruína ao inimigo. |  |
| **Sobrecarga Neural** (Neurosurge) | 0 | Poder | Receba 3 (4)⚡. Compre 2 cartas. No início do seu turno, aplique 3 de Ruína a você. |  |
| **Sofrimento** (Misery) | 0 | Ataque | Cause 7 (9) de dano. Aplique qualquer efeito negativo de um inimigo a TODOS os outros inimigos. | ganha Manter |
| **Chamado do Vazio** (Call of the Void) | 1 | Poder | No início do seu turno, adicione 1 carta aleatória na sua Mão. Ela recebe Etérea. | ganha Inata |
| **Consumir Vidas** (Devour Life) | 1 | Poder | Sempre que você jogar uma Alma, Vincule 1 (2). |  |
| **Enforcar** (Hang) | 1 | Ataque | Cause 10 (13) de dano. Dobre o dano que TODAS as cartas de Enforcar causam neste inimigo. |  |
| **Espírito das Cinzas** (Spirit of Ash) | 1 | Poder | Sempre que você jogar uma carta Etérea, receba 4 (5) de Proteção. |  |
| **Ritual Espiritual** (Seance) | 1 (0) | Técnica | *Etérea.* Transforme uma carta na sua Pilha de Compra em Alma. |  |
| **Sacrifício** (Sacrifice) | 1 (0) | Técnica | *Manter.* Se Ostheo estiver vivo, ele é sacrificado e você recebe Proteção equivalente ao triplo dos PV Máximos dele. |  |
| **Tempestade de Almas** (Soul Storm) | 1 | Ataque | Cause 9 de dano. Causa 4 (6) de dano adicional por cada Alma na sua pilha de Cartas Exauridas. |  |
| **Transfigurar** (Transfigure) | 1 | Técnica | *Exaurir.* Adicione Repetir a uma carta na sua Mão. Ela custa uma 1⚡ adicional. | perde Exaurir |
| **Vislumbre do Além** (Glimpse Beyond) · co-op | 1 | Técnica | *Exaurir.* TODOS os jogadores adicionam 3 (4) Almas nas suas Pilhas de Descarte. |  |
| **A Foice** (The Scythe) | 2 | Ataque | *Exaurir.* Cause 13 de dano. Aumente permanentemente o dano desta carta em 5 (7). |  |
| **Aparição** (Eidolon) | 2 (1) | Técnica | *Exaurir.* Jogue TODAS as cartas Etéreas da sua pilha de Cartas Exauridas. |  |
| **Cacofonia** (Cacophony) · co-op | 2 | Poder | A cada 33 cartas compradas por TODOS os jogadores, cause 66 (99) de dano a um inimigo aleatório. |  |
| **Modo Sentinela** (Sentry Mode) | 2 (1) | Poder | No início do seu turno, adicione 1 Varredura Ocular na sua Mão. |  |
| **Necromaestria** (Necro Mastery) | 2 | Poder | Vincule 5 (8). Sempre que Ostheo perder PV, TODOS os inimigos perdem a mesma quantidade de PV. |  |
| **Tempo Esgotado** (Time's Up) | 2 | Ataque | Cause dano equivalente à quantidade de Ruína no inimigo. | ganha Manter |
| **Domínio** (Demesne) | 3 (2) | Poder | *Etérea.* No início do seu turno, receba 1⚡ e compre 1 carta adicional. |  |
| **Espremer** (Squeeze) | 3 | Ataque | Ostheo causa 25 de dano. Causa 5 (6) de dano adicional por TODOS os seus outros Ataques do Ostheo. |  |
| **Fim dos Tempos** (End of Days) | 3 | Técnica | Aplique 29 (37) de Ruína a TODOS os inimigos. Finalize inimigos que tenham pelo menos tanta Ruína quanto PV. |  |
| **Forma Ceifadora** (Reaper Form) | 3 | Poder | Sempre que Ataques causarem dano, aplique esta mesma quantidade de Ruína. | ganha Manter |
| **Reanimar** (Reanimate) | 3 | Técnica | *Exaurir.* Vincule 20 (25). |  |
| **Grito da Banshee** (Banshee's Cry) | 9 (7) | Ataque | Cause 33 de dano a TODOS os inimigos. Custa 2⚡ a menos por cada carta Etérea jogada neste combate. |  |
| **Erradicar** (Eradicate) | X | Ataque | *Manter.* Cause 11 (14) de dano X vezes. |  |

#### Ancestral (2)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Protetor** (Protector) | 1 (0) | Ataque | Ostheo causa 10 de dano. Causa dano adicional equivalente aos PV Máximos de Ostheo. |
| **Grimório Proibido** (Forbidden Grimoire) | 2 (1) | Poder | *Perpétua.* No final do combate, você pode remover uma carta do seu Baralho. |

### Defect (91)

#### Básica (4)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Defesa** (Defend) | 1 | Técnica | Receba 5 (8) de Proteção. |
| **Dupla Evocação** (Dualcast) | 1 (0) | Técnica | Evoque sua Orbe mais à direita duas vezes. |
| **Fagulha** (Zap) | 1 (0) | Técnica | Canalize 1 Relâmpago. |
| **Golpe** (Strike) | 1 | Ataque | Cause 6 (9) de dano. |

#### Comum (20)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Ajuste Rápido** (Hotfix) | 0 | Técnica | *Exaurir.* Receba 2 de Foco neste turno. | perde Exaurir |
| **Arranhar** (Claw) | 0 | Ataque | Cause 3 (4) de dano. Aumenta o dano de TODAS as cartas Arranhar em 2 (3) neste combate. |  |
| **Feixe Celular** (Beam Cell) | 0 | Ataque | Cause 3 (4) de dano. Aplique 1 (2) de Vulnerável. |  |
| **Impulso Evasivo** (Boost Away) | 0 | Técnica | Receba 6 (9) de Proteção. Adicione uma Desorientação na sua Pilha de Descarte. |  |
| **Mirar nos Olhos** (Go for the Eyes) | 0 | Ataque | Cause 3 (4) de dano. Se o inimigo tem intenção de atacar, aplique 1 (2) de Fraqueza. |  |
| **TURBO** | 0 | Técnica | Receba 2 (3)⚡. Adicione um Vácuo na sua Pilha de Descarte. |  |
| **Carregar Bateria** (Charge Battery) | 1 | Técnica | Receba 7 (10) de Proteção. No próximo turno, receba 1⚡. |  |
| **Compilar Driver** (Compile Driver) | 1 | Ataque | Cause 7 (10) de dano. Compre 1 carta por cada tipo de Orbe que você possuir. |  |
| **Esfera de Relâmpago** (Ball Lightning) | 1 | Ataque | Cause 7 (10) de dano. Canalize 1 Relâmpago. |  |
| **Feixe em Arco** (Sweeping Beam) | 1 | Ataque | Cause 6 (9) de dano a TODOS os inimigos. Compre 1 carta. |  |
| **Golpe Focado** (Focused Strike) | 1 | Ataque | Cause 9 (11) de dano. Receba 1 (2) de Foco neste turno. |  |
| **Golpe Impulsionado** (Momentum Strike) | 1 | Ataque | Cause 11 (15) de dano. Reduza o custo desta carta para 0⚡. |  |
| **Holograma** (Hologram) | 1 | Técnica | *Exaurir.* Receba 3 (5) de Proteção. Coloque uma carta da sua Pilha de Descarte na sua Mão. | perde Exaurir |
| **Mente Fria** (Coolheaded) | 1 | Técnica | Canalize 1 Gelo. Compre 1 carta. | melhorada: Canalize 1 Gelo. Compre 2 cartas. |
| **Obstruir** (Gunk Up) | 1 | Ataque | Cause 4 (5) de dano 3 vezes. Adicione uma Gosma na sua Pilha de Descarte. |  |
| **Onda de Frio** (Cold Snap) | 1 | Ataque | Cause 6 (9) de dano. Canalize 1 Gelo. |  |
| **Para-raios** (Lightning Rod) | 1 | Técnica | Receba 4 (7) de Proteção. No início dos seus próximos 2 turnos, Canalize 1 Relâmpago. |  |
| **Rajada** (Barrage) | 1 | Ataque | Cause 5 (7) de dano por cada Orbe Canalizada. |  |
| **Salto** (Leap) | 1 | Técnica | Receba 9 (12) de Proteção. |  |
| **Alvoroço** (Uproar) | 2 | Ataque | Cause 6 (8) de dano duas vezes. Jogue um Ataque aleatório da sua Pilha de Compra. |  |

#### Incomum (38)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Alto Desempenho** (Overclock) | 0 | Técnica | Compre 2 (3) cartas. Adicione uma Queimadura na sua Pilha de Descarte. |  |
| **Bobina de Tesla** (Tesla Coil) | 0 | Ataque | Cause 3 de dano. Ative todos os Relâmpagos contra o inimigo. | melhorada: Cause 4 de dano. Ative todos os Relâmpagos contra o inimigo duas vezes. |
| **Refrigerar** (Chill) | 0 | Técnica | *Exaurir.* Canalize 1 Gelo para cada inimigo. | perde Exaurir |
| **Sequência de Inicialização** (Boot Sequence) | 0 | Técnica | *Exaurir, Inata.* Receba 10 (13) de Proteção. |  |
| **Superluminal** (FTL) | 0 | Ataque | Cause 5 (6) de dano. Se você jogou menos de 3 (4) cartas neste turno, compre 1 carta. |  |
| **Afanar** (Skim) | 1 | Técnica | Compre 3 (4) cartas. |  |
| **Caos** (Chaos) | 1 | Técnica | Canalize 1 Orbe aleatória. | melhorada: Canalize 2 Orbes aleatórias. |
| **Capacitor** | 1 | Poder | Receba 2 (3) Espaços de Orbe. |  |
| **Chaminé** (Smokestack) | 1 | Poder | Sempre que você criar uma carta de Condição, cause 5 (7) de dano a TODOS os inimigos. |  |
| **Chuva de Granizo** (Hailstorm) | 1 | Poder | No final do seu turno, se você possuir Gelo, cause 6 (8) de dano a TODOS os inimigos. |  |
| **Ciclo** (Loop) | 1 | Poder | No início do seu turno, ative a habilidade passiva da sua Orbe mais à direita. | melhorada: No início do seu turno, ative a habilidade passiva da sua Orbe mais à direita 2 vezes. |
| **Comprimir** (Compact) | 1 | Técnica | Receba 6 de Proteção. Transforme todas as cartas de Condição na sua Mão em Combustível. | melhorada: Receba 7 de Proteção. Transforme todas as cartas de Condição na sua Mão em Combustível+. |
| **Cristalurgia** (Glasswork) | 1 | Técnica | Receba 5 (8) de Proteção. Canalize 1 Vidro. |  |
| **Duplicar Energia** (Double Energy) | 1 (0) | Técnica | *Exaurir.* Dobre sua Energia. |  |
| **Escuridão** (Darkness) | 1 | Técnica | Canalize 1 Trevas. Ative a habilidade passiva de todas as Orbes de Trevas. | melhorada: Canalize 1 Trevas. Ative a habilidade passiva de todas as Orbes de Trevas duas vezes. |
| **Fusão** (Fusion) | 1 | Técnica | *Exaurir.* Canalize 1 Plasma. | perde Exaurir |
| **Ignição** (Ignition) · co-op | 1 | Técnica | *Exaurir.* Outro jogador Canaliza Plasma. | perde Exaurir |
| **Iteração** (Iteration) | 1 | Poder | Na primeira vez que você comprar uma carta de Condição a cada turno, compre 2 (3) cartas. |  |
| **Persistir** (Fight Through) | 1 | Técnica | Receba 13 (17) de Proteção. Adicione 2 Ferimentos na sua Pilha de Descarte. |  |
| **Raspão** (Scrape) | 1 | Ataque | Cause 7 (10) de dano. Compre 4 (5) cartas. Descarte todas as cartas compradas desta maneira que não custem 0⚡. |  |
| **Reciclar** (Scavenge) | 1 | Técnica | Exaure uma carta. No próximo turno, receba 2 (3)⚡. |  |
| **Ruído Branco** (White Noise) | 1 (0) | Técnica | *Exaurir.* Adicione um Poder aleatório na sua Mão. Ele não tem custo neste turno. |  |
| **Sincronizar** (Synchronize) | 1 | Técnica | Receba 1 (2) de Foco neste turno por cada tipo de Orbe que você possuir. |  |
| **Sub-rotina** (Subroutine) | 1 (0) | Poder | Sempre que você jogar um Poder, receba 1⚡. |  |
| **Surto de Energia** (Energy Surge) · co-op | 1 | Técnica | *Exaurir.* TODOS os jogadores recebem 2 (3)⚡. |  |
| **Tormenta** (Storm) | 1 | Poder | Sempre que você jogar um Poder, Canalize 1 (2) Relâmpago. |  |
| **Trovão** (Thunder) | 1 | Poder | Sempre que você Evocar Relâmpago, cause 8 (11) de dano a cada inimigo golpeado. |  |
| **Escudo de Sombras** (Shadow Shield) | 2 | Técnica | Receba 11 (15) de Proteção. Canalize 1 Trevas. |  |
| **Fortalecer** (Bulk Up) | 2 | Poder | Perca 1 Espaço de Orbe. Receba 2 (3) de Força. Receba 2 (3) de Destreza. |  |
| **Geleira** (Glacier) | 2 | Técnica | Receba 6 (9) de Proteção. Canalize 2 Gelo. |  |
| **Hibernar** (Hibernate) · co-op | 2 | Técnica | Neste turno, suas Orbes de Gelo concedem Proteção a TODOS os aliados. Canalize 2 (3) Gelo. |  |
| **Nulo** (Null) | 2 | Ataque | Cause 10 (13) de dano. Aplique 1 (2) de Fraqueza. Canalize 1 Trevas. |  |
| **Selvagem** (Feral) | 2 (1) | Poder | Na primeira vez que você jogar um Ataque de custo 0⚡ a cada turno, o retorne à sua Mão. |  |
| **Soco Foguete** (Rocket Punch) | 2 | Ataque | Cause 13 de dano. Compre 1 carta. Quando você criar uma carta de Condição, reduza o custo desta carta em 1⚡ até que seja jogada. | melhorada: Cause 14 de dano. Compre 2 cartas. Quando você criar uma carta de Condição, reduza o custo desta carta em 1⚡ até que seja jogada. |
| **Síntese** (Synthesis) | 2 | Ataque | Cause 14 (20) de dano. O próximo Poder que você jogar custa 0⚡. |  |
| **Refração** (Refract) | 3 | Ataque | Cause 10 (13) de dano duas vezes. Canalize 2 Vidro. |  |
| **Romper** (Sunder) | 3 | Ataque | Cause 26 (34) de dano. Se esta carta derrotar um inimigo, receba 3⚡. |  |
| **Tempestade** (Tempest) | X | Técnica | Canalize X Relâmpago. | melhorada: Canalize X+1 Relâmpago. |

#### Rara (27)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Broca Helicoidal** (Helix Drill) | 0 | Ataque | Cause 3 (5) de dano por cada 1⚡ gasta em outras cartas neste turno. |  |
| **Estado Supercrítico** (Supercritical) | 0 | Técnica | *Exaurir.* Receba 4 (6)⚡. |  |
| **Modificado** (Modded) | 0 | Técnica | Receba 1 Espaço de Orbe. Compre 1 carta. Aumente o custo desta carta em 1. | melhorada: Receba 1 Espaço de Orbe. Compre 2 cartas. Aumente o custo desta carta em 1. |
| **Reiniciar** (Reboot) | 0 | Técnica | *Exaurir.* Embaralhe TODAS as suas cartas na sua Pilha de Compra. Compre 4 (6) cartas. |  |
| **Algoritmo Genético** (Genetic Algorithm) | 1 | Técnica | *Exaurir.* Receba 1 de Proteção. Aumenta permanentemente a Proteção desta carta em 3 (4). |  |
| **Amplificar Sinal** (Signal Boost) | 1 (0) | Técnica | *Exaurir.* O próximo Poder que você jogar é jogado uma vez adicional. |  |
| **Aprendizagem por Imitação** (Imitation Learning) · co-op | 1 | Técnica | *Exaurir.* Escolha outro jogador. Nas próximas 2 (3) vezes que o jogador escolhido jogar um Poder, você joga uma cópia dele. |  |
| **Desfragmentar** (Defragment) | 1 | Poder | Receba 1 (2) de Foco. |  |
| **Estilhaçar** (Shatter) | 1 | Ataque | *Exaurir.* Cause 7 (11) de dano a TODOS os inimigos. Evoque todas as suas Orbes duas vezes. |  |
| **Resfriamento** (Coolant) | 1 | Poder | No início do seu turno, receba 2 (3) de Proteção por cada tipo de Orbe que você possuir. |  |
| **Sistema de Aprendizado** (Machine Learning) | 1 | Poder | No início do seu turno, compre 1 carta adicional. | ganha Inata |
| **Transmutar Sucata** (Trash to Treasure) | 1 (0) | Poder | Sempre que você criar uma carta de Condição, Canalize 1 Orbe aleatória. |  |
| **Um por Todos** (One for All) · co-op | 1 | Poder | Os Ataques de custo 0⚡ de TODOS os jogadores causam 3 (4) de dano adicional. |  |
| **Vitro-Fiandeiro** (Spinner) | 1 | Poder | No início do seu turno, Canalize 1 Vidro. | melhorada: Canalize 1 Vidro. No início do seu turno, Canalize 1 Vidro. |
| **Amortecedor** (Buffer) | 2 | Poder | Evite a próxima vez que você perderia PV. | melhorada: Evite as próximas 2 vezes que você perderia PV. |
| **Arco-íris** (Rainbow) | 2 | Técnica | *Exaurir.* Canalize 1 Relâmpago. Canalize 1 Gelo. Canalize 1 Trevas. | perde Exaurir |
| **Artilharia Antiaérea** (Flak Cannon) | 2 | Ataque | Exaure TODAS as suas cartas de Condição. Cause 8 (11) de dano a um inimigo aleatório por cada carta Exaurida. |  |
| **Golpe Adaptativo** (Adaptive Strike) | 2 | Ataque | Cause 18 (23) de dano. Adicione uma cópia de custo 0⚡ desta carta na sua Pilha de Descarte. |  |
| **Hiper Raio** (Hyperbeam) | 2 | Ataque | Cause 24 (30) de dano a TODOS os inimigos. Perca 3 de Foco neste turno. |  |
| **Sombra Devoradora** (Consuming Shadow) | 2 | Poder | Canalize 2 (3) Trevas. No final do seu turno, Evoque sua Orbe mais à esquerda. |  |
| **Todos por Um** (All for One) | 2 | Ataque | Cause 10 (14) de dano. Coloque TODAS as cartas com custo 0⚡ da sua Pilha de Descarte na sua Mão. |  |
| **Forma Ecoante** (Echo Form) | 3 | Poder | *Etérea.* A primeira carta que você jogar a cada turno será jogada uma vez adicional. | perde Etérea |
| **IA Criativa** (Creative AI) | 3 (2) | Poder | No início do seu turno, adicione um Poder aleatório na sua Mão. |  |
| **Lança Glacial** (Ice Lance) | 3 | Ataque | Cause 19 (24) de dano. Canalize 3 Gelo. |  |
| **Voltaico** (Voltaic) | 3 | Técnica | *Exaurir.* Canalize Relâmpago equivalente à quantidade de Relâmpago já Canalizada neste combate. | perde Exaurir |
| **Golpe Meteórico** (Meteor Strike) | 5 | Ataque | Cause 24 (30) de dano. Canalize 3 Plasma. |  |
| **Multi Evocação** (Multi-Cast) | X | Técnica | Evoque sua Orbe mais à direita X vezes. | melhorada: Evoque sua Orbe mais à direita X+1 vezes. |

#### Ancestral (2)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Cognição Enviesada** (Biased Cognition) | 1 | Poder | Receba 5 (6) de Foco. No início do seu turno, perca 1 de Foco. |
| **Evocação Quádrupla** (Quadcast) | 1 (0) | Técnica | Evoque sua Orbe mais à direita 4 vezes. |

### The Fool (só beta) (91)

#### Básica (3)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Defesa** (Defend) | 1 | Técnica | Receba 5 (8) de Proteção. |
| **Disparo Imprudente** (Foolish Shot) | 1 | Ataque | Dispare uma Flecha para causar 15 (20) de dano. |
| **Golpe** (Strike) | 1 | Ataque | Cause 6 (9) de dano. |

#### Comum (20)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Disparo Desolador** (Mourning Blow) | 0 | Ataque | Cause 10 (15) de dano. Transforme esta carta em Tristeza e a retorne para a sua Mão. |  |
| **Disparo Rápido** (Quick Shot) | 0 | Ataque | Dispare uma Flecha para causar 10 (13) de dano. |  |
| **Entalhe** (Nock) | 0 | Técnica | Receba 5 (7) de Mira. |  |
| **Retorno** (Recall) | 0 | Técnica | *Exaurir, Manter.* Se o inimigo estiver Empalado, Extraia a Flecha. | perde Exaurir |
| **Alongamento Profundo** (Deep Stretch) | 1 | Técnica | Receba 7 (10) de Alongamento. Compre 1 carta. |  |
| **Chicote Ki** (Ki Whip) | 1 | Ataque | Cause 5 (6) de dano. No próximo turno, receba 2 (3)⚡. |  |
| **Cântico Ki** (Ki Chant) | 1 | Técnica | Veja as 3 (4) cartas do topo da sua Pilha de Compra. Escolha 1 para adicionar na sua Mão e descarte o restante. |  |
| **Disparo Duplo** (Twin Shot) | 1 | Ataque | Dispare uma Flecha para causar 7 (10) de dano duas vezes. |  |
| **Disparo Torrencial** (Rain Shot) | 1 | Ataque | Dispare uma Flecha para causar 12 (15) de dano. Cause dano equivalente a TODOS os outros inimigos. |  |
| **Farpas Cho** (Cho Barbs) | 1 | Técnica | Receba 8 (10) de Proteção. Receba 2 (3) de Espinhos neste turno. |  |
| **Firmeza Cho** (Cho Firm) | 1 | Técnica | Receba 5 (7) de Proteção. Se você possuir uma Flecha, receba Proteção uma vez adicional. |  |
| **Golpe Melancólico** (Sorrowful Strike) | 1 | Ataque | Deal 13 (17) damage. Add 1 Sadness into your Hand. |  |
| **Martelo Wah** (Wah Hammer) | 1 | Ataque | Cause 9 (11) de dano. Cause o dobro de dano em inimigos Empalados. |  |
| **Pancada com Arco** (Bow Smack) | 1 | Ataque | Cause 8 (11) de dano. Se o inimigo estiver Empalado, receba 1⚡. |  |
| **Prontidão Cho** (Cho Ready) | 1 | Técnica | Receba 7 (9) de Proteção. Receba 3 (4) de Mira. |  |
| **Salto Ki** (Ki Hop) | 1 | Ataque | Cause 7 (8) de dano. Se o inimigo estiver Empalado, compre 2 (3) cartas. |  |
| **Toque Wah** (Wah Touch) | 1 | Ataque | Cause 6 (8) de dano. Aplique 1 (2) de Vulnerável. |  |
| **Varredura Wah** (Wah Sweep) | 1 | Ataque | Cause 8 (11) de dano a TODOS os inimigos. |  |
| **Estocada de Flecha** (Arrow Stab) | 2 | Ataque | Cause 13 (15) de dano. Receba 6 (8) de Mira. |  |
| **Zombaria** (Jest) | 2 | Técnica | Receba 15 (19) de Proteção. Adicione 1 Tristeza na sua Mão. |  |

#### Incomum (38)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Compostagem** (Compost) · co-op | 0 | Poder | Sempre que um inimigo for derrotado, TODOS os jogadores recebem 1 (2)⚡. |  |
| **Crítica Severa** (Vitriol) | 0 | Técnica | Aplique 2 (3) de Fraqueza. Adicione 2 Tristezas na sua Mão. |  |
| **Desarraigar** (Uproot) | 0 | Técnica | Se o inimigo estiver Empalado, Extraia a Flecha e aplique 3 (4) de Vulnerável. |  |
| **Flechas Assobiantes** (Whistling Arrows) | 0 | Técnica | Receba 3 (4) de Proteção. Sempre que você Disparar uma Flecha, retorne esta carta da Pilha de Descarte para a sua Mão. |  |
| **Forçar** (Wrest) | 0 | Técnica | Se o inimigo estiver Empalado, Extraia a Flecha e compre 2 (3) cartas. |  |
| **Golpe Rítmico** (Rhythm Strike) | 0 | Ataque | Cause 4 (5) de dano. Golpeie uma vez adicional por cada Melodia que você possuir. |  |
| **Wah Cho** | 0 | Ataque | Receba 3 (5) de Proteção. Cause 3 (5) de dano. |  |
| **Acorde Violento** (Violent Chord) | 1 | Poder | Sempre que você receber uma Melodia Wah, cause 7 (9) de dano a TODOS os inimigos. |  |
| **Afinar** (Tune) | 1 | Poder | Sempre que você receber uma Melodia Ki, Aprimore uma carta aleatória na sua Mão. | melhorada: Sempre que você receber uma Melodia Ki, Aprimore 2 cartas aleatórias na sua Mão. |
| **Aljava** (Quiver) | 1 | Poder | Receba 1 Flecha adicional. | ganha Inata |
| **Angústia** (Anguish) | 1 | Ataque | Cause 6 de dano. Cause 6 (7) de dano adicional por cada Tristeza que você criou neste combate. |  |
| **Apagar o Céu** (Blot out the Sky) | 1 (0) | Técnica | *Exaurir.* Adicione uma carta que cause Disparo na sua Mão. Ela não tem custo neste turno. |  |
| **Cadência Constante** (Steady Cadence) | 1 | Ataque | Cause 10 (13) de dano. Compre 1 carta por cada Melodia que você possuir. |  |
| **Crescimento** (Growth) | 1 | Técnica | Receba 8 (11) de Proteção. Transforme 1 Tristeza aleatória na sua Mão em uma cópia desta carta. |  |
| **Deslumbrar** (Enrapture) · co-op | 1 | Técnica | Conceda a outro jogador 6 (9) de Vigor e 6 (9) de Alongamento. |  |
| **Disparo Criativo** (Trick Shot) | 1 | Ataque | Dispare uma Flecha para causar 12 (14) de dano e compre 2 (3) cartas. |  |
| **Disparo Incapacitante** (Hobbling Shot) | 1 | Ataque | Dispare uma Flecha para causar 13 (14) de dano e aplique 1 (2) de Fraqueza e Vulnerável. |  |
| **Escudo Harmônico** (Harmonic Shield) | 1 | Técnica | Receba 4 (6) de Proteção. Receba 4 (6) de Proteção adicional por cada Melodia que você possuir. |  |
| **Está Tudo Bem** (All Is Well) | 1 | Poder | Sempre que você criar uma Tristeza, receba 4 (6) de Proteção. |  |
| **Flechas Explosivas** (Explosive Arrows) | 1 | Poder | Sempre que você Empalar um inimigo, cause 8 (11) de dano a TODOS os inimigos. |  |
| **Flechas Serrilhadas** (Serrated Arrows) | 1 | Poder | Inimigos Empalados sofrem 50 (75)% de dano adicional dos seus Ataques. |  |
| **Focalizar** (Locked In) | 1 (0) | Técnica | Coloque uma carta da sua Pilha de Compra que cause Disparo na sua Mão. |  |
| **Ki Cho** (Cho Ki) | 1 | Técnica | Receba 8 (11) de Proteção. Recupere qualquer Alongamento gasto. |  |
| **Raízes Ocultas** (Hidden Roots) | 1 | Poder | No início do seu turno, receba 3 (4) de Alongamento. |  |
| **Repudiar** (Dislike You) | 1 | Ataque | Cause 8 (9) de dano. O inimigo sofre 50 (75)% de dano adicional de Disparos neste turno. |  |
| **Trajetória Musical** (Song Path) | 1 | Poder | Sempre que você receber uma Melodia Cho, receba 4 (6) de Proteção. |  |
| **Vasculhar** (Rummage) | 1 | Técnica | Compre 3 (4) cartas. Adicione uma Tristeza na sua Mão. |  |
| **Wah Ki** | 1 | Ataque | Cause 3 (4) de dano 2 vezes. Coloque uma carta da sua Pilha de Descarte no topo da sua Pilha de Compra. |  |
| **Yoga** · co-op | 1 | Técnica | TODOS os jogadores recebem 6 (8) de Alongamento. |  |
| **Disparo Florido** (Blossom Shot) | 2 | Ataque | Dispare uma Flecha para causar 11 (14) de dano e receba Alongamento equivalente ao dano causado. |  |
| **Disparo Pesado** (Heavy Shot) | 2 | Ataque | Dispare uma Flecha para causar 16 (17) de dano. Mira afeta esta carta 3 (4) vezes. |  |
| **Membros Cho** (Cho Limbs) | 2 | Técnica | Receba 5 (7) de Proteção duas vezes. Custa 2⚡ a menos se você possuir uma Melodia Wah ou Melodia Ki. |  |
| **Pausa Ki** (Ki Rest) | 2 | Técnica | No próximo turno, receba 4 (5)⚡. Se você possuir uma Melodia Wah ou Melodia Cho, Mantenha a sua Mão neste turno. |  |
| **Rajada Wah** (Wah Blast) | 2 | Ataque | Cause 14 (18) de dano a TODOS os inimigos. Se você possuir uma Melodia Cho ou Melodia Ki, golpeie duas vezes. |  |
| **Resgate Épico** (Epic Retrieval) | 2 | Ataque | Cause 15 (20) de dano. Se esta carta Extrair uma Flecha, receba 3 (4)⚡. |  |
| **Soco Jubiloso** (Punch of Joy) | 2 | Ataque | Cause 14 de dano. Transforme 1 Tristeza aleatória na sua Mão em Alegria. | melhorada: Cause 16 de dano. Transforme 2 Tristezas aleatórias na sua Mão em Alegria. |
| **Madeira!** (Timber) | 3 | Ataque | Cause 20 (25) de dano. Se esta carta derrotar um inimigo, cause 30 (35) de dano a TODOS os inimigos. |  |
| **Ancoragem** (Brace) | X | Técnica | Receba 8 (11) de Mira X vezes. |  |

#### Rara (28)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Ostentação** (Show Off) | 0 | Técnica | *Exaurir.* Receba 5 de Mira. Se um inimigo que não seja lacaio for derrotado neste turno, aumente permanentemente a Mira desta carta em 2 (3). |  |
| **Reprise** (Encore) | 0 | Técnica | Receba 1⚡. Compre 2 (3) cartas. Você só pode jogar mais 1 carta neste turno. |  |
| **Animar** (Brighten Up) | 1 | Técnica | *Exaurir.* Adicione 2 Tristezas na sua Mão. Adicione 2 (3) Alegrias na sua Mão. |  |
| **Arqueria** (Archery) | 1 | Poder | No início do seu turno, receba 6 (8) de Mira. |  |
| **Autodepreciação** (Self Deprecate) · co-op | 1 | Técnica | Add a Sadness to your Hand. Add 1 (2) Joy to all allies' Hands. |  |
| **Canção de Ninar** (Lullaby) | 1 | Poder | Quando você possuir todas as Melodias, receba 12 (16) de Proteção. |  |
| **Conclusão** (Quietus) | 1 | Técnica | *Exaurir.* Neste turno, o seu próximo Disparo causa o dobro de dano. | melhorada: Neste turno, o seu próximo Disparo causa o triplo de dano. |
| **Disparo Celeste** (Sky Shot) | 1 | Ataque | *Exaurir, Inata.* Dispare uma Flecha para causar 30 (40) de dano. |  |
| **Disparo Melódico** (Melodic Shot) | 1 | Ataque | Dispare uma Flecha para causar 12 (14) de dano. Golpeia uma vez adicional por cada Melodia que você possuir. |  |
| **Florescência** (Florescence) | 1 | Técnica | Escolha uma carta na sua Mão para Transformar em O Disparo. | melhorada: Escolha uma carta na sua Mão para Transformar em O Disparo+. |
| **Otimismo** (Optimism) | 1 | Técnica | *Exaurir.* Exaure TODAS as Tristezas na sua Mão. Compre 1 carta por cada carta Exaurida. | perde Exaurir |
| **Quicar** (Bounce) | 1 | Técnica | Receba 8 (11) de Alongamento. No início do seu próximo turno, retorne esta carta para a sua Mão. |  |
| **Tiro de Cobertura** (Covering Fire) · co-op | 1 | Poder | Sempre que você Disparar, aliados recebem 8 (11) de Proteção. |  |
| **Tédio** (Ennui) | 1 | Poder | No início do seu turno, adicione 1 Tristeza na sua Mão e compre 2 (3) cartas adicionais. |  |
| **Verso Ki** (Ki Verse) | 1 | Técnica | A próxima carta “Wah” ou “Cho” que você jogar neste turno é jogada uma vez adicional. | melhorada: As próximas 2 cartas “Wah” ou “Cho” que você jogar neste turno são jogadas uma vez adicional. |
| **Yah!** | 1 | Poder | Na primeira vez que você Extrair uma Flecha a cada turno, receba 1 (2)⚡. |  |
| **Cravar** (Nail) | 2 | Ataque | Se o inimigo estiver Empalado, cause 20 (25) de dano e aplique 2 (3) de Fraqueza e Vulnerável. |  |
| **Simplório** (Simpleton) | 2 | Poder | No final do seu turno, jogue a carta de menor custo na sua Mão. | melhorada: No final do seu turno, jogue as 2 cartas de menor custo na sua Mão. |
| **Sinfonia Wah** (Wah Symphony) | 2 | Ataque | Cause 6 de dano a TODOS os inimigos. Cause 4 (6) de dano adicional por TODAS as suas cartas contendo “Cho” ou “Ki”. |  |
| **Tema** (Motif) | 2 (1) | Poder | Sempre que você receber uma Melodia, compre 1 carta. |  |
| **Wah Cho Ki** | 2 | Ataque | Cause 8 de dano. Receba 8 de Proteção. Compre 1 carta. | melhorada: Cause 10 de dano. Receba 10 de Proteção. Compre 2 cartas. |
| **Êxtase** (Ecstasy) | 2 (1) | Poder | No início do seu turno, Transforme 1 Tristeza aleatória na sua Mão em Alegria. |  |
| **Afiação** (Honing) | 3 (2) | Poder | Flechas causam o dobro de dano. |  |
| **Forma Mítica** (Mythic Form) | 3 | Poder | *Etérea.* No início do seu turno, adicione uma carta de Tarot aleatória na sua Mão. | perde Etérea |
| **Orquestra** (Ensemble) · co-op | 3 | Técnica | *Exaurir.* As próximas 4 (5) cartas jogadas por outros jogadores custam 0⚡. |  |
| **Refrão Cho** (Cho Chorus) | 3 | Técnica | Receba 14 (18) de Proteção. Jogue TODAS as cartas “Wah” e “Ki” na sua Mão. |  |
| **Encerramento** (Coda) | 6 | Ataque | Cause 40 (55) de dano. Custa 2⚡ a menos por cada Melodia que você possuir. |  |
| **Disparo de Repetição** (Repeat Shot) | X | Ataque | Dispare uma Flecha para causar 13 (16) de dano X vezes. |  |

#### Ancestral (2)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Disparo Divino** (Divine Shot) | 0 | Ataque | *Manter.* Dispare uma Flecha para causar 40 (50) de dano. |
| **Alaúde Perdido** (Lost Lute) | 3 (2) | Poder | Sempre que você receber uma Melodia, jogue a carta do topo da sua Pilha de Compra. |

### Incolores (66)

#### Incomum (40)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Botão de Pânico** (Panic Button) | 0 | Técnica | *Exaurir.* Receba 30 (40) de Proteção. Você não pode receber Proteção de cartas por 2 turnos. |  |
| **Confio em Você** (Believe in You) · co-op | 0 | Técnica | Outro jogador recebe 2 (3)⚡. |  |
| **Entrada Dramática** (Dramatic Entrance) | 0 | Ataque | *Exaurir, Inata.* Cause 11 (15) de dano a TODOS os inimigos. |  |
| **Garbo** (Panache) | 0 | Poder | Sempre que você jogar 5 cartas em um único turno, cause 10 (14) de dano a TODOS os inimigos. |  |
| **Grilhões Sombrios** (Dark Shackles) | 0 | Técnica | *Exaurir.* O inimigo perde 9 (15) de Força neste turno. |  |
| **Impaciência** (Impatience) | 0 | Técnica | Se você não possuir Ataques na sua Mão, compre 2 (3) cartas. |  |
| **Inquietação** (Restlessness) | 0 | Técnica | *Manter.* Se a sua Mão estiver vazia, compre 2 (3) cartas e receba 2 (3)⚡. |  |
| **Lampejo de Aço** (Flash of Steel) | 0 | Ataque | Cause 5 (8) de dano. Compre 1 carta. |  |
| **Omnicorte** (Omnislice) | 0 | Ataque | Cause 8 (11) de dano. Causa dano equivalente a TODOS os inimigos. |  |
| **Pensar Adiante** (Thinking Ahead) | 0 | Técnica | *Exaurir.* Compre 2 cartas. Coloque 1 carta da sua Mão no topo da sua Pilha de Compra. | perde Exaurir |
| **Produção** (Production) | 0 | Técnica | *Exaurir.* Receba 2 (3)⚡. |  |
| **Prolongar** (Prolong) | 0 | Técnica | *Exaurir.* No próximo turno, receba Proteção equivalente à sua Proteção atual. | perde Exaurir |
| **Pureza** (Purity) | 0 | Técnica | *Exaurir, Manter.* Exaure até 3 (5) cartas na sua Mão. |  |
| **Sutileza** (Finesse) | 0 | Técnica | Receba 4 (7) de Proteção. Compre 1 carta. |  |
| **Versatilidade** (Jack of All Trades) | 0 | Técnica | *Exaurir.* Adicione 1 carta Incolor aleatória na sua Mão. | melhorada: Adicione 2 cartas Incolores aleatórias na sua Mão. |
| **A Bola** (The Ball) · co-op | 1 | Ataque | Cause 10 de dano. Aumente o dano desta carta em 10 (15) durante este combate e passe esta carta para um aliado aleatório. |  |
| **Automação** (Automation) | 1 (0) | Poder | Para cada 10 cartas que comprar, receba 1⚡. |  |
| **Coordenar** (Coordinate) · co-op | 1 | Técnica | Conceda a outro jogador 5 (8) de Força neste turno. |  |
| **Defesa Suprema** (Ultimate Defend) | 1 | Técnica | Receba 11 (15) de Proteção. |  |
| **Descoberta** (Discovery) | 1 | Técnica | *Exaurir.* Escolha 1 entre 3 cartas aleatórias para adicionar na sua Mão. Ela não tem custo neste turno. | perde Exaurir |
| **Disparo Mental** (Mind Blast) | 1 (0) | Ataque | *Inata.* Cause dano equivalente à quantidade de cartas na sua Pilha de Compra. |  |
| **Estratagema** (Stratagem) | 1 (0) | Poder | Sempre que você embaralhar sua Pilha de Compra, escolha uma carta nela e a coloque na sua Mão. |  |
| **Fixar** (Fasten) | 1 | Poder | Receba 4 (6) de Proteção adicional das cartas de Defesa. |  |
| **Golpe Rastreador** (Seeker Strike) | 1 | Ataque | Cause 9 (12) de dano. Escolha 1 entre 3 cartas da sua Pilha de Compra para adicionar na sua Mão. |  |
| **Golpe Supremo** (Ultimate Strike) | 1 | Ataque | Cause 14 (20) de dano. |  |
| **Interceptar** (Intercept) · co-op | 1 | Técnica | Receba 9 (13) de Proteção. Redirecione para você todos os ataques que tenham outro jogador como alvo neste turno. |  |
| **Levantar** (Lift) · co-op | 1 | Técnica | Conceda 11 (16) de Proteção a outro jogador. |  |
| **Machadinha Vibrante** (Thrumming Hatchet) | 1 | Ataque | Cause 11 (14) de dano. No início do seu próximo turno, retorne esta carta para a sua Mão. |  |
| **Pancadaria** (Fisticuffs) | 1 | Ataque | Cause 7 (9) de dano. Receba Proteção equivalente ao dano causado. |  |
| **Preparativos** (Prep Time) | 1 | Poder | No início do seu turno, receba 4 (6) de Vigor. |  |
| **Proeza** (Prowess) | 1 | Poder | Receba 1 (2) de Força. Receba 1 (2) de Destreza. |  |
| **Reunir** (Huddle Up) · co-op | 1 | Técnica | *Exaurir.* TODOS os jogadores compram 2 (3) cartas. |  |
| **Saraivada** (Salvo) | 1 | Ataque | Cause 10 (14) de dano. Mantenha sua Mão neste turno. |  |
| **Trabalho em Equipe** (Gang Up) · co-op | 1 | Ataque | Cause 5 de dano. Causa 5 (7) de dano adicional por cada vez que outro jogador atacou o inimigo neste turno. |  |
| **A Bomba** (The Bomb) | 2 | Técnica | Após 3 turnos, cause 40 (50) de dano a TODOS os inimigos. |  |
| **Ataque Combinado** (Tag Team) · co-op | 2 | Ataque | Cause 11 (15) de dano. O próximo Ataque que outro jogador jogar contra o inimigo é jogado uma vez adicional. |  |
| **Catástrofe** (Catastrophe) | 2 | Técnica | Jogue 2 (3) cartas aleatórias da sua Pilha de Compra. |  |
| **Equilíbrio** (Equilibrium) | 2 | Técnica | Receba 13 (16) de Proteção. Mantenha a sua Mão neste turno. |  |
| **Onda de Choque** (Shockwave) | 2 | Técnica | *Exaurir.* Aplique 3 (5) de Fraqueza e Vulnerável a TODOS os inimigos. |  |
| **Enxurrada** (Volley) | X | Ataque | Cause 10 (14) de dano a um inimigo aleatório X vezes. |  |

#### Rara (26)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Arma Secreta** (Secret Weapon) | 0 | Técnica | *Exaurir.* Coloque um Ataque da sua Pilha de Compra na sua Mão. | perde Exaurir |
| **Boleadeira** (Bolas) | 0 | Ataque | Cause 3 (4) de dano. No início do seu próximo turno, retorne esta carta para a sua Mão. |  |
| **Habilidade Secreta** (Secret Technique) | 0 | Técnica | *Exaurir.* Coloque uma Técnica da sua Pilha de Compra na sua Mão. | perde Exaurir |
| **Jogada Arriscada** (The Gambit) | 0 | Técnica | Receba 50 (75) de Proteção. Se você receber dano de ataque não bloqueado neste combate, perca a partida. |  |
| **Mestre Estrategista** (Master of Strategy) | 0 | Técnica | *Exaurir.* Compre 3 (4) cartas. |  |
| **Alquimizar** (Alchemize) | 1 (0) | Técnica | *Exaurir.* Obtenha uma poção aleatória. |  |
| **Consagração** (Anointed) | 1 | Técnica | *Exaurir.* Coloque todas as cartas Raras da sua Pilha de Compra na sua Mão. | ganha Manter |
| **Entropia** (Entropy) | 1 | Poder | No início do seu turno, Transforme 1 carta na sua Mão. | ganha Inata |
| **Gema Oculta** (Hidden Gem) | 1 | Técnica | Uma carta aleatória que não possua Repetir na sua Pilha de Compra recebe Repetir 2 (3). |  |
| **Imitar** (Mimic) · co-op | 1 | Técnica | *Exaurir.* Receba Proteção equivalente à Proteção de outro jogador. | perde Exaurir |
| **Machado de Ouro** (Gold Axe) | 1 | Ataque | Cause dano equivalente à quantidade de cartas jogadas neste combate. | ganha Manter |
| **Meu Precioso** (My Shinies) | 1 | Ataque | Cause 2 (3) de dano. Golpeia uma vez adicionnal por cada 25 de Ouro que você possuir. |  |
| **Nostalgia** | 1 (0) | Poder | O primeiro Ataque ou Técnica que você jogar a cada turno é colocado no topo da sua Pilha de Compra. |  |
| **Rabiscar** (Scrawl) | 1 | Técnica | *Exaurir.* Compre cartas até preencher a sua Mão. | ganha Manter |
| **Rasgar** (Rend) | 1 | Ataque | Cause 10 de dano. Causa 5 (8) de dano adicional por cada tipo de efeito negativo no inimigo. |  |
| **Respingo** (Splash) | 1 | Técnica | Escolha 1 entre 3 Ataques aleatórios de outro personagem para adicionar na sua Mão. Ele não tem custo neste turno. | melhorada: Escolha 1 entre 3 Ataques aleatórios Aprimorados de outro personagem para adicionar na sua Mão. Ele não tem custo neste turno. |
| **Apoio Moral** (Rally) · co-op | 2 | Técnica | TODOS os jogadores recebem 12 (17) de Proteção. |  |
| **Farol da Esperança** (Beacon of Hope) · co-op | 2 | Poder | Sempre que você receber Proteção no seu turno, outros jogadores recebem metade desta Proteção. | ganha Inata |
| **Mão da Avareza** (Hand of Greed) | 2 | Ataque | Cause 20 (25) de dano. Se for Letal, receba 20 (25) de Ouro. |  |
| **Roda da Fortuna** (Mayhem) | 2 (1) | Poder | No início do seu turno, jogue a carta no topo da sua Pilha de Compra. |  |
| **Armadura Eterna** (Eternal Armor) | 3 | Poder | Receba 9 (12) de Blindagem. |  |
| **Calamidade** (Calamity) | 3 (2) | Poder | Sempre que você jogar um Ataque, adicione um Ataque aleatório na sua Mão. |  |
| **Derrubada** (Knockdown) · co-op | 3 | Ataque | Cause 10 de dano. O inimigo sofre o dobro de dano de outros jogadores neste turno. | melhorada: Cause 14 de dano. O inimigo sofre o triplo de dano de outros jogadores neste turno. |
| **Rocha Rolante** (Rolling Boulder) | 3 | Poder | No início do seu turno, cause 5 (10) de dano a TODOS os inimigos e aumente este dano em 5. |  |
| **Sorte Grande** (Jackpot) | 3 | Ataque | Cause 25 de dano. Adicione 3 cartas aleatórias de custo 0⚡ na sua Mão. | melhorada: Cause 30 de dano. Adicione 3 cartas aleatórias Aprimoradas de custo 0⚡ na sua Mão. |
| **Surra** (Beat Down) | 3 | Técnica | Jogue 3 (4) Ataques aleatórios da sua Pilha de Descarte. |  |

### Evento/Ancestral (32)

#### Ancestral (9)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **Chama Radiante** (Brightest Flame) | 0 | Técnica | Receba 2 (3)⚡. Compre 2 (3) cartas. Perca 2 PV Máximo. |  |
| **Desejo** (Wish) | 0 | Técnica | *Exaurir.* Coloque uma carta da sua Pilha de Compra na sua Mão. | ganha Manter |
| **Abundância** (Abundance) | 1 (0) | Técnica | *Exaurir.* Escolha 1 entre 3 Poderes Aprimorados para adicionar na sua Mão. Ele não tem custo neste turno. |  |
| **Aparição** (Apparition) | 1 | Técnica | *Exaurir, Etérea.* Receba 1 de Intangível. | perde Etérea |
| **Dilacerar** (Maul) | 1 | Ataque | Cause 5 (6) de dano duas vezes. Aumenta o dano de TODAS as cartas de Dilacerar em 2 (3) neste combate. |  |
| **Fúria de Neow** (Neow's Fury) | 1 | Ataque | *Exaurir.* Cause 10 (14) de dano. Coloque até 2 (3) cartas da sua Pilha de Descarte na sua Mão. |  |
| **Apitar** (Whistle) | 2 | Ataque | *Exaurir.* Cause 33 (44) de dano. Atordoe o inimigo. |  |
| **Apoteose** (Apotheosis) | 2 (1) | Técnica | *Exaurir, Inata.* Aprimore TODAS as suas cartas. |  |
| **Relaxamento** (Relax) | 3 | Técnica | *Exaurir.* Receba 16 (18) de Proteção. No próximo turno, compre 2 (3) cartas e receba 2 (3)⚡. |  |

#### Evento (23)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **DingyDagger** | 0 | Ataque | Cause 7 de dano. Pode ser aprimorada infinitas vezes. |  |
| **Divindade Avestriz** (God Byrd) | 0 | Técnica | No início do seu próximo turno, cause 30 (40) de dano a TODOS os inimigos. |  |
| **Embate** (Clash) | 0 | Ataque | Pode ser jogada apenas se todas as cartas na sua Mão forem Ataques. Cause 14 (18) de dano. |  |
| **Frenesi Voraz** (Feeding Frenzy) | 0 | Técnica | Receba 5 (7) de Força neste turno. |  |
| **Iluminação** (Enlightenment) | 0 | Técnica | Reduza o custo de TODAS as cartas na sua Mão para 1 neste turno. | melhorada: Reduza o custo de TODAS as cartas na sua Mão para 1 neste combate. |
| **Rasante de Avestriz** (Byrd Swoop) | 0 | Ataque | Cause 14 (18) de dano. |  |
| **Achatar** (Squash) | 1 | Ataque | Cause 10 (12) de dano. Aplique 2 (3) de Vulnerável. |  |
| **Arma Poderosa** (Mighty Weapon) | 1 | Ataque | Cause 25 (30) de dano a TODOS os inimigos. Adicione 2 Desorientação na sua Pilha de Compra. |  |
| **Bicada** (Peck) | 1 | Ataque | Cause 2 de dano 3 (4) vezes. |  |
| **Ciência Profana** (Mad Science) | 1 | Ataque | Cause 12 de dano. | ganha Inata |
| **Distração** (Distraction) | 1 (0) | Técnica | *Exaurir.* Adicione uma Técnica aleatória na sua Mão. Ela não tem custo neste turno. |  |
| **Dupla Empunhadura** (Dual Wield) | 1 | Técnica | Escolha uma carta de Ataque ou Poder. Adicione uma cópia desta carta na sua Mão. | melhorada: Escolha uma carta de Ataque ou Poder. Adicione 2 cópias desta carta na sua Mão. |
| **Empilhar** (Stack) | 1 | Técnica | Receba Proteção equivalente à quantidade de cartas na sua Pilha de Descarte. | melhorada: Receba Proteção equivalente à quantidade de cartas na sua Pilha de Descarte +3. |
| **Escudo Poderoso** (Mighty Shield) | 1 | Técnica | Receba 20 (25) de Proteção. Adicione 3 Desorientação na sua Pilha de Compra. |  |
| **Estrepes** (Caltrops) | 1 | Poder | Sempre que você for atacado, cause 3 (5) de dano em retaliação. |  |
| **Exterminar** (Exterminate) | 1 | Ataque | Cause 3 (4) de dano a TODOS os inimigos 4 vezes. |  |
| **Olá Mundo** (Hello World) | 1 | Poder | No início do seu turno, adicione uma carta Comum aleatória na sua Mão. | ganha Inata |
| **Rasgar e Retalhar** (Rip and Tear) | 1 | Ataque | Cause 7 (9) de dano a um inimigo aleatório duas vezes. |  |
| **Rebote** (Rebound) | 1 | Ataque | Cause 9 (12) de dano. Coloque a próxima carta que você jogar neste turno no topo da sua Pilha de Compra. |  |
| **Vantagem Estratégica** (Outmaneuver) | 1 | Técnica | No próximo turno, receba 2 (3)⚡. |  |
| **Entrincheirar** (Entrench) | 2 (1) | Técnica | Dobre a sua Proteção. |  |
| **Metamorfose** (Metamorphosis) | 2 | Técnica | *Exaurir.* Adicione 3 (5) Ataques aleatórios na sua Pilha de Compra. Eles não possuem custo neste combate. |  |
| **Resistência Tórica** (Toric Toughness) | 2 | Técnica | Receba 5 (7) de Proteção. Receba 5 (7) de Proteção no início dos próximos 2 turnos. |  |

### Fichas (geradas em combate) (39)

#### Ficha (34)

| Carta | Custo | Tipo | Efeito | Melhoria |
|---|---|---|---|---|
| **A Carruagem** (The Chariot) | 0 | Ataque | *Exaurir.* Cause 25 (30) de dano a TODOS os inimigos. |  |
| **A Estrela** (The Star) | 0 | Técnica | *Exaurir.* No próximo turno, receba 3 (4)⚡ e compre 3 (4) cartas. |  |
| **A Imperatriz** (The Empress) | 0 | Técnica | *Exaurir.* Aplique 3 (4) de Fraqueza. Aplique 3 (4) de Vulnerável. |  |
| **A Lua** (The Moon) | 0 | Técnica | *Exaurir.* Preencha a sua Mão com Lâminas. | melhorada: Preencha a sua Mão com Lâminas+. |
| **A Roda da Fortuna** (Wheel of Fortune) | 0 | Técnica | *Exaurir.* Descarte a sua Mão. Compre 7 (9) cartas. |  |
| **A Sacerdotisa** (The High Priestess) | 0 | Técnica | *Exaurir, Manter.* Compre 4 (5) cartas. |  |
| **A Torre** (The Tower) | 0 | Ataque | *Exaurir.* Cause 1 (2) de dano por cada andar alcançado. |  |
| **Alegria** (Joy) | 0 | Técnica | *Exaurir.* Receba 1 (2)⚡. Compre 1 carta. |  |
| **Alma** (Soul) | 0 | Técnica | *Exaurir.* Compre 2 (3) cartas. |  |
| **Bombardeio de Lacaio** (Minion Dive Bomb) | 0 | Ataque | *Exaurir.* Cause 11 (13) de dano. |  |
| **Combustível** (Fuel) | 0 | Técnica | *Exaurir.* Receba 1 (2)⚡. |  |
| **Força** (Strength) | 0 | Técnica | *Exaurir.* Receba 4 (5) de Força. |  |
| **Golpe de Lacaio** (Minion Strike) | 0 | Ataque | *Exaurir.* Cause 6 (9) de dano. Compre 1 carta. |  |
| **Justiça** (Justice) | 0 | Ataque | *Exaurir.* Cause 30 (35) de dano. |  |
| **Luminescência** (Luminesce) | 0 | Técnica | *Exaurir, Manter.* Receba 2 (3)⚡. |  |
| **Lâmina** (Shiv) | 0 | Ataque | *Exaurir.* Cause 4 (6) de dano. |  |
| **Morte** (Death) | 0 | Técnica | *Exaurir.* Aplique 66 (81) de Ruína. |  |
| **O Diabo** (The Devil) | 0 | Técnica | *Exaurir.* Exaure a sua Mão. Jogue a carta do topo da sua Pilha de Compra por cada carta Exaurida desta forma. | melhorada: Exaure a sua Mão. Aprimore e jogue a carta do topo da sua Pilha de Compra por cada carta Exaurida desta forma. |
| **O Disparo** (The Shot) | 0 | Ataque | *Exaurir.* Dispare uma Flecha para causar 20 (25) de dano. |  |
| **O Enforcado** (The Hanged Man) | 0 | Técnica | *Exaurir.* Perca 6 (3) PV. Realize um turno extra após este turno. |  |
| **O Eremita** (The Hermit) | 0 | Técnica | *Exaurir.* Descarte uma carta. Compre 3 (4) cartas. Maldições descartadas são Exauridas. |  |
| **O Hierofante** (The Hierophant) | 0 | Técnica | *Exaurir.* Adicione 3 (4) cartas Incolores aleatórias na sua Mão. |  |
| **O Imperador** (The Emperor) | 0 | Técnica | *Exaurir.* Receba 3 (4)⚡. |  |
| **O Louco** (The Fool) | 0 | Técnica | *Exaurir.* Jogue 2 (3) cartas aleatórias da sua Mão. |  |
| **O Mago** (The Magician) | 0 | Técnica | *Exaurir.* Receba 3 (4) Espaços de Orbe. Canalize 3 (4) Orbes aleatórias. |  |
| **O Mundo** (The World) | 0 | Técnica | *Exaurir.* Coloque 5 (7) cartas aleatórias da sua Pilha de Descarte na sua Mão. |  |
| **O Sol** (The Sun) | 0 | Técnica | *Exaurir.* Compre 2 (3) cartas. Receba 2 (3)⚡. Adicione 2 Fuligens na sua Pilha de Compra. |  |
| **Os Enamorados** (The Lovers) | 0 | Técnica | *Exaurir.* Preencha a sua Mão com cartas aleatórias de outros personagens. | melhorada: Preencha a sua Mão com cartas aprimoradas aleatórias de outros personagens. |
| **Sacrifício de Lacaio** (Minion Sacrifice) | 0 | Técnica | *Exaurir.* Receba 7 (10) de Proteção. |  |
| **Sentença** (Judgement) | 0 | Técnica | *Exaurir.* Se o inimigo possuir 30 (40) PV ou menos, reduza seus PV a 0. |  |
| **Temperança** (Temperance) | 0 | Técnica | *Exaurir.* Receba 20 (25) de Proteção. |  |
| **Varredura Ocular** (Sweeping Gaze) | 0 | Ataque | *Exaurir, Etérea.* Ostheo causa 10 (15) de dano a um inimigo aleatório. |  |
| **Rocha Gigantesca** (Giant Rock) | 1 | Ataque | Cause 20 (24) de dano. |  |
| **Espada Soberana** (Sovereign Blade) | 2 (1) | Ataque | *Manter.* Cause 10 de dano. |  |

#### Condição (5)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Amnésia** (Amnesia) | — | Condição | Neste turno, compre 2 a menos e perca 1⚡. |
| **Apodrecimento Mental** (Mind Rot) | — | Condição | Compre 1 carta a menos em cada turno. |
| **Desintegração** (Disintegration) | — | Condição | No final do seu turno, sofra 6 de dano. |
| **Esmorecer** (Waste Away) | — | Condição | Receba 1⚡ a menos por turno. |
| **Preguiça** (Sloth) | — | Condição | Você não pode jogar mais que 3 cartas a cada turno. |

### Condições (Status) (13)

#### Condição (13)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Escombros** (Debris) | 1 | Condição | *Exaurir.*  |
| **Fuga Frenética** (Frantic Escape) | 1 | Condição | Afaste-se. Aumenta Fosso Arenoso em 1. Aumenta o custo desta carta em 1. |
| **Gosma** (Slimed) | 1 | Condição | *Exaurir.* Compre 1 carta. |
| **Instigar** (Beckon) | 1 | Condição | No final do seu turno, se esta carta estiver na sua Mão, perca 6 PV. |
| **Toxina** (Toxic) | 1 | Condição | *Exaurir.* No final do seu turno, se esta carta estiver na sua Mão, sofra 5 de dano. |
| **Definhar** (Wither) | — | Condição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, sofra 3 (6) de dano. |
| **Desorientação** (Dazed) | — | Condição | *Etérea, Injogável.*  |
| **Ferimento** (Wound) | — | Condição | *Injogável.*  |
| **Fuligem** (Soot) | — | Condição | *Injogável.*  |
| **Infestação** (Infection) | — | Condição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, sofra 3 de dano. |
| **Queimadura** (Burn) | — | Condição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, sofra 2 de dano. |
| **Tristeza** (Sadness) | — | Condição | *Manter, Injogável.*  |
| **Vácuo** (Void) | — | Condição | *Etérea, Injogável.* Sempre que você comprar esta carta, perca 1⚡. |

### Maldições (18)

#### Maldição (18)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Mente Fúngica** (Spore Mind) | 1 | Maldição | *Exaurir.*  |
| **Fascínio** (Enthralled) | 2 | Maldição | *Perpétua.* Se esta carta estiver na sua Mão, ela deve ser jogada antes de outras cartas. |
| **Arrependimento** (Regret) | — | Maldição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, perca 1 PV por cada carta na sua Mão. |
| **Azar** (Bad Luck) | — | Maldição | *Injogável, Perpétua.* No final do seu turno, se esta carta estiver na sua Mão, perca 13 PV. |
| **Culpa** (Guilty) | — | Maldição | *Injogável.* É removida do seu Baralho após 5 combates. |
| **Deselegância** (Clumsy) | — | Maldição | *Etérea, Injogável.*  |
| **Deterioração** (Decay) | — | Maldição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, sofra 2 de dano. |
| **Dívida** (Debt) | — | Maldição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, perca 10 de Ouro. |
| **Dúvida** (Doubt) | — | Maldição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, receba 1 de Fraqueza. |
| **Futilidade** (Folly) | — | Maldição | *Inata, Etérea, Injogável, Perpétua.*  |
| **Ganância** (Greed) | — | Maldição | *Injogável, Perpétua.*  |
| **Insônia** (Poor Sleep) | — | Maldição | *Manter, Injogável.*  |
| **Lesão** (Injury) | — | Maldição | *Injogável.*  |
| **Maldição do Sino** (Curse of the Bell) | — | Maldição | *Injogável, Perpétua.*  |
| **Neutralização** (Normality) | — | Maldição | *Injogável.* Você não pode jogar mais que 3 cartas neste turno. |
| **Ruína do Ascendente** (Ascender's Bane) | — | Maldição | *Etérea, Injogável, Perpétua.*  |
| **Torção** (Writhe) | — | Maldição | *Inata, Injogável.*  |
| **Vergonha** (Shame) | — | Maldição | *Injogável.* No final do seu turno, se esta carta estiver na sua Mão, receba 1 de Frágil. |

### Missões (4)

#### Missão (4)

| Carta | Custo | Tipo | Efeito |
|---|---|---|---|
| **Chave Lamparina** (Lantern Key) | — | Missão | *Injogável.* Desbloqueia um evento especial no próximo Ato. |
| **Mapa de Espólios** (Spoils Map) | — | Missão | *Injogável.* Marca um local contendo 600 de Ouro adicional no próximo Ato. |
| **Ovo de Avestriz Alfa** (Byrdonis Egg) | — | Missão | *Injogável.* Pode ser chocado em um Local de Descanso. |
| **Radiestesia** (Dowsing) | — | Missão | *Injogável.* Após entrar em mais 4 salas com ?, se transforma em Abundância. |

---
Fonte: arquivos do jogo extraídos pelo projeto aberto Spire Codex (github.com/ptrlrd/spire-codex). Valores de jogo em Early Access mudam a cada patch.
