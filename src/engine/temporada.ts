import { CRISES, DESAFIOS_COMUNS, desafio } from '../content/desafios';
import { PATUAS_TEMPORADA, patua } from '../content/patuas';
import { aplicarAcao, iniciarCombate, type AcaoCombate } from './combate';
import { PITY_INICIAL, sortearOferta } from './recompensas';
import { escolher, inteiro, proximo, semente as gerarSemente } from './rng';
import { QUESITOS, type CombateState, type EscolaDef, type Quesito } from './tipos';

/**
 * Sequência de semanas da fase 1 (modo treino).
 * A cada semana o jogador escolhe entre 2 ou 3 caminhos, joga o combate e recebe a recompensa.
 * O mapa de verdade, com atos e chefes, entra na fase 2.
 */

export type Opcao = { tipo: 'Desafio'; desafioId: string } | { tipo: 'Folga' };

export interface ResultadoSemana {
  semana: number;
  desafioId: string;
  resultado: 'vitoria' | 'derrota' | 'demitido';
  turnos: number;
  comunidadePerdida: number;
  cartaEscolhida: string | null;
}

export interface Recompensa {
  cartas: string[];
  /** Prêmio da vitória, além da receita semanal. */
  caixa: number;
  preparo: Partial<Record<Quesito, number>>;
  /** Patuá de temporada ganho nas crises. */
  patua: string | null;
}

export type StatusTemporada = 'escolhendo' | 'semana' | 'recompensa' | 'demitido';

export interface TemporadaState {
  semente: string;
  rng: number;
  escola: EscolaDef;
  semana: number;
  comunidade: number;
  comunidadeMax: number;
  caixa: number;
  baralho: string[];
  patuas: string[];
  preparo: Record<Quesito, number>;
  empolgacaoGuardada: number;
  pity: number;
  status: StatusTemporada;
  opcoes: Opcao[];
  combate: CombateState | null;
  recompensa: Recompensa | null;
  historico: ResultadoSemana[];
}

export const PREPARO_VITORIA = { Comum: 10, Crise: 18 } as const;
export const PREPARO_SEM_PERDA = 4;
export const PREPARO_DERROTA = -3;
export const CAIXA_VITORIA = { Comum: [10000, 20000], Crise: [35000, 45000] } as const;
export const FOLGA_CURA = 0.3;
export const SEMANA_PRIMEIRA_CRISE = 3;
export const CHANCE_CRISE = 0.35;
export const FOLGA_A_CADA = 4;

export function novaTemporada(escola: EscolaDef, semente: string): TemporadaState {
  const preparo = Object.fromEntries(QUESITOS.map((q) => [q, 0])) as Record<Quesito, number>;
  const t: TemporadaState = {
    semente,
    rng: gerarSemente(semente),
    escola,
    semana: 1,
    comunidade: escola.comunidadeMax,
    comunidadeMax: escola.comunidadeMax,
    caixa: escola.caixaInicial,
    baralho: [...escola.baralhoInicial],
    patuas: [escola.patuaInicial],
    preparo,
    empolgacaoGuardada: 0,
    pity: PITY_INICIAL,
    status: 'escolhendo',
    opcoes: [],
    combate: null,
    recompensa: null,
    historico: [],
  };
  gerarOpcoes(t);
  return t;
}

function gerarOpcoes(t: TemporadaState): void {
  const ultimo = t.historico.at(-1)?.desafioId;
  const comuns = DESAFIOS_COMUNS.filter((d) => d.id !== ultimo);

  const a = escolher(t.rng, comuns);
  t.rng = a.rng;
  const restantes = comuns.filter((d) => d.id !== a.valor.id);

  let segunda: string;
  const rolagem = proximo(t.rng);
  t.rng = rolagem.rng;
  if (t.semana >= SEMANA_PRIMEIRA_CRISE && rolagem.valor < CHANCE_CRISE) {
    const c = escolher(t.rng, CRISES);
    t.rng = c.rng;
    segunda = c.valor.id;
  } else {
    const b = escolher(t.rng, restantes);
    t.rng = b.rng;
    segunda = b.valor.id;
  }

  t.opcoes = [
    { tipo: 'Desafio', desafioId: a.valor.id },
    { tipo: 'Desafio', desafioId: segunda },
  ];
  if (t.semana % FOLGA_A_CADA === 0) t.opcoes.push({ tipo: 'Folga' });
}

export function escolherOpcao(estado: TemporadaState, indice: number): TemporadaState {
  if (estado.status !== 'escolhendo') throw new Error('Não é hora de escolher o caminho.');
  const opcao = estado.opcoes[indice];
  if (!opcao) throw new Error('Opção inválida.');
  const t = structuredClone(estado);

  if (opcao.tipo === 'Folga') {
    const cura = Math.round(t.comunidadeMax * FOLGA_CURA);
    t.comunidade = Math.min(t.comunidadeMax, t.comunidade + cura);
    avancarSemana(t);
    return t;
  }

  const rng = proximo(t.rng);
  t.rng = rng.rng;
  t.combate = iniciarCombate({
    rng: Math.floor(rng.valor * 2 ** 31),
    desafioId: opcao.desafioId,
    baralho: t.baralho,
    comunidade: t.comunidade,
    comunidadeMax: t.comunidadeMax,
    caixa: t.caixa,
    energiaMax: t.escola.energiaMax,
    patuas: t.patuas,
  });
  t.status = 'semana';
  return t;
}

export function acaoNaSemana(estado: TemporadaState, acao: AcaoCombate): TemporadaState {
  if (estado.status !== 'semana' || !estado.combate) throw new Error('Nenhuma semana em andamento.');
  const combate = aplicarAcao(estado.combate, acao);
  const t = { ...estado, combate };
  if (combate.status === 'emCurso') return t;
  return encerrarSemana(t, combate);
}

function encerrarSemana(estado: TemporadaState, c: CombateState): TemporadaState {
  const t = structuredClone(estado);
  const d = desafio(c.desafioId);
  const comunidadePerdida = Math.max(0, c.comunidadeInicial - c.comunidade);

  t.comunidade = c.comunidade;
  t.caixa = c.caixa;
  t.empolgacaoGuardada += c.empolgacao;
  t.historico.push({
    semana: t.semana,
    desafioId: d.id,
    resultado: c.status as ResultadoSemana['resultado'],
    turnos: c.turno,
    comunidadePerdida,
    cartaEscolhida: null,
  });

  if (c.status === 'demitido') {
    t.status = 'demitido';
    return t;
  }

  if (c.status === 'derrota') {
    for (const q of d.quesitos) t.preparo[q] = Math.max(0, t.preparo[q] + PREPARO_DERROTA);
    t.combate = null;
    t.status = 'escolhendo';
    avancarSemana(t);
    return t;
  }

  // Vitória.
  const ganho = PREPARO_VITORIA[d.tipo] + (comunidadePerdida === 0 ? PREPARO_SEM_PERDA : 0);
  const preparo: Partial<Record<Quesito, number>> = {};
  for (const q of d.quesitos) {
    t.preparo[q] += ganho;
    preparo[q] = ganho;
  }
  const [min, max] = CAIXA_VITORIA[d.tipo];
  const dinheiro = inteiro(t.rng, min / 1000, max / 1000);
  t.rng = dinheiro.rng;
  t.caixa += dinheiro.valor * 1000;

  const oferta = sortearOferta(t.rng, t.pity, d.tipo);
  t.rng = oferta.rng;
  t.pity = oferta.pity;

  const cura = t.patuas.reduce((n, id) => n + (patua(id).curaVitoria ?? 0), 0);
  if (cura > 0) t.comunidade = Math.min(t.comunidadeMax, t.comunidade + cura);

  let novoPatua: string | null = null;
  const disponiveis = PATUAS_TEMPORADA.filter((p) => !t.patuas.includes(p.id));
  if (d.tipo === 'Crise' && disponiveis.length > 0) {
    const e = escolher(t.rng, disponiveis);
    t.rng = e.rng;
    novoPatua = e.valor.id;
    t.patuas.push(novoPatua);
  }

  t.recompensa = { cartas: oferta.cartas, caixa: dinheiro.valor * 1000, preparo, patua: novoPatua };
  t.status = 'recompensa';
  return t;
}

/** Escolhe uma carta da recompensa, ou null para pular. */
export function escolherRecompensa(estado: TemporadaState, cartaId: string | null): TemporadaState {
  if (estado.status !== 'recompensa' || !estado.recompensa) throw new Error('Não há recompensa pendente.');
  if (cartaId !== null && !estado.recompensa.cartas.includes(cartaId)) throw new Error('Carta fora da oferta.');
  const t = structuredClone(estado);
  if (cartaId) t.baralho.push(cartaId);
  const ultimo = t.historico.at(-1);
  if (ultimo) ultimo.cartaEscolhida = cartaId;
  t.recompensa = null;
  t.combate = null;
  t.status = 'escolhendo';
  avancarSemana(t);
  return t;
}

export function receitaSemanal(t: TemporadaState): number {
  return t.escola.receitaSemanal + t.patuas.reduce((n, id) => n + (patua(id).receitaExtra ?? 0), 0);
}

/** Passa a semana: entra a receita fixa e saem as opções novas. */
function avancarSemana(t: TemporadaState): void {
  t.semana += 1;
  t.caixa += receitaSemanal(t);
  gerarOpcoes(t);
}
