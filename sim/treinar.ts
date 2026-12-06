/**
 * Treina o bot com o método da entropia cruzada (CEM), um otimizador de caixa-preta:
 * 1. sorteia uma população de bots em torno da média atual dos parâmetros;
 * 2. cada bot joga os MESMOS atos (mesmas sementes: números aleatórios comuns, para comparar só a política);
 * 3. a média e o desvio passam a ser os dos melhores (elite); repete.
 * Uso: npm run treinar [-- --iteracoes 14 --populacao 20 --atos 80 --elite 5]
 * Grava sim/pesos-treinados.json, usado pelo simulador (npm run sim) quando existe.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { POOL_RECOMPENSA } from '../src/content/cartas';
import { inteiro, proximo, semente } from '../src/engine/rng';
import { criarBot, ESPACO, jogarAto, medirNotas, notaAto, PADRAO, PARAMS, type Params } from './politica';

const CARNAVALESCOS = ['carnavalesco-afro', 'carnavalesco-barracao'];
const ARQ_PESOS = 'sim/pesos-treinados.json';
const ARQ_NOTAS = 'sim/notas-cartas.json';

interface Tarefa {
  id: number;
  params: Params;
  sementes: string[];
}

if (!isMainThread) {
  const notas = workerData.notas as Record<string, number>;
  parentPort!.on('message', (t: Tarefa) => {
    let soma = 0;
    let vitorias = 0;
    t.sementes.forEach((s, i) => {
      const r = jogarAto(criarBot(t.params, notas, `bot-${s}`), s, CARNAVALESCOS[i % 2]);
      soma += notaAto(r);
      if (r.venceuChefe) vitorias++;
    });
    parentPort!.postMessage({ id: t.id, nota: soma / t.sementes.length, vitorias });
  });
} else {
  void principal();
}

async function principal() {
  const args = process.argv.slice(2);
  const arg = (nome: string, padrao: number) => {
    const i = args.indexOf(`--${nome}`);
    return i >= 0 ? Number(args[i + 1]) : padrao;
  };
  const ITER = arg('iteracoes', 14);
  const POP = arg('populacao', 20);
  const ATOS = arg('atos', 80);
  const ELITE = arg('elite', 5);
  const VALIDACAO = arg('validacao', 400);
  const t0 = Date.now();

  const notas: Record<string, number> = existsSync(ARQ_NOTAS)
    ? JSON.parse(readFileSync(ARQ_NOTAS, 'utf8'))
    : medirNotas(POOL_RECOMPENSA);
  writeFileSync(ARQ_NOTAS, JSON.stringify(notas, null, 1));

  const nWorkers = Math.max(1, availableParallelism());
  const workers = Array.from({ length: nWorkers }, () => new Worker(__filename, { workerData: { notas }, execArgv: ["--require", "tsx/cjs"] }));
  const avaliarTodos = (tarefas: Tarefa[]) =>
    new Promise<Map<number, { nota: number; vitorias: number }>>((resolve) => {
      const res = new Map<number, { nota: number; vitorias: number }>();
      const fila = [...tarefas];
      const livre = (w: Worker) => {
        const t = fila.shift();
        if (t) w.postMessage(t);
      };
      for (const w of workers) {
        w.removeAllListeners('message');
        w.on('message', (m: { id: number; nota: number; vitorias: number }) => {
          res.set(m.id, m);
          if (res.size === tarefas.length) resolve(res);
          else livre(w);
        });
        livre(w);
      }
    });

  // Parâmetros normalizados em [0, 1].
  const norm = (p: Params) => PARAMS.map((k) => (p[k] - ESPACO[k].min) / (ESPACO[k].max - ESPACO[k].min));
  const desnorm = (x: number[]) =>
    Object.fromEntries(PARAMS.map((k, i) => [k, ESPACO[k].min + Math.min(1, Math.max(0, x[i])) * (ESPACO[k].max - ESPACO[k].min)])) as Params;

  let rng = semente('treino');
  const gauss = () => {
    // Box-Muller com o rng determinístico do jogo.
    const a = proximo(rng);
    const b = proximo(a.rng);
    rng = b.rng;
    return Math.sqrt(-2 * Math.log(Math.max(1e-9, a.valor))) * Math.cos(2 * Math.PI * b.valor);
  };

  let media = norm(PADRAO);
  let desvio = PARAMS.map(() => 0.2);
  let melhorGlobal = { params: PADRAO, nota: -Infinity };
  const historico: string[] = [];

  for (let it = 0; it < ITER; it++) {
    const s0 = inteiro(rng, 0, 1e9);
    rng = s0.rng;
    const sementes = Array.from({ length: ATOS }, (_, i) => `treino-${s0.valor}-${i}`);
    const candidatos: Params[] = [desnorm(media), PADRAO];
    while (candidatos.length < POP) candidatos.push(desnorm(media.map((m, i) => m + desvio[i] * gauss())));
    const res = await avaliarTodos(candidatos.map((params, id) => ({ id, params, sementes })));
    const ordem = candidatos.map((params, id) => ({ params, ...res.get(id)! })).sort((a, b) => b.nota - a.nota);
    const elite = ordem.slice(0, ELITE);
    const xs = elite.map((e) => norm(e.params));
    media = PARAMS.map((_, i) => xs.reduce((s, x) => s + x[i], 0) / xs.length);
    desvio = PARAMS.map((_, i) => Math.max(0.03, Math.sqrt(xs.reduce((s, x) => s + (x[i] - media[i]) ** 2, 0) / xs.length)));
    if (elite[0].nota > melhorGlobal.nota) melhorGlobal = { params: elite[0].params, nota: elite[0].nota };
    const linha = `iter ${it + 1}/${ITER}: melhor ${elite[0].nota.toFixed(3)} (${elite[0].vitorias}/${ATOS} finais), média atual ${res.get(0)!.nota.toFixed(3)} (${res.get(0)!.vitorias}), bot antigo ${res.get(1)!.nota.toFixed(3)} (${res.get(1)!.vitorias}) — ${((Date.now() - t0) / 60000).toFixed(1)} min`;
    console.log(linha);
    historico.push(linha);
  }

  // Validação em sementes que o treino nunca viu: média final vs. melhor visto vs. bot antigo.
  const sementesVal = Array.from({ length: VALIDACAO }, (_, i) => `validacao-${i}`);
  const finais = { 'bot antigo': PADRAO, 'média final': desnorm(media), 'melhor de uma rodada': melhorGlobal.params };
  const blocos = (params: Params, base: number) =>
    Array.from({ length: Math.ceil(VALIDACAO / 50) }, (_, k) => ({ id: base + k, params, sementes: sementesVal.slice(k * 50, k * 50 + 50) }));
  const tarefas = Object.values(finais).flatMap((p, i) => blocos(p, i * 1000));
  const res = await avaliarTodos(tarefas);
  const resumo = Object.entries(finais).map(([nome], i) => {
    const xs = [...res.entries()].filter(([id]) => Math.floor(id / 1000) === i).map(([, v]) => v);
    return { nome, nota: xs.reduce((s, x) => s + x.nota, 0) / xs.length, vitorias: xs.reduce((s, x) => s + x.vitorias, 0) / VALIDACAO };
  });
  for (const r of resumo) console.log(`${r.nome}: nota ${r.nota.toFixed(3)}, vence a final em ${(100 * r.vitorias).toFixed(1)}% dos atos`);
  const vencedor = [...resumo].sort((a, b) => b.nota - a.nota)[0];
  const escolhido = finais[vencedor.nome as keyof typeof finais];
  writeFileSync(
    ARQ_PESOS,
    JSON.stringify({ params: escolhido, origem: vencedor.nome, validacao: resumo, treino: historico, quando: new Date().toISOString() }, null, 1),
  );
  console.log(`Gravado ${ARQ_PESOS} (${vencedor.nome}). ${((Date.now() - t0) / 60000).toFixed(1)} min.`);
  for (const w of workers) await w.terminate();
}
