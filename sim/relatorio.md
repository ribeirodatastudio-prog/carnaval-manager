# Relatório do simulador

Gerado por `npm run sim` em 2026-12-05. Bot guloso de uma jogada (sim/bot.ts), com o patuá da Portela.
Total de semanas simuladas: 20282. Tempo: 11.2 s. Comunidade máxima: 75.

## A. Cada desafio com o baralho inicial e Comunidade cheia (300 semanas cada)

| Desafio | Tipo | Problema | Prazo | Vitórias | Derrota por prazo | Turnos | Comunidade perdida (% do máximo) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ensaio de Rua Desafinado | Comum | 46 | 5 | 100% | 0% | 3.0 | 7.8 (10%) |
| Fornecedor Atrasou o Ferro | Comum | 52 | 5 | 100% | 0% | 3.0 | 7.0 (9%) |
| Briga na Ala das Passistas | Comum | 42 | 4 | 100% | 0% | 2.7 | 6.0 (8%) |
| Chuva no Ensaio de Quadra | Comum | 44 | 5 | 100% | 0% | 2.7 | 2.5 (3%) |
| Costureiras Sobrecarregadas | Comum | 52 | 5 | 100% | 0% | 3.0 | 7.3 (10%) |
| Fiscalização da Prefeitura | Comum | 48 | 4 | 100% | 0% | 3.0 | 10.1 (14%) |
| Intérprete Rouco | Comum | 40 | 4 | 100% | 0% | 2.5 | 6.5 (9%) |
| Casal Desencontrado | Comum | 44 | 5 | 100% | 0% | 2.8 | 6.3 (8%) |
| Incêndio no Barracão | Crise | 84 | 6 | 100% | 0% | 4.3 | 20.6 (27%) |
| Debandada da Bateria | Crise | 82 | 6 | 100% | 0% | 4.1 | 20.8 (28%) |
| Final da Disputa de Samba | Chefe | 140 | 7 | 95% | 5% | 6.7 | 41.6 (55%) |

## B. Ato 1 inteiro com mapa (500 atos por carnavalesco)

O bot foge de crise com pouca Comunidade, descansa quando está abaixo de 75%, escolhe eventos pelo saldo e compra no máximo uma carta por visita aos Fornecedores.

| Carnavalesco | Chegou à final | Venceu a final (de quem chegou) | Demitido no caminho | Comunidade antes da final | Comunidade perdida por semana | Preparo total | Caixa no fim | Cartas no baralho |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Carnavalesco de enredo afro | 100% | 85% | 2% | 85% | 12.5 | 145 | R$ 381 mil | 15.8 |
| Carnavalesco de barracão | 98% | 64% | 16% | 80% | 15.8 | 124 | R$ 350 mil | 15.6 |

## C. Impacto de cada carta no baralho inicial

Cada carta somada ao baralho inicial, 400 semanas comuns, mesmas sementes da linha de base
(linha de base: 6.7 de Comunidade perdida e 2.86 turnos por semana, 100% de vitórias).
Régua da análise do StS2: entre os 10% piores e os 10% melhores, de −1,1 a +0,7 de HP por luta; uma rara forte mexe de 1 a 3.
Negativo em Comunidade é bom (perde menos).

| Carta | Raridade | Δ Comunidade perdida | Δ Turnos | Δ Vitórias | Leitura |
| --- | --- | --- | --- | --- | --- |
| Padrinho Generoso | Incomum | −3.0 | −0.07 | 0 pp | ajuda |
| Hora Extra Paga | Comum | −1.9 | −0.44 | 0 pp | ajuda |
| Virada de Caixa | Comum | −1.1 | −0.18 | 0 pp | ajuda |
| Segura a Evolução | Comum | −1.1 | +0.18 | −0 pp | ajuda |
| Ferragem Reaproveitada | Comum | −0.8 | +0.30 | 0 pp | ajuda |
| Feijoada na Quadra | Rara | −0.8 | +0.09 | 0 pp | ajuda |
| Oferenda | Comum | −0.6 | +0.01 | 0 pp | ajuda |
| Cafezinho no Barracão | Incomum | −0.3 | +0.08 | 0 pp | ajuda |
| Ensaio Extra | Incomum | −0.3 | +0.08 | 0 pp | ajuda |
| Escala de Plantão | Rara | −0.3 | +0.08 | 0 pp | ajuda |
| Gerador do Barracão | Rara | −0.3 | +0.08 | 0 pp | ajuda |
| Virada de Madrugada | Comum | −0.3 | +0.08 | 0 pp | ajuda |
| Adiantamento | Comum | −0.3 | +0.08 | 0 pp | ajuda |
| Reunião de Diretoria | Comum | −0.3 | +0.08 | 0 pp | ajuda |
| Grito de Guerra | Comum | −0.2 | −0.09 | 0 pp | enchimento? |
| Chamada da Bateria | Incomum | 0.0 | +0.06 | 0 pp | enchimento? |
| Refrão que Explode | Incomum | +0.0 | +0.09 | 0 pp | enchimento? |
| Tamborim Afiado | Comum | +0.3 | +0.02 | 0 pp | atrapalha |
| Cordão de Isolamento | Incomum | +0.4 | +0.22 | 0 pp | atrapalha |
| Ritmo no Sangue | Rara | +0.4 | −0.02 | 0 pp | atrapalha |
| Bossa do Surdo | Comum | +0.5 | +0.00 | 0 pp | atrapalha |
| Bênção das Baianas | Comum | +0.5 | +0.03 | 0 pp | atrapalha |
| Velha Guarda | Rara | +0.6 | +0.04 | 0 pp | atrapalha |
| Esquenta | Incomum | +0.8 | +0.13 | 0 pp | atrapalha |
| Força dos Orixás | Incomum | +1.0 | +0.00 | 0 pp | atrapalha |
| Escultor de Isopor | Comum | +1.3 | +0.17 | 0 pp | atrapalha |
| Abre-Alas | Incomum | +1.4 | +0.11 | 0 pp | atrapalha |
| Barracão a Todo Vapor | Rara | +1.6 | +0.25 | 0 pp | atrapalha |
