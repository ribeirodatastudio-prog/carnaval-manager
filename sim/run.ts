/**
 * Simulador sem interface. Uso: npm run sim [-- --semanas 300 --temporadas 500]
 *
 * Parte A: cada desafio jogado várias vezes com o baralho inicial e Comunidade cheia.
 * Parte B: temporadas de treino com o bot escolhendo caminhos e recompensas.
 * Gera sim/relatorio.md. Os números são evidência para o design, não conclusão.
 */
import { writeFileSync } from 'node:fs';
import { CARTAS } from '../src/content/cartas';
import { DESAFIOS } from '../src/content/desafios';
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

const pct = (n: number, d: number) => (d === 0 ? '–' : `${((100 * n) / d).toFixed(0)}%`);
const media = (xs: number[]) => (xs.length === 0 ? 0 : xs.reduce((a, b) => a + b, 0) / xs.length);
const t0 = Date.now();

// ---------------------------------------------------------------------------
// Parte A: semanas isoladas
// ---------------------------------------------------------------------------
const linhasA: string[] = [];
let totalSemanas = 0;
for (const d of Object.values(DESAFIOS)) {
  let vit = 0;
  let dem = 0;
  const turnos: number[] = [];
  const perda: number[] = [];
  for (let i = 0; i < SEMANAS_POR_DESAFIO; i++) {
    const fim = jogarCombate(
      iniciarCombate({
        rng: semente(`${d.id}-${i}`),
        desafioId: d.id,
        baralho: PORTELA.baralhoInicial,
        comunidade: PORTELA.comunidadeMax,
        comunidadeMax: PORTELA.comunidadeMax,
        caixa: PORTELA.caixaInicial,
        energiaMax: PORTELA.energiaMax,
      }),
    );
    totalSemanas++;
    if (fim.status === 'vitoria') vit++;
    if (fim.status === 'demitido') dem++;
    turnos.push(fim.turno);
    perda.push(fim.comunidadeInicial - fim.comunidade);
  }
  linhasA.push(
    `| ${d.nome} | ${d.tipo} | ${d.problema} | ${d.prazo} | ${pct(vit, SEMANAS_POR_DESAFIO)} | ${media(turnos).toFixed(1)} | ${media(perda).toFixed(1)} | ${pct(dem, SEMANAS_POR_DESAFIO)} |`,
  );
}

// ---------------------------------------------------------------------------
// Parte B: temporadas de treino
// ---------------------------------------------------------------------------
const semanasSobrevividas: number[] = [];
const escolhas: Record<string, number> = {};
const ofertas: Record<string, number> = {};
const comCarta: Record<string, { v: number; n: number }> = {};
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
        const venceu = t.status === 'recompensa';
        for (const id of new Set(t.baralho)) {
          if (CARTAS[id].raridade === 'Inicial') continue;
          comCarta[id] ??= { v: 0, n: 0 };
          comCarta[id].n++;
          if (venceu) comCarta[id].v++;
        }
      }
    } else if (t.status === 'recompensa' && t.recompensa) {
      for (const id of t.recompensa.cartas) ofertas[id] = (ofertas[id] ?? 0) + 1;
      const pular = proximo(rngBot);
      rngBot = pular.rng;
      let pick: string | null = null;
      if (pular.valor >= 0.2) {
        const i = inteiro(rngBot, 0, t.recompensa.cartas.length - 1);
        rngBot = i.rng;
        pick = t.recompensa.cartas[i.valor];
        escolhas[pick] = (escolhas[pick] ?? 0) + 1;
      }
      t = escolherRecompensa(t, pick);
    }
  }
  semanasSobrevividas.push(t.status === 'demitido' ? t.semana : LIMITE_SEMANAS + 1);
}

const chegou = (n: number) => semanasSobrevividas.filter((s) => s > n).length;
const linhasCartas = Object.entries(comCarta)
  .filter(([, x]) => x.n >= 30)
  .sort((a, b) => b[1].v / b[1].n - a[1].v / a[1].n)
  .map(([id, x]) => `| ${CARTAS[id].nome} | ${CARTAS[id].raridade} | ${ofertas[id] ?? 0} | ${x.n} | ${pct(x.v, x.n)} |`);

const relatorio = `# Relatório do simulador

Gerado por \`npm run sim\` em ${new Date().toISOString().slice(0, 10)}. Bot guloso de uma jogada (sim/bot.ts).
Total de semanas simuladas: ${totalSemanas}. Tempo: ${((Date.now() - t0) / 1000).toFixed(1)} s.

## A. Cada desafio com o baralho inicial e Comunidade cheia (${SEMANAS_POR_DESAFIO} semanas cada)

| Desafio | Tipo | Problema | Prazo | Vitórias | Turnos | Comunidade perdida | Demissões |
| --- | --- | --- | --- | --- | --- | --- | --- |
${linhasA.join('\n')}

## B. Temporadas de treino (${TEMPORADAS} temporadas, limite de ${LIMITE_SEMANAS} semanas)

- Semanas sobrevividas em média: ${media(semanasSobrevividas.map((s) => s - 1)).toFixed(1)}
- Chegaram à semana 5: ${pct(chegou(5), TEMPORADAS)} · semana 10: ${pct(chegou(10), TEMPORADAS)} · completaram as ${LIMITE_SEMANAS}: ${pct(chegou(LIMITE_SEMANAS), TEMPORADAS)}

### Cartas de recompensa: vitórias nas semanas em que a carta estava no baralho

Só cartas presentes em pelo menos 30 semanas. A taxa mistura efeito da carta e momento da temporada; use para achar extremos.

| Carta | Raridade | Vezes oferecida | Semanas no baralho | Vitórias |
| --- | --- | --- | --- | --- |
${linhasCartas.join('\n')}
`;

writeFileSync(new URL('./relatorio.md', import.meta.url), relatorio);
console.log(relatorio);
