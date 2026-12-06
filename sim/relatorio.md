# Relatório do simulador

Gerado por `npm run sim` em 2026-12-06. Bot guloso de uma jogada (sim/bot.ts), com o patuá da Portela.
Total de semanas simuladas: 84611. Tempo: 270.4 s. Comunidade máxima: 60.

## A. Cada desafio com o baralho inicial e Comunidade cheia (300 semanas cada)

| Desafio | Tipo | Problema | Prazo | Vitórias | Derrota por prazo | Turnos | Comunidade perdida (% do máximo) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ensaio de Rua Desafinado | Comum | 46 | 5 | 100% | 0% | 2.8 | 7.1 (12%) |
| Fornecedor Atrasou o Ferro | Comum | 52 | 5 | 100% | 0% | 3.0 | 6.9 (12%) |
| Briga na Ala das Passistas | Comum | 42 | 4 | 100% | 0% | 2.5 | 5.9 (10%) |
| Chuva no Ensaio de Quadra | Comum | 44 | 5 | 100% | 0% | 2.5 | 1.6 (3%) |
| Costureiras Sobrecarregadas | Comum | 52 | 5 | 100% | 0% | 3.0 | 6.9 (11%) |
| Fiscalização da Prefeitura | Comum | 48 | 4 | 100% | 0% | 3.0 | 9.9 (17%) |
| Intérprete Rouco | Comum | 40 | 4 | 100% | 0% | 2.3 | 4.7 (8%) |
| Casal Desencontrado | Comum | 44 | 5 | 100% | 0% | 2.6 | 5.3 (9%) |
| Incêndio no Barracão | Crise | 84 | 6 | 100% | 0% | 4.2 | 26.3 (44%) |
| Debandada da Bateria | Crise | 82 | 6 | 100% | 0% | 4.0 | 26.8 (45%) |
| Final da Disputa de Samba | Chefe | 170 | 7 | 41% | 23% | 7.0 | 53.6 (89%) |

## B. Ato 1 inteiro com mapa (500 atos por carnavalesco)

O bot foge de crise com pouca Comunidade, descansa quando está abaixo de 75%, escolhe eventos pelo saldo e compra no máximo uma carta por visita aos Fornecedores.

| Carnavalesco | Chegou à final | Venceu a final (de quem chegou) | Demitido no caminho | Comunidade antes da final | Comunidade perdida por semana | Preparo total | Caixa no fim | Cartas no baralho |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Carnavalesco de enredo afro | 90% | 65% | 39% | 70% | 13.4 | 120 | R$ 365 mil | 15.6 |
| Carnavalesco de barracão | 88% | 54% | 46% | 71% | 13.4 | 114 | R$ 343 mil | 15.5 |

### Quanto cada carta resolve quando é jogada (dentro do ato, com Axé, Cadência e Material)

Cartas jogadas pelo menos 300 vezes, ordenadas por Resolução média por jogada. Versão das regras: padrão.

| Carta | Jogadas | Resolve por jogada | Energia por jogada | Resolve por energia |
| --- | --- | --- | --- | --- |
| Riscado do Carnavalesco | 1877 | 23.2 | 2.02 | 11.5 |
| Hora Extra Paga | 589 | 10.6 | 0.00 | custo 0 |
| Paradinha | 6351 | 8.0 | 1.00 | 8.0 |
| Ensaio de Quadra | 16887 | 7.6 | 1.00 | 7.6 |
| Enredo de Raiz | 3637 | 7.1 | 1.00 | 7.1 |
| Grito de Guerra | 578 | 6.8 | 1.05 | 6.4 |
| Bossa do Surdo | 629 | 6.7 | 1.00 | 6.7 |
| Virada do Refrão | 628 | 6.3 | 1.04 | 6.0 |
| Puxa a Ala | 6510 | 5.8 | 1.00 | 5.8 |
| Tamborim Afiado | 470 | 5.6 | 1.00 | 5.6 |
| Atabaque | 2408 | 5.5 | 0.00 | custo 0 |
| Agogô | 644 | 5.5 | 1.00 | 5.5 |
| Virada de Caixa | 725 | 5.3 | 0.00 | custo 0 |
| Repique | 684 | 4.8 | 0.00 | custo 0 |

## C. Impacto de cada carta no baralho inicial

Cada carta somada ao baralho inicial, 400 semanas comuns, mesmas sementes da linha de base
(linha de base: 6.1 de Comunidade perdida e 2.70 turnos por semana, 100% de vitórias).
Régua da análise do StS2: entre os 10% piores e os 10% melhores, de −1,1 a +0,7 de HP por luta; uma rara forte mexe de 1 a 3.
Negativo em Comunidade é bom (perde menos).

| Carta | Raridade | Δ Comunidade perdida | Δ Turnos | Δ Vitórias | Leitura |
| --- | --- | --- | --- | --- | --- |
| Padrinho Generoso | Incomum | −2.9 | −0.08 | 0 pp | ajuda |
| Feijoada na Quadra | Rara | −2.2 | +0.11 | 0 pp | ajuda |
| Hora Extra Paga | Comum | −1.8 | −0.40 | 0 pp | ajuda |
| Adiantamento | Comum | −1.7 | +0.03 | 0 pp | ajuda |
| Cafezinho no Barracão | Incomum | −1.3 | +0.05 | 0 pp | ajuda |
| Puxada de Arquibancada | Comum | −1.3 | +0.16 | 0 pp | ajuda |
| Virada de Caixa | Comum | −1.0 | −0.13 | 0 pp | ajuda |
| Toque de Atabaque | Incomum | −1.0 | −0.44 | 0 pp | ajuda |
| Oferenda | Comum | −0.7 | −0.05 | 0 pp | ajuda |
| Samba no Pé | Comum | −0.6 | +0.01 | 0 pp | ajuda |
| Repique | Comum | −0.5 | −0.21 | 0 pp | ajuda |
| Segura a Evolução | Comum | −0.4 | +0.12 | 0 pp | ajuda |
| Ferragem Reaproveitada | Comum | −0.3 | +0.11 | 0 pp | ajuda |
| Gerador do Barracão | Rara | −0.3 | +0.11 | 0 pp | ajuda |
| Coro da Comunidade | Incomum | −0.3 | +0.11 | 0 pp | ajuda |
| Arrastão | Rara | −0.3 | +0.09 | 0 pp | ajuda |
| Agogô | Comum | −0.2 | −0.19 | 0 pp | enchimento? |
| Chamada da Bateria | Incomum | −0.2 | +0.10 | 0 pp | enchimento? |
| Escala de Plantão | Rara | −0.1 | +0.10 | 0 pp | enchimento? |
| Escultor de Isopor | Comum | −0.1 | +0.10 | 0 pp | enchimento? |
| Grito de Guerra | Comum | +0.0 | −0.10 | 0 pp | enchimento? |
| Refrão que Explode | Incomum | +0.1 | +0.15 | 0 pp | enchimento? |
| Abre-Alas | Incomum | +0.2 | +0.03 | 0 pp | enchimento? |
| Virada do Refrão | Comum | +0.2 | +0.10 | 0 pp | enchimento? |
| Reunião de Diretoria | Comum | +0.3 | +0.11 | 0 pp | atrapalha |
| Força dos Orixás | Incomum | +0.3 | −0.05 | 0 pp | atrapalha |
| Bênção das Baianas | Comum | +0.4 | +0.02 | 0 pp | atrapalha |
| Ritmo no Sangue | Rara | +0.4 | −0.00 | 0 pp | atrapalha |
| Bossa do Surdo | Comum | +0.5 | +0.02 | 0 pp | atrapalha |
| Cordão de Isolamento | Incomum | +0.5 | +0.28 | 0 pp | atrapalha |
| Tamborim Afiado | Comum | +0.7 | +0.05 | 0 pp | atrapalha |
| Velha Guarda | Rara | +0.7 | +0.09 | 0 pp | atrapalha |
| Esquenta | Incomum | +1.0 | +0.17 | 0 pp | atrapalha |
| Ensaio Extra | Incomum | +1.1 | −0.46 | 0 pp | atrapalha |
| Virada de Madrugada | Comum | +1.2 | −0.07 | 0 pp | atrapalha |
| Barracão a Todo Vapor | Rara | +1.7 | +0.31 | 0 pp | atrapalha |

## D. As sinergias conversam?

Base: só as 7 cartas de identidade da Portela, 200 semanas (comuns e crises) por medida, mesmas sementes.
Sinergia = quanto de Comunidade a combinação poupa **além** da soma do que cada carta poupa sozinha.
Positivo = as cartas se ajudam. Perto de zero = só somam. Negativo = atrapalham uma à outra.
O bot joga uma carta de cada vez sem planejar o turno inteiro, então ele subestima combos que pedem preparo (como juntar Material antes do Riscado).

### Sinergia média entre famílias (Comunidade poupada por semana)

| | Bateria (Cadência) | Canto (Empolgação) | Axé | Barracão (Material) |
| --- | --- | --- | --- | --- |
| Bateria (Cadência) | +0.34 | −0.04 | +0.43 | +0.06 |
| Canto (Empolgação) | −0.04 | −0.32 | +0.27 | −0.29 |
| Axé | +0.43 | +0.27 | +0.26 | +0.46 |
| Barracão (Material) | +0.06 | −0.29 | +0.46 | −0.19 |

A diagonal mede se a família conversa com ela mesma. Fora da diagonal, se as famílias se misturam bem.

### A família inteira junta contra a soma das cartas sozinhas

| Família | Cartas | Efeito do conjunto | Soma das cartas sozinhas | Sinergia |
| --- | --- | --- | --- | --- |
| Bateria (Cadência) | 8 | −1.1 | +3.8 | +4.9 |
| Canto (Empolgação) | 8 | −1.3 | +0.0 | +1.3 |
| Axé | 4 | +1.8 | +2.7 | +0.9 |
| Barracão (Material) | 4 | +0.6 | +4.8 | +4.1 |

Os efeitos são em Comunidade perdida (negativo = perde menos). Sinergia positiva = o conjunto faz mais do que a soma.

### Os 8 pares que mais se ajudam

| Par | Sinergia |
| --- | --- |
| Ferragem Reaproveitada + Abre-Alas | +2.25 |
| Toque de Atabaque + Bênção das Baianas | +1.93 |
| Abre-Alas + Barracão a Todo Vapor | +1.66 |
| Bossa do Surdo + Toque de Atabaque | +1.38 |
| Ritmo no Sangue + Toque de Atabaque | +1.38 |
| Bossa do Surdo + Ritmo no Sangue | +1.22 |
| Agogô + Bênção das Baianas | +1.15 |
| Bênção das Baianas + Força dos Orixás | +1.12 |

### Os 5 pares que mais se atrapalham

| Par | Sinergia |
| --- | --- |
| Escultor de Isopor + Abre-Alas | −2.33 |
| Arrastão + Coro da Comunidade | −1.40 |
| Refrão que Explode + Coro da Comunidade | −1.40 |
| Refrão que Explode + Arrastão | −1.40 |
| Chamada da Bateria + Arrastão | −1.26 |
