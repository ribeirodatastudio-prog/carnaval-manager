/**
 * Bots com personalidades: o mesmo bot (treinado, se houver) com um traço exagerado.
 * Uso: npx tsx sim/personalidades.ts [--atos 300] [--escolas portela,beija-flor]
 *
 * Pergunta que cada um responde:
 * - só resolve: se ele vence tanto quanto o padrão, a Proteção não importa.
 * - protege muito: se ele vence mais, o jogo recompensa ficar na defesa (o prazo não pesa).
 * - nunca pula carta / pula tudo: se dá na mesma, a tela de recompensa não é uma decisão.
 * - aleatório: joga qualquer carta que puder. Se ele vence a final com frequência, o jogo está fácil.
 * Gera sim/personalidades.md e sim/personalidades.json. Não muda nada no jogo.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { carta } from '../src/content/cartas';
import { desafio } from '../src/content/desafios';
import { escola } from '../src/content/escolas';
import { podeJogar } from '../src/engine/combate';
import { inteiro, semente } from '../src/engine/rng';
import { acaoNaSemana, novaTemporada, type TemporadaState } from '../src/engine/temporada';
import { criarBot, medirNotasTodas, PADRAO, type Bot, type Params } from './politica';

const args = process.argv.slice(2);
const arg = (nome: string, padrao: string) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? args[i + 1] : padrao;
};
const ATOS = Number(arg('atos', '300'));
const ESCOLAS = arg('escolas', 'portela').split(',');

const treinado = existsSync('sim/pesos-treinados.json');
const BASE: Params = treinado ? { ...PADRAO, ...JSON.parse(readFileSync('sim/pesos-treinados.json', 'utf8')).params } : PADRAO;
const NOTAS: Record<string, number> = existsSync('sim/notas-cartas.json')
  ? JSON.parse(readFileSync('sim/notas-cartas.json', 'utf8'))
  : medirNotasTodas();

interface Personalidade {
  id: string;
  nome: string;
  ajuste: Partial<Params>;
  aleatorio?: boolean;
}

const PERSONALIDADES: Personalidade[] = [
  { id: 'padrao', nome: treinado ? 'Padrão (treinado)' : 'Padrão (feito à mão)', ajuste: {} },
  { id: 'so-resolve', nome: 'Só resolve', ajuste: { protecao: 0, porTurnoProtecao: 0 } },
  { id: 'protege-muito', nome: 'Protege muito', ajuste: { protecao: 3, porTurnoProtecao: 10 } },
  { id: 'nunca-pula', nome: 'Nunca pula carta', ajuste: { limiarPular: -1e9 } },
  { id: 'pula-tudo', nome: 'Pula toda carta', ajuste: { limiarPular: 1e9 } },
  { id: 'aleatorio', nome: 'Aleatório (joga qualquer carta)', ajuste: {}, aleatorio: true },
];

const temProtecao = (defId: string) => carta(defId.replace(/\+$/, '')).efeitos.some((e) => e.k === 'protecao' || e.k === 'firmeza');

/** No combate, joga uma carta jogável qualquer; encerra o turno quando não sobra nenhuma. Fora do combate, usa o bot padrão. */
function botAleatorio(base: Bot, sementeBot: string): Bot {
  let rng = semente(sementeBot);
  return {
    ...base,
    passo(t) {
      if (t.status !== 'semana') return base.passo(t);
      const c = t.combate!;
      const jogaveis = c.mao.filter((x) => podeJogar(c, x.uid).ok);
      if (jogaveis.length === 0) return acaoNaSemana(t, { tipo: 'encerrarTurno' });
      const r = inteiro(rng, 0, jogaveis.length - 1);
      rng = r.rng;
      const inst = jogaveis[r.valor];
      const depois = acaoNaSemana(t, { tipo: 'jogar', uid: inst.uid });
      base.aoJogar?.(inst.defId.replace(/\+$/, ''), c, depois.combate);
      return depois;
    },
  };
}

interface Medida {
  venceuFinal: number;
  perdeuFinal: number;
  demitido: number;
  semanaDemissao: number[];
  comunidadeFinal: number[];
  turnos: number;
  turnosComProtecao: number;
  semanas: number;
  semanasPerdidasNoPrazo: number;
  ofertas: number;
  pulos: number;
  baralhoFinal: number[];
  /** desafio → [vezes, vitórias, Comunidade perdida somada] */
  porDesafio: Record<string, [number, number, number]>;
}

function rodar(p: Personalidade, escolaId: string): Medida {
  const m: Medida = {
    venceuFinal: 0,
    perdeuFinal: 0,
    demitido: 0,
    semanaDemissao: [],
    comunidadeFinal: [],
    turnos: 0,
    turnosComProtecao: 0,
    semanas: 0,
    semanasPerdidasNoPrazo: 0,
    ofertas: 0,
    pulos: 0,
    baralhoFinal: [],
    porDesafio: {},
  };
  const params: Params = { ...BASE, ...p.ajuste };
  for (let i = 0; i < ATOS; i++) {
    const turnosProtegidos = new Set<string>();
    const base = criarBot(params, NOTAS, `pers-${p.id}-${i}`);
    // Mutação de propósito: o bot chama o próprio aoJogar internamente.
    base.aoJogar = (defId, antes) => {
      if (temProtecao(defId)) turnosProtegidos.add(`${antes.desafioId}-${antes.turno}-${antes.problemaMax}`);
    };
    const bot = p.aleatorio ? botAleatorio(base, `alea-${i}`) : base;
    // Mesma semente de ato para todas as personalidades: muda só o jeito de jogar.
    let t: TemporadaState = novaTemporada(escola(escolaId), `ato-${escolaId}-${i}`);
    let passos = 0;
    let semanaAtual = -1;
    while (t.status !== 'fimDeAto' && t.status !== 'demitido') {
      if (passos++ > 30000) throw new Error('Ato travado');
      if (t.status === 'semana' && t.semana !== semanaAtual) {
        semanaAtual = t.semana;
        turnosProtegidos.clear();
      }
      const antes = t;
      t = bot.passo(t);
      if (antes.status === 'semana' && t.status !== 'semana') m.turnosComProtecao += turnosProtegidos.size;
      if (antes.status === 'recompensa') {
        m.ofertas++;
        if (t.baralho.length === antes.baralho.length) m.pulos++;
      }
    }
    for (const h of t.historico) {
      const d = desafio(h.desafioId);
      m.turnos += h.turnos;
      if (d.tipo !== 'Chefe') {
        m.semanas++;
        if (h.resultado === 'derrota') m.semanasPerdidasNoPrazo++;
      }
      const reg = (m.porDesafio[d.nome] ??= [0, 0, 0]);
      reg[0]++;
      if (h.resultado === 'vitoria') reg[1]++;
      reg[2] += h.comunidadePerdida;
    }
    const ultimo = t.historico.at(-1);
    if (t.status === 'demitido') {
      m.demitido++;
      m.semanaDemissao.push(t.historico.length);
    } else if (ultimo?.resultado === 'vitoria') m.venceuFinal++;
    else m.perdeuFinal++;
    m.comunidadeFinal.push(t.comunidade / t.comunidadeMax);
    m.baralhoFinal.push(t.baralho.length);
  }
  return m;
}

const media = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const pct = (n: number, d: number) => (d ? `${((100 * n) / d).toFixed(0)}%` : '–');

const t0 = Date.now();
const saida: Record<string, Record<string, Medida>> = {};
const linhas: string[] = [
  '# Bots com personalidades',
  '',
  `Gerado por \`sim/personalidades.ts\` em ${new Date().toISOString().slice(0, 16).replace('T', ' ')}. ${ATOS} atos por bot e por escola, mesmas sementes de mapa para todos. Base: ${PERSONALIDADES[0].nome}.`,
  '',
  'Como ler: compare cada linha com a do Padrão. Os números servem para comparar jeitos de jogar, não para dizer se o jogo está fácil para uma pessoa.',
  '',
];
for (const esc of ESCOLAS) {
  saida[esc] = {};
  linhas.push(`## ${escola(esc).nome}`, '');
  linhas.push(
    '| Bot | Vence a final | Perde a final | Demitido | Semana média da demissão | Comunidade no fim | Turnos com Proteção | Semanas perdidas no prazo | Recompensas puladas | Baralho no fim |',
  );
  linhas.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const p of PERSONALIDADES) {
    const m = rodar(p, esc);
    saida[esc][p.id] = m;
    linhas.push(
      `| ${p.nome} | ${pct(m.venceuFinal, ATOS)} | ${pct(m.perdeuFinal, ATOS)} | ${pct(m.demitido, ATOS)} | ${m.semanaDemissao.length ? media(m.semanaDemissao).toFixed(1) : '–'} | ${pct(media(m.comunidadeFinal), 1)} | ${pct(m.turnosComProtecao, m.turnos)} | ${pct(m.semanasPerdidasNoPrazo, m.semanas)} | ${pct(m.pulos, m.ofertas)} | ${media(m.baralhoFinal).toFixed(1)} |`,
    );
    console.log(`${esc} · ${p.nome}: vence ${pct(m.venceuFinal, ATOS)}, demitido ${pct(m.demitido, ATOS)}`);
  }
  // Desafios: onde cada jeito de jogar sofre (Comunidade perdida por vez).
  const nomes = Object.keys(saida[esc].padrao.porDesafio).sort();
  linhas.push('', `### Comunidade perdida por desafio (${escola(esc).nome})`, '');
  linhas.push(`| Desafio | ${PERSONALIDADES.map((p) => p.nome).join(' | ')} |`);
  linhas.push(`| --- | ${PERSONALIDADES.map(() => '---').join(' | ')} |`);
  for (const n of nomes) {
    const cel = PERSONALIDADES.map((p) => {
      const r = saida[esc][p.id].porDesafio[n];
      return r ? `${(r[2] / r[0]).toFixed(1)} (vence ${pct(r[1], r[0])})` : '–';
    });
    linhas.push(`| ${n} | ${cel.join(' | ')} |`);
  }
  linhas.push('');
}
linhas.push(`Tempo: ${((Date.now() - t0) / 1000).toFixed(0)} s.`);
writeFileSync('sim/personalidades.md', linhas.join('\n') + '\n');
writeFileSync('sim/personalidades.json', JSON.stringify({ atos: ATOS, base: PERSONALIDADES[0].nome, resultado: saida }, null, 1));
console.log(`sim/personalidades.md gerado em ${((Date.now() - t0) / 1000).toFixed(0)} s`);
