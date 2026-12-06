# Carnaval Manager

Roguelike de cartas sobre comandar uma escola de samba. É uma mistura de Slay the Spire (cada semana é um combate), Football Manager (staff, mercado e a escolha da escola como dificuldade) e Europa Universalis 5 (pressão interna e histórias que surgem dos sistemas).

O documento de design completo está em [Carnaval Manager — Documento de Design](https://claude.ai/artifact/FAKZ27SSwHiw7xsefi6pHZ).

## Estado atual: fase 1, combate semanal

Uma escola fixa (Portela), 30 cartas, 8 desafios comuns e 2 crises, jogados em sequência no modo treino:

- cada semana é um combate com energia, mão de 5 cartas, Problema a zerar e prazo em turnos;
- o desafio mostra a intenção do próximo turno (estrago, Cansaço, Pressão, reforço);
- a Comunidade é a vida da temporada. Se chegar a zero, o presidente é demitido;
- vencer dá Preparo nos quesitos do desafio, dinheiro e 1 de 3 cartas (com pity timer de raras);
- a cada 4 semanas aparece a opção de Folga.

## Jogar sem instalar nada

A versão publicada roda direto no navegador: [Carnaval Manager](https://claude.ai/artifact/NoK1F5TNej4zafmoQpGdzU).

`npm run build:web` gera `dist/index.html`, o jogo inteiro num único arquivo que abre com dois cliques, sem servidor.

## Como rodar para desenvolver

```bash
npm install
npm run dev      # jogo em http://localhost:3000
npm test         # testes da engine (Vitest)
npm run sim      # simulador sem tela; gera sim/relatorio.md
```

Atalhos na semana: teclas 1 a 9 jogam a carta da posição, E encerra o turno.

## Estrutura

| Pasta | O que tem |
| --- | --- |
| `src/engine/` | Regras do jogo em TypeScript puro, sem React. RNG com semente, estado imutável. |
| `src/content/` | Cartas, desafios e escolas como dados. |
| `src/ui/` | Telas em React (Next.js + Tailwind). Só leem o estado e despacham ações. |
| `sim/` | Bot e simulador para balanceamento. |
| `src/data/` | Base das 84 escolas (prestígio e histórico) e cores, para as próximas fases. |
| `docs/referencias/` | Material de consulta para o design, como a lista de todas as cartas do Slay the Spire 2. Não é usado pelo jogo. |
| `legacy/` | Código da versão anterior, guardado como referência. Não compila nem é usado. |

## Próximas fases

1. ~~Combate semanal~~
2. Um ato completo: mapa com bifurcações, Fornecedores, Folga, eventos e o chefe do Ato 1.
3. Desfile e apuração como chefe final.
4. Entressafra: mercado de staff com cartas, enredo, 12 escolas do Grupo Especial.
5. Todas as divisões, acesso e rebaixamento.
6. Camada interna: grupos da escola e situações de vários anos.
