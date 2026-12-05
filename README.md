# Carnaval Manager

Roguelike de cartas sobre comandar uma escola de samba. É uma mistura de Slay the Spire (cada semana é um combate), Football Manager (staff, mercado e a escolha da escola como dificuldade) e Europa Universalis 5 (pressão interna e histórias que surgem dos sistemas).

O documento de design completo está em [Carnaval Manager — Documento de Design](https://claude.ai/artifact/FAKZ27SSwHiw7xsefi6pHZ).

## Estado atual: fase 2, o Ato 1 completo

A Portela joga o Ato 1 inteiro, da primeira semana até a final do samba:

- **Staff e sinergias:** a bateria traz Cadência, o intérprete traz Empolgação e o carnavalesco, escolhido no início, traz Axé (enredo afro) ou Material (barracão). As recompensas só oferecem cartas dessas famílias e das neutras.
- **Mapa:** 10 semanas com bifurcações, no estilo do StS. Os nós são semana comum, crise, evento, patrocínio, fornecedores e folga, e a final do samba é o chefe.
- **Semana:** é um combate com energia, mão de 5 cartas, um Problema a zerar e um prazo em turnos. A intenção do desafio fica sempre visível.
- **Patuás:** a Portela começa com o Velha Guarda Show, que dá Axé. Os patuás de temporada saem nas crises, no patrocínio, nos eventos e nos fornecedores.
- **Eventos:** são 7. Vários trocam Comunidade por dinheiro.
- **Fornecedores:** vendem cartas e patuás e dispensam cartas, com preço que sobe a cada dispensa.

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
| `legacy/` | Código da versão anterior, guardado como referência. Não compila nem é usado. |

## Próximas fases

1. ~~Combate semanal~~
2. ~~Um ato completo: mapa com bifurcações, Fornecedores, Folga, eventos e o chefe do Ato 1.~~
3. Desfile e apuração como chefe final.
4. Entressafra: mercado de staff com cartas, enredo, 12 escolas do Grupo Especial.
5. Todas as divisões, acesso e rebaixamento.
6. Camada interna: grupos da escola e situações de vários anos.
