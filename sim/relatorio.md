# Relatório do simulador

Gerado por `npm run sim` em 2026-12-05. Bot guloso de uma jogada (sim/bot.ts), com o patuá da Portela.
Total de semanas simuladas: 18451. Tempo: 9.2 s. Comunidade máxima: 75.

## A. Cada desafio com o baralho inicial e Comunidade cheia (300 semanas cada)

| Desafio | Tipo | Problema | Prazo | Vitórias | Derrota por prazo | Turnos | Comunidade perdida (% do máximo) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ensaio de Rua Desafinado | Comum | 46 | 5 | 100% | 0% | 3.2 | 9.7 (13%) |
| Fornecedor Atrasou o Ferro | Comum | 52 | 5 | 100% | 0% | 3.7 | 11.0 (15%) |
| Briga na Ala das Passistas | Comum | 42 | 4 | 100% | 0% | 3.0 | 7.4 (10%) |
| Chuva no Ensaio de Quadra | Comum | 44 | 5 | 100% | 0% | 3.1 | 5.6 (7%) |
| Costureiras Sobrecarregadas | Comum | 52 | 5 | 100% | 0% | 3.6 | 12.1 (16%) |
| Fiscalização da Prefeitura | Comum | 48 | 4 | 100% | 0% | 3.4 | 12.2 (16%) |
| Intérprete Rouco | Comum | 40 | 4 | 100% | 0% | 3.0 | 10.4 (14%) |
| Casal Desencontrado | Comum | 44 | 5 | 100% | 0% | 3.1 | 7.9 (11%) |
| Incêndio no Barracão | Crise | 84 | 6 | 98% | 2% | 5.4 | 28.3 (38%) |
| Debandada da Bateria | Crise | 82 | 6 | 100% | 0% | 5.0 | 25.1 (33%) |

## B. Temporadas de treino (500 temporadas, limite de 15 semanas)

- Semanas sobrevividas em média: 12.2
- Chegaram à semana 5: 99% · semana 10: 77% · completaram as 15: 52%
- Demitidos antes da semana 16: 48%
- Comunidade perdida por semana jogada: 9.8 (13% do máximo)
- Semanas perdidas por estourar o prazo: 1%

## C. Impacto de cada carta no baralho inicial

Cada carta somada ao baralho inicial, 400 semanas comuns, mesmas sementes da linha de base
(linha de base: 9.8 de Comunidade perdida e 3.27 turnos por semana, 100% de vitórias).
Régua da análise do StS2: entre os 10% piores e os 10% melhores, de −1,1 a +0,7 de HP por luta; uma rara forte mexe de 1 a 3.
Negativo em Comunidade é bom (perde menos).

| Carta | Raridade | Δ Comunidade perdida | Δ Turnos | Δ Vitórias | Leitura |
| --- | --- | --- | --- | --- | --- |
| Padrinho Generoso | Incomum | −3.9 | −0.12 | 0 pp | ajuda |
| Hora Extra Paga | Comum | −3.1 | −0.44 | 0 pp | ajuda |
| Feijoada na Quadra | Rara | −2.0 | +0.15 | 0 pp | ajuda |
| Virada de Caixa | Comum | −1.9 | −0.15 | 0 pp | ajuda |
| Ferragem Reaproveitada | Comum | −1.4 | +0.12 | 0 pp | ajuda |
| Oferenda | Comum | −1.2 | −0.08 | 0 pp | ajuda |
| Segura a Evolução | Comum | −1.2 | +0.34 | −1 pp | ajuda |
| Grito de Guerra | Comum | −1.1 | −0.18 | 0 pp | ajuda |
| Velha Guarda | Rara | −0.6 | −0.12 | 0 pp | ajuda |
| Ritmo no Sangue | Rara | −0.5 | −0.08 | 0 pp | ajuda |
| Bênção das Baianas | Comum | −0.5 | −0.10 | 0 pp | ajuda |
| Cafezinho no Barracão | Incomum | −0.4 | +0.10 | −0 pp | ajuda |
| Ensaio Extra | Incomum | −0.4 | +0.10 | −0 pp | ajuda |
| Reunião de Diretoria | Comum | −0.4 | +0.11 | −1 pp | ajuda |
| Bossa do Surdo | Comum | −0.3 | −0.04 | 0 pp | ajuda |
| Chamada da Bateria | Incomum | −0.3 | +0.08 | 0 pp | ajuda |
| Tamborim Afiado | Comum | −0.3 | −0.01 | 0 pp | ajuda |
| Cordão de Isolamento | Incomum | −0.3 | +0.23 | 0 pp | ajuda |
| Escultor de Isopor | Comum | −0.2 | +0.04 | 0 pp | enchimento? |
| Esquenta | Incomum | −0.2 | −0.06 | 0 pp | enchimento? |
| Refrão que Explode | Incomum | +0.0 | +0.04 | −0 pp | enchimento? |
| Força dos Orixás | Incomum | +0.0 | −0.09 | 0 pp | enchimento? |
| Abre-Alas | Incomum | +0.0 | −0.10 | 0 pp | enchimento? |
| Barracão a Todo Vapor | Rara | +0.2 | −0.08 | 0 pp | atrapalha |
