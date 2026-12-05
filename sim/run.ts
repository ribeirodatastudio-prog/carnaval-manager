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
import { POOL_RECOMPENSA } from '../src/content/cartas';
import { DESAFIOS, DESAFIOS_COMUNS } from '../src/content/desafios';
import { PORTELA } from '../src/content/escolas';
import { encerrarTurno, iniciarCombate, jogarCarta } from '../src/engine/combate';
import { inteiro, proximo, semente } from '../src/engine/rng';
import { proximosNos } from '../src/engine/mapa';
import {
  acaoNaSemana,
  baralhoInicial,
  comprarCarta,
  escolherFolga,
  escolherNo,
  escolherOpcaoEvento,
  escolherRecompensa,
  novaTemporada,
  podeEscolherOpcaoEvento,
  sairDosFornecedores,
  type TemporadaState,
} from '../src/engine/temporada';
import { evento } from '../src/content/eventos';
import { staff } from '../src/content/staff';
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
const BARALHO = baralhoInicial(PORTELA, [...PORTELA.staffFixo, 'carnavalesco-afro']);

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
    const fim = semanaIsolada(d.id, BARALHO, `${d.id}-${i}`);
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
// B. Ato 1 inteiro, com mapa, para cada carnavalesco
// ---------------------------------------------------------------------------
let rngBot = semente('bot');
const sortear = (n: number) => {
  const r = inteiro(rngBot, 0, n - 1);
  rngBot = r.rng;
  return r.valor;
};

/** Política simples: foge de crise com pouca Comunidade, descansa quando está baixo, compra uma carta se der. */
function passoDoBot(t: TemporadaState): TemporadaState {
  const frac = t.comunidade / t.comunidadeMax;
  switch (t.status) {
    case 'mapa': {
      const opcoes = proximosNos(t.mapa, t.posicao);
      const nota = (tipo: string) =>
        tipo === 'Folga' ? (frac < 0.5 ? 3 : 1) : tipo === 'Crise' ? (frac > 0.6 ? 2 : -2) : tipo === 'Comum' ? 1 : 1.5;
      const melhor = Math.max(...opcoes.map((o) => nota(o.tipo)));
      const boas = opcoes.filter((o) => nota(o.tipo) === melhor);
      return escolherNo(t, boas[sortear(boas.length)].id);
    }
    case 'semana': {
      const uid = escolherJogada(t.combate!);
      return acaoNaSemana(t, uid ? { tipo: 'jogar', uid } : { tipo: 'encerrarTurno' });
    }
    case 'recompensa': {
      const pular = proximo(rngBot);
      rngBot = pular.rng;
      return escolherRecompensa(t, pular.valor < 0.2 ? null : t.recompensa!.cartas[sortear(3)]);
    }
    case 'evento': {
      const ev = evento(t.evento!);
      const valor = (i: number) =>
        ev.opcoes[i].efeitos.reduce((v, e) => {
          if (e.k === 'comunidade') return v + e.n * (frac < 0.5 ? 2 : 1);
          if (e.k === 'caixa') return v + e.n / 10000;
          if (e.k === 'patua') return v + 6;
          if (e.k === 'carta') return v + 2;
          if (e.k === 'comunidadeMax') return v + e.n;
          return v + 0.5;
        }, 0);
      const validas = ev.opcoes.map((_, i) => i).filter((i) => podeEscolherOpcaoEvento(t, i));
      validas.sort((a, b2) => valor(b2) - valor(a));
      return escolherOpcaoEvento(t, validas[0]);
    }
    case 'folga':
      return escolherFolga(t, frac < 0.75 ? 'descansar' : 'ensaiar');
    case 'fornecedores': {
      const compraveis = t.loja!.cartas.map((c, i) => ({ c, i })).filter(({ c }) => !c.vendido && c.preco <= t.caixa - 40000);
      if (compraveis.length > 0) return sairDosFornecedores(comprarCarta(t, compraveis[sortear(compraveis.length)].i));
      return sairDosFornecedores(t);
    }
    default:
      throw new Error(`Status inesperado: ${t.status}`);
  }
}

interface ResumoAto {
  chegouNoChefe: number;
  venceuChefe: number;
  demitido: number;
  comunidadeAntesDoChefe: number[];
  perdaPorSemana: number[];
  preparoTotal: number[];
  caixaFinal: number[];
  baralhoFinal: number[];
}
const resumos: Record<string, ResumoAto> = {};
for (const carnavalesco of PORTELA.carnavalescos) {
  const r: ResumoAto = { chegouNoChefe: 0, venceuChefe: 0, demitido: 0, comunidadeAntesDoChefe: [], perdaPorSemana: [], preparoTotal: [], caixaFinal: [], baralhoFinal: [] };
  for (let i = 0; i < TEMPORADAS; i++) {
    let t = novaTemporada(PORTELA, `ato-${i}`, carnavalesco);
    let passos = 0;
    while (t.status !== 'fimDeAto' && t.status !== 'demitido') {
      if (passos++ > 20000) throw new Error('Ato travado');
      const antes = t.status;
      if (t.status === 'mapa' && proximosNos(t.mapa, t.posicao).some((n) => n.tipo === 'Chefe')) {
        r.chegouNoChefe++;
        r.comunidadeAntesDoChefe.push(t.comunidade / t.comunidadeMax);
      }
      t = passoDoBot(t);
      if (antes === 'semana' && t.status !== 'semana') {
        totalSemanas++;
        r.perdaPorSemana.push(t.historico.at(-1)!.comunidadePerdida);
      }
    }
    if (t.status === 'demitido') r.demitido++;
    const ultimo = t.historico.at(-1);
    if (t.status === 'fimDeAto' && ultimo?.resultado === 'vitoria') r.venceuChefe++;
    r.preparoTotal.push(Object.values(t.preparo).reduce((a, b2) => a + b2, 0));
    r.caixaFinal.push(t.caixa);
    r.baralhoFinal.push(t.baralho.length);
  }
  resumos[carnavalesco] = r;
}
const linhasB = Object.entries(resumos).map(
  ([id, r]) =>
    `| ${staff(id).nome} | ${pct(r.chegouNoChefe, TEMPORADAS)} | ${pct(r.venceuChefe, r.chegouNoChefe)} | ${pct(r.demitido, TEMPORADAS)} | ${pct(100 * media(r.comunidadeAntesDoChefe), 100)} | ${media(r.perdaPorSemana).toFixed(1)} | ${media(r.preparoTotal).toFixed(0)} | R$ ${(media(r.caixaFinal) / 1000).toFixed(0)} mil | ${media(r.baralhoFinal).toFixed(1)} |`,
);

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
const base = medir(BARALHO);
const impactos = POOL_RECOMPENSA.map((c) => {
  const m = medir([...BARALHO, c.id]);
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

## B. Ato 1 inteiro com mapa (${TEMPORADAS} atos por carnavalesco)

O bot foge de crise com pouca Comunidade, descansa quando está abaixo de 75%, escolhe eventos pelo saldo e compra no máximo uma carta por visita aos Fornecedores.

| Carnavalesco | Chegou à final | Venceu a final (de quem chegou) | Demitido no caminho | Comunidade antes da final | Comunidade perdida por semana | Preparo total | Caixa no fim | Cartas no baralho |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${linhasB.join('\n')}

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
