/**
 * Política parametrizada do bot: os mesmos passos do bot antigo, mas cada número que era "chute"
 * (peso da avaliação do turno, limiar de descanso, quando encarar crise, quando pular carta...)
 * virou um parâmetro. O treino (sim/treinar.ts) procura os valores que mais vencem o ato.
 */
import { carta, podeMelhorar } from '../src/content/cartas';
import { DESAFIOS_COMUNS, desafio } from '../src/content/desafios';
import { evento } from '../src/content/eventos';
import { ESCOLAS, escola, PORTELA } from '../src/content/escolas';
import { poolDaEscola } from '../src/engine/recompensas';
import { encerrarTurno, estragoPrevisto, iniciarCombate, jogarCarta, podeJogar } from '../src/engine/combate';
import { proximosNos } from '../src/engine/mapa';
import { embaralhar, inteiro, semente } from '../src/engine/rng';
import {
  acaoNaSemana,
  baralhoInicial,
  comprarCarta,
  comprarPatua,
  dispensarCarta,
  escolherFolga,
  escolherNo,
  escolherOpcaoEvento,
  escolherRecompensa,
  novaTemporada,
  podeDispensar,
  podeEscolherOpcaoEvento,
  quesitosDescobertos,
  sairDosFornecedores,
  type TemporadaState,
} from '../src/engine/temporada';
import type { CombateState, EscolaDef } from '../src/engine/tipos';

/** Notas de todas as cartas: cada arquétipo medido com o baralho da sua escola; as neutras com a primeira escola. */
export function medirNotasTodas(n = 150): Record<string, number> {
  const notas: Record<string, number> = {};
  ESCOLAS.forEach((e, i) => Object.assign(notas, medirNotas(poolDaEscola(e.arquetipo, i === 0), n, 400, e)));
  return notas;
}
export const IDS_ESCOLAS = ESCOLAS.map((e) => e.id);

/** Cada parâmetro: valor do bot antigo (feito à mão) e a faixa que o treino pode explorar. */
export const ESPACO = {
  // Avaliação do turno (combate)
  protecao: { padrao: 1.1, min: 0, max: 3 },
  axe: { padrao: 4, min: 0, max: 12 },
  cadencia: { padrao: 2.5, min: 0, max: 8 },
  material: { padrao: 1.5, min: 0, max: 8 },
  empolgacao: { padrao: 1, min: 0, max: 3 },
  porTurnoAxe: { padrao: 8, min: 0, max: 20 },
  porTurnoMaterial: { padrao: 2, min: 0, max: 12 },
  porTurnoEmpolgacao: { padrao: 3, min: 0, max: 10 },
  porTurnoProtecao: { padrao: 3, min: 0, max: 10 },
  mao: { padrao: 1.5, min: 0, max: 5 },
  comunidade: { padrao: 1.2, min: 0.3, max: 4 },
  caixa: { padrao: 1, min: 0, max: 4 }, // por R$ 20 mil
  desafioVulneravel: { padrao: 3, min: 0, max: 10 }, // por turno restante
  desafioFraco: { padrao: 2, min: 0, max: 10 },
  // Mapa
  folgaLimiar: { padrao: 0.5, min: 0.2, max: 0.9 },
  notaFolgaBaixa: { padrao: 4, min: 0, max: 6 },
  notaFolgaAlta: { padrao: 1, min: -2, max: 4 },
  criseLimiar: { padrao: 0.75, min: 0.3, max: 1 },
  notaCrise: { padrao: 2, min: -2, max: 6 },
  notaEvento: { padrao: 1.5, min: -2, max: 4 },
  notaFornecedores: { padrao: 2.5, min: -2, max: 6 },
  caixaFornecedores: { padrao: 120, min: 40, max: 300 }, // mil
  notaPreparo: { padrao: 0.5, min: 0, max: 3 }, // por quesito ainda descoberto que a semana prepara
  // Recompensa
  limiarPular: { padrao: 0, min: -1, max: 1.5 },
  bonusFamilia: { padrao: 0.15, min: 0, max: 1 },
  baralhoCheio: { padrao: 18, min: 10, max: 30 },
  // Folga e loja
  descansoLimiar: { padrao: 0.5, min: 0.2, max: 0.95 },
  limiarCompra: { padrao: 0.3, min: -0.5, max: 2 },
  eventoComunidade: { padrao: 1, min: 0.2, max: 4 },
} as const;

export type Param = keyof typeof ESPACO;
export type Params = Record<Param, number>;
export const PARAMS: Param[] = Object.keys(ESPACO) as Param[];
export const PADRAO: Params = Object.fromEntries(PARAMS.map((p) => [p, ESPACO[p].padrao])) as Params;

const BASICAS = ['ensaio-de-quadra', 'jogo-de-cintura'];

function temPagamentoDeMaterial(s: CombateState): boolean {
  return [...s.mao, ...s.compra, ...s.descarte].some((c) => carta(c.defId).efeitos.some((e) => e.k === 'resolverPorMaterial'));
}

function empolgacaoFutura(e: number, turnos: number): number {
  let total = 0;
  for (let k = 0; k < Math.min(e, turnos); k++) total += e - k;
  return total;
}

export function avaliar(s: CombateState, p: Params): number {
  if (s.status === 'vitoria') return 1_000_000 + s.comunidade * 10;
  if (s.status === 'demitido') return -1_000_000;
  const turnosRestantes = Math.max(1, s.prazo - s.turno + 1);
  return (
    -s.problema +
    Math.min(s.protecao, estragoPrevisto(s)) * p.protecao +
    (s.axe - s.axeTurno) * p.axe +
    Math.min(s.desafioVulneravel, turnosRestantes) * p.desafioVulneravel +
    Math.min(s.desafioFraco, turnosRestantes) * p.desafioFraco +
    s.cadencia * p.cadencia +
    (temPagamentoDeMaterial(s) ? s.material * p.material : 0) +
    empolgacaoFutura(s.empolgacao, turnosRestantes) * p.empolgacao +
    (s.porTurno.axe * p.porTurnoAxe +
      s.porTurno.material * p.porTurnoMaterial +
      s.porTurno.empolgacao * p.porTurnoEmpolgacao +
      s.porTurno.protecao * p.porTurnoProtecao) *
      Math.min(turnosRestantes, 4) +
    s.mao.length * p.mao +
    s.comunidade * p.comunidade -
    (s.caixa / 20000) * p.caixa
  );
}

/** Planeja o turno (busca em profundidade com limite de estados) e devolve a primeira carta da melhor sequência. */
export function escolherJogada(sReal: CombateState, p: Params, limite = 400): string | null {
  // O bot não pode saber a ordem do monte de compra (o jogador não sabe): planeja com o monte embaralhado de novo.
  const emb = embaralhar(semente(`${sReal.rng}-${sReal.turno}-${sReal.mao.length}`), sReal.compra);
  const s: CombateState = { ...sReal, compra: emb.valor };
  let estados = 0;
  let melhor = { valor: avaliar(s, p), primeira: null as string | null };
  const buscar = (atual: CombateState, primeira: string | null) => {
    const v = avaliar(atual, p);
    if (v > melhor.valor) melhor = { valor: v, primeira };
    if (atual.status !== 'emCurso' || estados >= limite) return;
    const vistos = new Set<string>();
    for (const c of atual.mao) {
      if (vistos.has(c.defId)) continue;
      vistos.add(c.defId);
      if (!podeJogar(atual, c.uid).ok) continue;
      estados++;
      buscar(jogarCarta(atual, c.uid), primeira ?? c.uid);
      if (estados >= limite) return;
    }
  };
  buscar(s, null);
  return melhor.primeira;
}

export function jogarCombate(inicial: CombateState, p: Params, limite = 400): CombateState {
  let s = inicial;
  let passos = 0;
  while (s.status === 'emCurso') {
    if (passos++ > 2000) throw new Error(`Combate travado em ${s.desafioId}`);
    const uid = escolherJogada(s, p, limite);
    s = uid ? jogarCarta(s, uid) : encerrarTurno(s);
  }
  return s;
}

/**
 * Nota de cada carta = Comunidade poupada por semana quando ela entra no baralho inicial (mesmas sementes).
 * Medida uma vez com o bot padrão; o treino reaproveita.
 */
export function medirNotas(pool: readonly { id: string }[], n = 150, limite = 400, esc: EscolaDef = PORTELA): Record<string, number> {
  const BARALHO = baralhoInicial(esc);
  const perdaCom = (extra: readonly string[]) => {
    let soma = 0;
    for (let i = 0; i < n; i++) {
      const d = DESAFIOS_COMUNS[i % DESAFIOS_COMUNS.length];
      const fim = jogarCombate(
        iniciarCombate({
          rng: semente(`nota-${i}`),
          desafioId: d.id,
          baralho: [...BARALHO, ...extra],
          comunidade: esc.comunidadeMax,
          comunidadeMax: esc.comunidadeMax,
          caixa: esc.caixaInicial,
          energiaMax: esc.energiaMax,
          patuas: [esc.patuaInicial, ...esc.profissionais],
        }),
        PADRAO,
        limite,
      );
      soma += fim.comunidadeInicial - fim.comunidade;
    }
    return soma / n;
  };
  const base = perdaCom([]);
  return Object.fromEntries(pool.map((c) => [c.id, base - perdaCom([c.id])]));
}

export interface Bot {
  passo(t: TemporadaState): TemporadaState;
  /** Opcional: chamado a cada carta jogada (para medir uso). */
  aoJogar?: (defId: string, antes: CombateState, depois: CombateState | null) => void;
  aoOfertar?: (cartas: string[]) => void;
}

export function criarBot(p: Params, notas: Record<string, number>, sementeBot: string, limite = 400): Bot {
  let rng = semente(sementeBot);
  const sortear = (n: number) => {
    const r = inteiro(rng, 0, n - 1);
    rng = r.rng;
    return r.valor;
  };
  const notaCarta = (id: string, baralho: readonly string[]) => {
    const c = carta(id.replace(/\+$/, ''));
    const mesmaFamilia = baralho.filter((b) => carta(b).tags[0] === c.tags[0]).length;
    return (notas[c.id] ?? 0) + Math.min(3, mesmaFamilia) * p.bonusFamilia - (baralho.length >= p.baralhoCheio ? 0.5 : 0);
  };

  const bot: Bot = {
    passo(t) {
      const frac = t.comunidade / t.comunidadeMax;
      switch (t.status) {
        case 'mapa': {
          const opcoes = proximosNos(t.mapa, t.posicao);
          const nota = (tipo: string) => {
            if (tipo === 'Folga') return frac < p.folgaLimiar ? p.notaFolgaBaixa : p.notaFolgaAlta;
            if (tipo === 'Crise') return frac > p.criseLimiar ? p.notaCrise : -2;
            if (tipo === 'Fornecedores') return t.caixa > p.caixaFornecedores * 1000 ? p.notaFornecedores : 0.5;
            if (tipo === 'Evento') return p.notaEvento;
            return 1;
          };
          const descobertos = quesitosDescobertos(t);
          const preparo = (o: (typeof opcoes)[number]) =>
            o.desafioId ? desafio(o.desafioId).quesitos.filter((q) => descobertos.includes(q)).length * p.notaPreparo : 0;
          const notaNo = (o: (typeof opcoes)[number]) => nota(o.tipo) + preparo(o);
          const melhor = Math.max(...opcoes.map(notaNo));
          const boas = opcoes.filter((o) => notaNo(o) === melhor);
          return escolherNo(t, boas[sortear(boas.length)].id);
        }
        case 'semana': {
          const c = t.combate!;
          const uid = escolherJogada(c, p, limite);
          if (!uid) return acaoNaSemana(t, { tipo: 'encerrarTurno' });
          const inst = c.mao.find((x) => x.uid === uid)!;
          const depois = acaoNaSemana(t, { tipo: 'jogar', uid });
          bot.aoJogar?.(inst.defId.replace(/\+$/, ''), c, depois.combate);
          return depois;
        }
        case 'recompensa': {
          bot.aoOfertar?.(t.recompensa!.cartas);
          const ns = t.recompensa!.cartas.map((id) => ({ id, n: notaCarta(id, t.baralho) })).sort((a, b) => b.n - a.n);
          return escolherRecompensa(t, ns[0].n > p.limiarPular ? ns[0].id : null);
        }
        case 'evento': {
          const ev = evento(t.evento!);
          const valor = (i: number) =>
            ev.opcoes[i].efeitos.reduce((v, e) => {
              if (e.k === 'comunidade') return v + e.n * p.eventoComunidade * (frac < 0.5 ? 2 : 1);
              if (e.k === 'caixa') return v + e.n / 10000;
              if (e.k === 'patua') return v + 6;
              if (e.k === 'carta') return v + 2;
              if (e.k === 'comunidadeMax') return v + e.n;
              return v + 0.5;
            }, 0);
          const validas = ev.opcoes.map((_, i) => i).filter((i) => podeEscolherOpcaoEvento(t, i));
          validas.sort((a, b) => valor(b) - valor(a));
          return escolherOpcaoEvento(t, validas[0]);
        }
        case 'folga': {
          if (frac < p.descansoLimiar) return escolherFolga(t, 'descansar');
          const candidatas = t.baralho
            .map((id, i) => ({ id, i }))
            .filter(({ id }) => podeMelhorar(id) && !BASICAS.includes(id))
            .sort((a, b) => notaCarta(b.id, t.baralho) - notaCarta(a.id, t.baralho));
          if (candidatas.length > 0) return escolherFolga(t, { melhorar: candidatas[0].i });
          return escolherFolga(t, 'ensaiar');
        }
        case 'fornecedores': {
          let s2 = t;
          for (let k = 0; k < 2; k++) {
            const opcoes = s2
              .loja!.cartas.map((c, i) => ({ c, i, n: notaCarta(c.id, s2.baralho) }))
              .filter(({ c, n }) => !c.vendido && c.preco <= s2.caixa - 30000 && n > p.limiarCompra)
              .sort((a, b) => b.n - a.n);
            if (opcoes.length === 0) break;
            s2 = comprarCarta(s2, opcoes[0].i);
          }
          if (s2.loja!.patua && !s2.loja!.patua.vendido && s2.loja!.patua.preco <= s2.caixa - 50000) s2 = comprarPatua(s2);
          const basica = s2.baralho.findIndex((id) => BASICAS.includes(id));
          if (basica >= 0 && podeDispensar(s2, basica)) s2 = dispensarCarta(s2, basica);
          return sairDosFornecedores(s2);
        }
        default:
          throw new Error(`Status inesperado: ${t.status}`);
      }
    },
  };
  return bot;
}

export interface ResultadoAto {
  /** Semanas (índice 1..) em que a escola ainda estava viva ao começar. */
  semanasVivas: number;
  /** Semana em que foi demitida, ou null. */
  demitidoNaSemana: number | null;
  chegouNoChefe: boolean;
  venceuChefe: boolean;
  /** Quanto do Problema do chefe foi resolvido (0 a 1), para dar nota parcial a quem perde a final. */
  progressoChefe: number;
  comunidadeFinal: number;
  preparoTotal: number;
  caixaFinal: number;
  cartas: number;
  /** Comunidade perdida em cada semana de combate, na ordem do mapa (linha → perda). */
  perdaPorLinha: Array<{ linha: number; tipo: string; perda: number; demitido: boolean }>;
}

export function jogarAto(bot: Bot, sementeAto: string, escolaId: string): ResultadoAto {
  let t = novaTemporada(escola(escolaId), sementeAto);
  let passos = 0;
  let chegou = false;
  let progresso = 0;
  const perdaPorLinha: ResultadoAto['perdaPorLinha'] = [];
  while (t.status !== 'fimDeAto' && t.status !== 'demitido') {
    if (passos++ > 30000) throw new Error('Ato travado');
    if (t.status === 'mapa' && proximosNos(t.mapa, t.posicao).some((n) => n.tipo === 'Chefe')) chegou = true;
    const antes = t;
    t = bot.passo(t);
    if (t.combate && t.combate.desafioId === 'final-do-samba') progresso = 1 - t.combate.problema / t.combate.problemaMax;
    if (antes.status === 'semana' && t.status !== 'semana') {
      const h = t.historico.at(-1)!;
      perdaPorLinha.push({
        linha: antes.mapa.nos[antes.posicao!].linha,
        tipo: antes.mapa.nos[antes.posicao!].tipo,
        perda: h.comunidadePerdida,
        demitido: t.status === 'demitido',
      });
    }
  }
  const ultimo = t.historico.at(-1);
  const venceu = t.status === 'fimDeAto' && ultimo?.resultado === 'vitoria';
  const linhaAtual = t.posicao ? t.mapa.nos[t.posicao].linha : 0;
  return {
    semanasVivas: linhaAtual + 1,
    demitidoNaSemana: t.status === 'demitido' ? linhaAtual + 1 : null,
    chegouNoChefe: chegou,
    venceuChefe: venceu,
    progressoChefe: venceu ? 1 : progresso,
    comunidadeFinal: t.comunidade / t.comunidadeMax,
    preparoTotal: Object.values(t.preparo).reduce((a, b) => a + b, 0),
    caixaFinal: t.caixa,
    cartas: t.baralho.length,
    perdaPorLinha,
  };
}

/**
 * Nota de um ato para o treino: vencer a final vale 1; perder vale o quanto do problema da final foi resolvido
 * (até 0,5); ser demitido antes vale um pouco por semana sobrevivida. Comunidade e Preparo desempatam.
 */
export function notaAto(r: ResultadoAto, linhas = 13): number {
  const base = r.venceuChefe ? 1 : r.chegouNoChefe ? 0.25 + 0.4 * r.progressoChefe : (0.2 * r.semanasVivas) / linhas;
  return base + 0.1 * r.comunidadeFinal + 0.0005 * r.preparoTotal;
}
