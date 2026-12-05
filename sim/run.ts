/**
 * Simulador sem interface. Uso: npm run sim [-- --semanas 300 --temporadas 500 --impacto 400]
 *
 * A. Cada desafio jogado várias vezes com o baralho inicial e Comunidade cheia.
 * B. Temporadas de treino com o bot escolhendo caminhos e recompensas (desgaste acumulado).
 * C. Impacto de cada carta: baralho inicial + a carta, contra o baralho inicial puro,
 *    nas mesmas sementes. Mesma régua da análise do StS2 (delta de dano e de turnos por luta).
 * Gera sim/relatorio.md. Os números são evidência para o design, não conclusão.
 */
import { writeFileSync } from 'node:fs';
import { CARTAS, POOL_RECOMPENSA } from '../src/content/cartas';
import { DESAFIOS, DESAFIOS_COMUNS } from '../src/content/desafios';
import { PORTELA } from '../src/content/escolas';
import { encerrarTurno, iniciarCombate, jogarCarta } from '../src/engine/combate';
import { escolher, inteiro, proximo, semente } from '../src/engine/rng';
import { acaoNaSemana, escolherOpcao, escolherRecompensa, novaTemporada, type TemporadaState } from '../src/engine/temporada';
import type { CombateState } from '../src/engine/tipos';
import { escolherJogada } from './bot';

const args = process.argv.slice(2);
const arg = (nome: string, padrao: number) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? Number(args[i + 1]) : padrao;
};
const SEMANAS_POR_DESAFIO = arg('semanas', 300);
const TEMPORADAS = arg('temporadas', 500);
const IMPACTO = arg('impacto', 400);
const LIMITE_SEMANAS = 15;

function jogarCombate(inicial: CombateState): CombateState {
  let s = inicial;
  let passos = 0;
  while (s.status === 'emCurso') {
    if (passos++ > 2000) throw new Error(`Combate travado em ${s.desafioId}`);
    const uid = escolherJogada(s);
    s = uid ? jogarCarta(s, uid) : encerrarTurno(s);
  }
  return s;
}

function semanaIsolada(desafioId: string, baralho: readonly string[], chave: string): CombateState {
  return jogarCombate(
    iniciarCombate({
      rng: semente(chave),
      desafioId,
      baralho,
      comunidade: PORTELA.comunidadeMax,
      comunidadeMax: PORTELA.comunidadeMax,
      caixa: PORTELA.caixaInicial,
      energiaMax: PORTELA.energiaMax,
      patuas: [PORTELA.patuaInicial],
    }),
  );
}

const pct = (n: number, d: number) => (d === 0 ? '–' : `${((100 * n) / d).toFixed(0)}%`);
const media = (xs: number[]) => (xs.length === 0 ? 0 : xs.reduce((a, b) => a + b, 0) / xs.length);
const sinal = (x: number, casas = 1) => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(casas)}`;
const t0 = Date.now();
let totalSemanas = 0;

// ---------------------------------------------------------------------------
// A. Semanas isoladas
// ---------------------------------------------------------------------------
const linhasA: string[] = [];
for (const d of Object.values(DESAFIOS)) {
  let vit = 0;
  let porPrazo = 0;
  const turnos: number[] = [];
  const perda: number[] = [];
  for (let i = 0; i < SEMANAS_POR_DESAFIO; i++) {
    const fim = semanaIsolada(d.id, PORTELA.baralhoInicial, `${d.id}-${i}`);
    totalSemanas++;
    if (fim.status === 'vitoria') vit++;
    if (fim.status === 'derrota') porPrazo++;
    turnos.push(fim.turno);
    perda.push(fim.comunidadeInicial - fim.comunidade);
  }
  linhasA.push(
    `| ${d.nome} | ${d.tipo} | ${d.problema} | ${d.prazo} | ${pct(vit, SEMANAS_POR_DESAFIO)} | ${pct(porPrazo, SEMANAS_POR_DESAFIO)} | ${media(turnos).toFixed(1)} | ${media(perda).toFixed(1)} (${pct(media(perda), PORTELA.comunidadeMax)}) |`,
  );
}

// ---------------------------------------------------------------------------
// B. Temporadas de treino
// ---------------------------------------------------------------------------
const semanasSobrevividas: number[] = [];
const perdaPorSemana: number[] = [];
let semanasPerdidasPorPrazo = 0;
let semanasJogadasB = 0;
let rngBot = semente('bot');

for (let r = 0; r < TEMPORADAS; r++) {
  let t: TemporadaState = novaTemporada(PORTELA, `temporada-${r}`);
  while (t.status !== 'demitido' && t.semana <= LIMITE_SEMANAS) {
    if (t.status === 'escolhendo') {
      const folga = t.opcoes.findIndex((o) => o.tipo === 'Folga');
      if (folga >= 0 && t.comunidade < t.comunidadeMax * 0.6) {
        t = escolherOpcao(t, folga);
      } else {
        const idx = t.opcoes.map((o, i) => (o.tipo === 'Desafio' ? i : -1)).filter((i) => i >= 0);
        const e = escolher(rngBot, idx);
        rngBot = e.rng;
        t = escolherOpcao(t, e.valor);
      }
    } else if (t.status === 'semana' && t.combate) {
      const uid = escolherJogada(t.combate);
      t = acaoNaSemana(t, uid ? { tipo: 'jogar', uid } : { tipo: 'encerrarTurno' });
      if (t.status !== 'semana') {
        totalSemanas++;
        semanasJogadasB++;
        const h = t.historico.at(-1)!;
        perdaPorSemana.push(h.comunidadePerdida);
        if (h.resultado === 'derrota') semanasPerdidasPorPrazo++;
      }
    } else if (t.status === 'recompensa' && t.recompensa) {
      const pular = proximo(rngBot);
      rngBot = pular.rng;
      let pick: string | null = null;
      if (pular.valor >= 0.2) {
        const i = inteiro(rngBot, 0, t.recompensa.cartas.length - 1);
        rngBot = i.rng;
        pick = t.recompensa.cartas[i.valor];
      }
      t = escolherRecompensa(t, pick);
    }
  }
  semanasSobrevividas.push(t.status === 'demitido' ? t.semana : LIMITE_SEMANAS + 1);
}
const chegou = (n: number) => semanasSobrevividas.filter((s) => s > n).length;
const demitidos = semanasSobrevividas.filter((s) => s <= LIMITE_SEMANAS).length;

// ---------------------------------------------------------------------------
// C. Impacto de cada carta (baralho inicial + carta vs. baralho inicial)
// ---------------------------------------------------------------------------
function medir(baralho: readonly string[]) {
  const perda: number[] = [];
  const turnos: number[] = [];
  let vit = 0;
  for (let i = 0; i < IMPACTO; i++) {
    const d = DESAFIOS_COMUNS[i % DESAFIOS_COMUNS.length];
    const fim = semanaIsolada(d.id, baralho, `impacto-${i}`);
    totalSemanas++;
    perda.push(fim.comunidadeInicial - fim.comunidade);
    turnos.push(fim.turno);
    if (fim.status === 'vitoria') vit++;
  }
  return { perda: media(perda), turnos: media(turnos), vitoria: vit / IMPACTO };
}
const base = medir(PORTELA.baralhoInicial);
const impactos = POOL_RECOMPENSA.map((c) => {
  const m = medir([...PORTELA.baralhoInicial, c.id]);
  return { c, dPerda: m.perda - base.perda, dTurnos: m.turnos - base.turnos, dVit: m.vitoria - base.vitoria };
}).sort((a, b) => a.dPerda - b.dPerda);

const classificar = (d: number) =>
  Math.abs(d) > 6 ? 'quebrada?' : Math.abs(d) < 0.2 ? 'enchimento?' : d < 0 ? 'ajuda' : 'atrapalha';

const linhasC = impactos.map(
  (x) =>
    `| ${x.c.nome} | ${x.c.raridade} | ${sinal(x.dPerda)} | ${sinal(x.dTurnos, 2)} | ${sinal(100 * x.dVit, 0)} pp | ${classificar(x.dPerda)} |`,
);

const relatorio = `# Relatório do simulador

Gerado por \`npm run sim\` em ${new Date().toISOString().slice(0, 10)}. Bot guloso de uma jogada (sim/bot.ts), com o patuá da Portela.
Total de semanas simuladas: ${totalSemanas}. Tempo: ${((Date.now() - t0) / 1000).toFixed(1)} s. Comunidade máxima: ${PORTELA.comunidadeMax}.

## A. Cada desafio com o baralho inicial e Comunidade cheia (${SEMANAS_POR_DESAFIO} semanas cada)

| Desafio | Tipo | Problema | Prazo | Vitórias | Derrota por prazo | Turnos | Comunidade perdida (% do máximo) |
| --- | --- | --- | --- | --- | --- | --- | --- |
${linhasA.join('\n')}

## B. Temporadas de treino (${TEMPORADAS} temporadas, limite de ${LIMITE_SEMANAS} semanas)

- Semanas sobrevividas em média: ${media(semanasSobrevividas.map((s) => s - 1)).toFixed(1)}
- Chegaram à semana 5: ${pct(chegou(5), TEMPORADAS)} · semana 10: ${pct(chegou(10), TEMPORADAS)} · completaram as ${LIMITE_SEMANAS}: ${pct(chegou(LIMITE_SEMANAS), TEMPORADAS)}
- Demitidos antes da semana ${LIMITE_SEMANAS + 1}: ${pct(demitidos, TEMPORADAS)}
- Comunidade perdida por semana jogada: ${media(perdaPorSemana).toFixed(1)} (${pct(media(perdaPorSemana), PORTELA.comunidadeMax)} do máximo)
- Semanas perdidas por estourar o prazo: ${pct(semanasPerdidasPorPrazo, semanasJogadasB)}

## C. Impacto de cada carta no baralho inicial

Cada carta somada ao baralho inicial, ${IMPACTO} semanas comuns, mesmas sementes da linha de base
(linha de base: ${base.perda.toFixed(1)} de Comunidade perdida e ${base.turnos.toFixed(2)} turnos por semana, ${pct(base.vitoria * 100, 100)} de vitórias).
Régua da análise do StS2: entre os 10% piores e os 10% melhores, de −1,1 a +0,7 de HP por luta; uma rara forte mexe de 1 a 3.
Negativo em Comunidade é bom (perde menos).

| Carta | Raridade | Δ Comunidade perdida | Δ Turnos | Δ Vitórias | Leitura |
| --- | --- | --- | --- | --- | --- |
${linhasC.join('\n')}
`;

writeFileSync(new URL('./relatorio.md', import.meta.url), relatorio);
console.log(relatorio);
