/**
 * Curva de sobrevivência do Ato 1 contra a curva da comunidade do StS2 (Ato 1, andares 1–17 + chefe).
 * Uso: npm run curva [-- --atos 400 --bot antigo]
 * Usa os pesos treinados (sim/pesos-treinados.json) se existirem.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { POOL_RECOMPENSA } from '../src/content/cartas';
import { COMUNS_FIM, COMUNS_INICIO, CRISES, DESAFIOS } from '../src/content/desafios';
import type { DesafioDef } from '../src/engine/tipos';
import { LINHAS } from '../src/engine/mapa';
import { criarBot, jogarAto, medirNotas, PADRAO, type Params, type ResultadoAto } from './politica';

const args = process.argv.slice(2);
const ATOS = (() => {
  const i = args.indexOf('--atos');
  return i >= 0 ? Number(args[i + 1]) : 400;
})();
const usarAntigo = args.includes('antigo');
/** Experimentos de calibração sem mexer no conteúdo: --fim 1.3 (estrago das semanas de fim), --crise 1.2, --chefe 160 (Problema da final). */
const num = (nome: string) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? Number(args[i + 1]) : null;
};
const escalar = (ds: readonly DesafioDef[], f: number | null, fp: number | null) => {
  for (const d of ds) {
    if (fp) d.problema = Math.round(d.problema * fp);
    if (f) for (const turno of d.padrao) for (const a of turno) if (a.k === 'estrago') a.valor = Math.round(a.valor * f);
  }
};
escalar(COMUNS_FIM, num('fim'), num('fimProblema'));
escalar(COMUNS_INICIO, num('inicio'), null);
escalar(CRISES, num('crise'), num('criseProblema'));
if (num('chefe')) DESAFIOS['final-do-samba'].problema = num('chefe')!;
escalar([DESAFIOS['final-do-samba']], num('chefeEstrago'), null);
const params: Params = !usarAntigo && existsSync('sim/pesos-treinados.json') ? { ...PADRAO, ...JSON.parse(readFileSync('sim/pesos-treinados.json', 'utf8')).params } : PADRAO;
const notas: Record<string, number> = existsSync('sim/notas-cartas.json')
  ? JSON.parse(readFileSync('sim/notas-cartas.json', 'utf8'))
  : medirNotas(POOL_RECOMPENSA);

/** % de runs vivas ao chegar a cada andar do Ato 1 do StS2 (1 a 17 = chefe) e depois do chefe. */
const STS2 = [100, 100, 100, 99.9, 99.9, 99.8, 98.0, 94.0, 90.2, 87.0, 86.8, 84.3, 82.3, 81.0, 79.1, 76.9, 76.6];
const STS2_DEPOIS_DO_CHEFE = 61.6;
/** Semana k (0 = primeira, LINHAS = final) corresponde ao andar 1 + k·16/LINHAS do StS2. */
const alvo = (k: number) => {
  const f = (k * 16) / LINHAS;
  const a = Math.floor(f);
  const b = Math.min(16, a + 1);
  return STS2[a] + (STS2[b] - STS2[a]) * (f - a);
};

const resultados: Array<ResultadoAto & { carnavalesco: string }> = [];
for (const carnavalesco of ['carnavalesco-afro', 'carnavalesco-barracao'])
  for (let i = 0; i < ATOS; i++) resultados.push({ carnavalesco, ...jogarAto(criarBot(params, notas, `curva-bot-${i}`), `curva-${i}`, carnavalesco) });

const n = resultados.length;
const linhas: string[] = [];
const serie: Array<{ semana: number; vivas: number; alvo: number; perdaMedia: number | null }> = [];
for (let k = 0; k <= LINHAS; k++) {
  const vivos = resultados.filter((r) => r.demitidoNaSemana === null || r.demitidoNaSemana > k).length;
  const perdas = resultados.flatMap((r) => r.perdaPorLinha.filter((p) => p.linha === k).map((p) => p.perda));
  const mediaPerda = perdas.length ? perdas.reduce((a, b) => a + b, 0) / perdas.length : 0;
  serie.push({ semana: k + 1, vivas: (100 * vivos) / n, alvo: alvo(k), perdaMedia: perdas.length ? mediaPerda : null });
  linhas.push(
    `| ${k === LINHAS ? 'Final' : k + 1} | ${((100 * vivos) / n).toFixed(1)}% | ${alvo(k).toFixed(1)}% | ${perdas.length ? mediaPerda.toFixed(1) : '–'} |`,
  );
}
const venceu = resultados.filter((r) => r.venceuChefe).length;
const chegou = resultados.filter((r) => r.chegouNoChefe).length;
const porCarn = ['carnavalesco-afro', 'carnavalesco-barracao'].map((c) => {
  const xs = resultados.filter((r) => r.carnavalesco === c);
  return `${c.replace('carnavalesco-', '')}: chega ${((100 * xs.filter((r) => r.chegouNoChefe).length) / xs.length).toFixed(0)}%, vence ${((100 * xs.filter((r) => r.venceuChefe).length) / xs.length).toFixed(0)}%`;
});
const combates = resultados.map((r) => r.perdaPorLinha.length);
const tipos = ['Comum', 'Evento', 'Crise', 'Chefe'].map((tp) => {
  const xs = resultados.flatMap((r) => r.perdaPorLinha.filter((p) => p.tipo === tp));
  return `${tp}: ${xs.length ? (xs.reduce((a, b) => a + b.perda, 0) / xs.length).toFixed(1) : '–'} de Comunidade por semana (${xs.length} semanas, ${xs.filter((x) => x.demitido).length} demissões)`;
});

const texto = [
  `# Curva do Ato 1 (${usarAntigo ? 'bot antigo' : existsSync('sim/pesos-treinados.json') ? 'bot treinado' : 'bot antigo'}, ${n} atos)`,
  '',
  `Chegou à final: ${((100 * chegou) / n).toFixed(1)}% (StS2: 76,6%). Venceu a final: ${((100 * venceu) / n).toFixed(1)}% (StS2 passa do chefe: ${STS2_DEPOIS_DO_CHEFE}%). Vence quem chegou: ${((100 * venceu) / Math.max(1, chegou)).toFixed(0)}% (StS2: 80%).`,
  '',
  porCarn.join(' · '),
  '',
  `Semanas de combate por ato: ${(combates.reduce((a, b) => a + b, 0) / n).toFixed(1)}.`,
  '',
  ...tipos.map((x) => `- ${x}`),
  '',
  '| Semana | Vivas ao chegar | Alvo StS2 | Comunidade perdida (média, quem lutou) |',
  '| --- | --- | --- | --- |',
  ...linhas,
  '',
].join('\n');
console.log(texto);
if (!args.includes('--nao-gravar')) writeFileSync('sim/curva.md', texto);
{
  const i = args.indexOf('--json');
  writeFileSync(
    i >= 0 ? args[i + 1] : 'sim/curva.json',
    JSON.stringify({ atos: n, chegou: chegou / n, venceu: venceu / n, combatesPorAto: combates.reduce((a, b) => a + b, 0) / n, serie }, null, 1),
  );
}
