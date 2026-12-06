import { carta, podeMelhorar } from '../content/cartas';
import { CHEFE_ATO_1, COMUNS_FIM, COMUNS_INICIO, CRISES, desafio, SEMANAS_DE_INICIO } from '../content/desafios';
import { evento, LISTA_EVENTOS } from '../content/eventos';
import { PATUAS_TEMPORADA, patua } from '../content/patuas';
import { DIVISOES } from '../content/divisoes';
import { staff } from '../content/staff';
import { aplicarAcao, iniciarCombate, type AcaoCombate } from './combate';
import { gerarMapa, proximosNos, type Mapa } from './mapa';
import { PITY_INICIAL, poolDaEscola, sortearOferta } from './recompensas';
import { escolher, inteiro, proximo, semente as gerarSemente } from './rng';
import { QUESITOS, type CombateState, type DesafioDef, type EscolaDef, type Quesito, type Sinergia } from './tipos';

/**
 * Uma temporada (fase 2: o Ato 1). O jogador sobe o mapa semana a semana até o chefe.
 * Cada nó é uma semana: combate, evento, patrocínio, fornecedores ou folga.
 */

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
  /** Patuá de temporada ganho nas crises e no chefe. */
  patua: string | null;
}

export interface ItemLoja {
  id: string;
  preco: number;
  vendido: boolean;
}

export interface Loja {
  cartas: ItemLoja[];
  patua: ItemLoja | null;
  precoDispensa: number;
  dispensou: boolean;
}

export type StatusTemporada =
  | 'mapa'
  | 'semana'
  | 'recompensa'
  | 'evento'
  | 'folga'
  | 'fornecedores'
  | 'fimDeAto'
  | 'demitido';

export interface TemporadaState {
  semente: string;
  rng: number;
  escola: EscolaDef;
  staff: string[];
  ato: number;
  semana: number;
  comunidade: number;
  comunidadeMax: number;
  caixa: number;
  baralho: string[];
  patuas: string[];
  preparo: Record<Quesito, number>;
  empolgacaoGuardada: number;
  pity: number;
  dispensas: number;
  status: StatusTemporada;
  mapa: Mapa;
  posicao: string | null;
  visitados: string[];
  combate: CombateState | null;
  recompensa: Recompensa | null;
  evento: string | null;
  eventosVistos: string[];
  loja: Loja | null;
  historico: ResultadoSemana[];
  /** Mensagem curta mostrada no mapa depois de um nó sem tela própria (patrocínio). */
  aviso: string | null;
  /** Chance (%) de o próximo "?" virar semana de combate. Sobe a cada evento sem combate. */
  chanceCombateEvento: number;
}

export const PREPARO_VITORIA = { Comum: 10, Crise: 18, Chefe: 25 } as const;
export const PREPARO_SEM_PERDA = 4;
export const PREPARO_DERROTA = -3;
export const CAIXA_VITORIA = { Comum: [10000, 20000], Crise: [35000, 45000], Chefe: [80000, 100000] } as const;
export const FOLGA_CURA = 0.3;
export const FOLGA_ENSAIO = 4;
/**
 * Enquanto o desfile (fase 3) não existe, o Preparo pesa na final do Ato 1: cada quesito que chega
 * com menos de PREPARO_MINIMO_FINAL soma PROBLEMA_POR_QUESITO ao Problema da final. Fugir de combate custa.
 */
export const PREPARO_MINIMO_FINAL = 10;
export const PROBLEMA_POR_QUESITO = 10;

export function quesitosDescobertos(t: Pick<TemporadaState, 'preparo'>): Quesito[] {
  return QUESITOS.filter((q) => t.preparo[q] < PREPARO_MINIMO_FINAL);
}
export const PATROCINIO_CAIXA = 20000;
export const PRECO_CARTA = { Comum: 25000, Incomum: 45000, Rara: 80000 } as const;
export const PRECO_PATUA = 110000;
export const DISPENSA_BASE = 30000;
export const DISPENSA_PASSO = 10000;
/** Como no "?" do StS: 10% de virar combate, +10 p.p. a cada evento que não virou, volta a 10% quando vira. */
export const CHANCE_COMBATE_EVENTO = { inicial: 10, passo: 10 } as const;

// ---------------------------------------------------------------------------
// Início
// ---------------------------------------------------------------------------

export function baralhoInicial(escola: EscolaDef, staffIds: readonly string[]): string[] {
  return [...escola.baralhoIdentidade, ...staffIds.flatMap((id) => staff(id).cartas)];
}

export function sinergias(t: Pick<TemporadaState, 'staff'>): Sinergia[] {
  return t.staff.map((id) => staff(id).sinergia);
}

export function novaTemporada(escola: EscolaDef, semente: string, carnavalescoId = escola.carnavalescos[0]): TemporadaState {
  if (!escola.carnavalescos.includes(carnavalescoId)) throw new Error('Carnavalesco não disponível para a escola.');
  const staffIds = [...escola.staffFixo, carnavalescoId];
  const preparo = Object.fromEntries(QUESITOS.map((q) => [q, 0])) as Record<Quesito, number>;
  const m = gerarMapa(gerarSemente(semente), DIVISOES[escola.divisao]);
  const t: TemporadaState = {
    semente,
    rng: m.rng,
    escola,
    staff: staffIds,
    ato: 1,
    semana: 1,
    comunidade: escola.comunidadeMax,
    comunidadeMax: escola.comunidadeMax,
    caixa: escola.caixaInicial,
    baralho: baralhoInicial(escola, staffIds),
    patuas: [escola.patuaInicial],
    preparo,
    empolgacaoGuardada: 0,
    pity: PITY_INICIAL,
    dispensas: 0,
    status: 'mapa',
    mapa: m.mapa,
    posicao: null,
    visitados: [],
    combate: null,
    recompensa: null,
    evento: null,
    eventosVistos: [],
    loja: null,
    historico: [],
    aviso: null,
    chanceCombateEvento: CHANCE_COMBATE_EVENTO.inicial,
  };
  revelarOpcoes(t);
  return t;
}

// ---------------------------------------------------------------------------
// Mapa
// ---------------------------------------------------------------------------

export function escolherNo(estado: TemporadaState, noId: string): TemporadaState {
  if (estado.status !== 'mapa') throw new Error('Não é hora de escolher o caminho.');
  if (!proximosNos(estado.mapa, estado.posicao).some((n) => n.id === noId)) throw new Error('Esse caminho não está ligado ao atual.');
  const t = structuredClone(estado);
  const no = t.mapa.nos[noId];
  t.posicao = noId;
  t.visitados.push(noId);
  t.aviso = null;

  switch (no.tipo) {
    case 'Comum':
    case 'Crise':
    case 'Chefe':
      iniciarSemana(t, no.tipo);
      break;
    case 'Evento': {
      const rolagem = inteiro(t.rng, 1, 100);
      t.rng = rolagem.rng;
      if (rolagem.valor <= t.chanceCombateEvento) {
        t.chanceCombateEvento = CHANCE_COMBATE_EVENTO.inicial;
        const d = sortearDesafioComum(t, []);
        t.mapa.nos[noId].desafioId = d;
        iniciarSemana(t, 'Comum');
        t.aviso = `O imprevisto virou semana de combate: ${desafio(d).nome}.`;
        break;
      }
      t.chanceCombateEvento += CHANCE_COMBATE_EVENTO.passo;
      const naoVistos = LISTA_EVENTOS.filter((e) => !t.eventosVistos.includes(e.id));
      const e = escolher(t.rng, naoVistos.length > 0 ? naoVistos : LISTA_EVENTOS);
      t.rng = e.rng;
      t.evento = e.valor.id;
      t.eventosVistos.push(e.valor.id);
      t.status = 'evento';
      break;
    }
    case 'Patrocinio': {
      const novo = sortearPatua(t);
      t.caixa += PATROCINIO_CAIXA;
      t.aviso = novo
        ? `Um padrinho apareceu: R$ ${PATROCINIO_CAIXA / 1000} mil e o patuá ${patua(novo).nome}.`
        : `Um padrinho apareceu: R$ ${PATROCINIO_CAIXA / 1000} mil.`;
      concluirNo(t);
      break;
    }
    case 'Fornecedores':
      t.loja = gerarLoja(t);
      t.status = 'fornecedores';
      break;
    case 'Folga':
      t.status = 'folga';
      break;
  }
  return t;
}

/**
 * Sorteia o desafio de cada semana de combate que acabou de aparecer à frente do jogador.
 * Assim a escolha do caminho mostra quais quesitos cada semana prepara.
 */
function revelarOpcoes(t: TemporadaState): void {
  const usadosAgora: string[] = [];
  for (const n of proximosNos(t.mapa, t.posicao)) {
    if (n.desafioId) {
      usadosAgora.push(n.desafioId);
      continue;
    }
    if (n.tipo === 'Chefe') {
      t.mapa.nos[n.id].desafioId = CHEFE_ATO_1;
      continue;
    }
    if (n.tipo !== 'Comum' && n.tipo !== 'Crise') continue;
    const id = n.tipo === 'Crise' ? sortear(t, CRISES, usadosAgora) : sortearDesafioComum(t, usadosAgora);
    t.mapa.nos[n.id].desafioId = id;
    usadosAgora.push(id);
  }
}

/** Semana comum do grupo certo da fase do ato (começo nas 3 primeiras, fim depois). */
function sortearDesafioComum(t: TemporadaState, usadosAgora: readonly string[]): string {
  const comunsJogadas = t.historico.filter((h) => desafio(h.desafioId).tipo === 'Comum').length;
  return sortear(t, comunsJogadas < SEMANAS_DE_INICIO ? COMUNS_INICIO : COMUNS_FIM, usadosAgora);
}

/** Evita repetir desafio no ato e entre as opções da mesma semana enquanto houver nome novo. */
function sortear(t: TemporadaState, base: readonly DesafioDef[], usadosAgora: readonly string[]): string {
  const jaVistos = t.historico.map((h) => h.desafioId);
  const novos = base.filter((d) => !jaVistos.includes(d.id) && !usadosAgora.includes(d.id));
  const pool = novos.length > 0 ? novos : base.filter((d) => !usadosAgora.includes(d.id));
  const d = escolher(t.rng, pool.length > 0 ? pool : base);
  t.rng = d.rng;
  return d.valor.id;
}

function iniciarSemana(t: TemporadaState, tipo: 'Comum' | 'Crise' | 'Chefe'): void {
  const desafioId = t.mapa.nos[t.posicao!].desafioId ?? (tipo === 'Chefe' ? CHEFE_ATO_1 : COMUNS_INICIO[0].id);
  const r = proximo(t.rng);
  t.rng = r.rng;
  t.combate = iniciarCombate({
    rng: Math.floor(r.valor * 2 ** 31),
    desafioId,
    baralho: t.baralho,
    comunidade: t.comunidade,
    comunidadeMax: t.comunidadeMax,
    caixa: t.caixa,
    energiaMax: t.escola.energiaMax,
    patuas: t.patuas,
    problemaExtra: tipo === 'Chefe' ? quesitosDescobertos(t).length * PROBLEMA_POR_QUESITO : 0,
  });
  if (tipo === 'Chefe') {
    const faltam = quesitosDescobertos(t).length;
    t.aviso =
      faltam === 0
        ? 'Todos os quesitos chegaram preparados: a final começa sem Problema extra.'
        : `${faltam} quesito${faltam > 1 ? 's chegaram' : ' chegou'} com menos de ${PREPARO_MINIMO_FINAL} de Preparo: +${faltam * PROBLEMA_POR_QUESITO} de Problema na final.`;
  }
  t.status = 'semana';
}

/** Passa a semana: entra a receita fixa e volta ao mapa. */
function concluirNo(t: TemporadaState): void {
  t.semana += 1;
  t.caixa += receitaSemanal(t);
  t.combate = null;
  t.evento = null;
  t.loja = null;
  t.recompensa = null;
  t.status = 'mapa';
  revelarOpcoes(t);
}

export function receitaSemanal(t: Pick<TemporadaState, 'escola' | 'patuas'>): number {
  return t.escola.receitaSemanal + t.patuas.reduce((n, id) => n + (patua(id).receitaExtra ?? 0), 0);
}

function sortearPatua(t: TemporadaState): string | null {
  const disponiveis = PATUAS_TEMPORADA.filter((p) => !t.patuas.includes(p.id));
  if (disponiveis.length === 0) return null;
  const e = escolher(t.rng, disponiveis);
  t.rng = e.rng;
  t.patuas.push(e.valor.id);
  return e.valor.id;
}

// ---------------------------------------------------------------------------
// Semana (combate)
// ---------------------------------------------------------------------------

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

  t.aviso = null;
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
    // Perder o chefe também encerra o ato: a final aconteceu, só não do jeito certo.
    if (d.tipo === 'Chefe') {
      t.combate = null;
      t.status = 'fimDeAto';
      return t;
    }
    concluirNo(t);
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

  const oferta = sortearOferta(t.rng, t.pity, d.tipo, 3, poolDaEscola(sinergias(t)));
  t.rng = oferta.rng;
  t.pity = oferta.pity;

  const cura = t.patuas.reduce((n, id) => n + (patua(id).curaVitoria ?? 0), 0);
  if (cura > 0) t.comunidade = Math.min(t.comunidadeMax, t.comunidade + cura);

  const novoPatua = d.tipo === 'Comum' ? null : sortearPatua(t);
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
  const foiChefe = ultimo && desafio(ultimo.desafioId).tipo === 'Chefe';
  if (foiChefe) {
    t.recompensa = null;
    t.combate = null;
    t.status = 'fimDeAto';
    return t;
  }
  concluirNo(t);
  return t;
}

// ---------------------------------------------------------------------------
// Evento
// ---------------------------------------------------------------------------

export function podeEscolherOpcaoEvento(t: TemporadaState, indice: number): boolean {
  if (!t.evento) return false;
  const op = evento(t.evento).opcoes[indice];
  if (!op) return false;
  const custo = op.efeitos.reduce((n, e) => (e.k === 'caixa' && e.n < 0 ? n - e.n : n), 0);
  return custo <= t.caixa;
}

export function escolherOpcaoEvento(estado: TemporadaState, indice: number): TemporadaState {
  if (estado.status !== 'evento' || !estado.evento) throw new Error('Nenhum evento em andamento.');
  if (!podeEscolherOpcaoEvento(estado, indice)) throw new Error('Caixa insuficiente para essa opção.');
  const t = structuredClone(estado);
  const op = evento(t.evento!).opcoes[indice];
  const partes: string[] = [];
  for (const e of op.efeitos) {
    switch (e.k) {
      case 'comunidade':
        t.comunidade = Math.max(0, Math.min(t.comunidadeMax, t.comunidade + e.n));
        break;
      case 'comunidadeMax':
        t.comunidadeMax += e.n;
        t.comunidade += e.n;
        break;
      case 'caixa':
        t.caixa += e.n;
        break;
      case 'carta':
        t.baralho.push(e.id);
        break;
      case 'preparo':
        t.preparo[e.quesito] += e.n;
        break;
      case 'preparoTodos':
        for (const q of QUESITOS) t.preparo[q] += e.n;
        break;
      case 'patua': {
        const novo = sortearPatua(t);
        if (novo) partes.push(`Novo patuá: ${patua(novo).nome}.`);
        break;
      }
    }
  }
  if (t.comunidade <= 0) {
    t.status = 'demitido';
    return t;
  }
  t.aviso = [op.consequencia, ...partes].join(' ');
  concluirNo(t);
  return t;
}

// ---------------------------------------------------------------------------
// Folga
// ---------------------------------------------------------------------------

/** Descansar, fazer ensaio geral ou melhorar uma carta do baralho (pelo índice). */
export type EscolhaFolga = 'descansar' | 'ensaiar' | { melhorar: number };

export function escolherFolga(estado: TemporadaState, escolha: EscolhaFolga): TemporadaState {
  if (estado.status !== 'folga') throw new Error('Não é dia de folga.');
  const t = structuredClone(estado);
  if (typeof escolha === 'object') {
    const id = t.baralho[escolha.melhorar];
    if (!id || !podeMelhorar(id)) throw new Error('Essa carta não pode ser melhorada.');
    t.baralho[escolha.melhorar] = `${id}+`;
    t.aviso = `Ensaio de aperfeiçoamento: ${carta(id).nome} virou ${carta(`${id}+`).nome}.`;
  } else if (escolha === 'descansar') {
    const cura = Math.round(t.comunidadeMax * FOLGA_CURA);
    t.comunidade = Math.min(t.comunidadeMax, t.comunidade + cura);
    t.aviso = `A escola descansou: +${cura} de Comunidade.`;
  } else {
    for (const q of QUESITOS) t.preparo[q] += FOLGA_ENSAIO;
    t.aviso = `Ensaio geral: +${FOLGA_ENSAIO} de Preparo em todos os quesitos.`;
  }
  concluirNo(t);
  return t;
}

// ---------------------------------------------------------------------------
// Fornecedores (loja)
// ---------------------------------------------------------------------------

function gerarLoja(t: TemporadaState): Loja {
  const oferta = sortearOferta(t.rng, PITY_INICIAL, 'Crise', 5, poolDaEscola(sinergias(t)));
  t.rng = oferta.rng;
  const cartas = oferta.cartas.map((id) => {
    const r = carta(id).raridade as keyof typeof PRECO_CARTA;
    const v = inteiro(t.rng, 90, 110);
    t.rng = v.rng;
    return { id, preco: Math.round((PRECO_CARTA[r] * v.valor) / 100 / 1000) * 1000, vendido: false };
  });
  const disponiveis = PATUAS_TEMPORADA.filter((p) => !t.patuas.includes(p.id));
  let patuaLoja: ItemLoja | null = null;
  if (disponiveis.length > 0) {
    const e = escolher(t.rng, disponiveis);
    t.rng = e.rng;
    patuaLoja = { id: e.valor.id, preco: PRECO_PATUA, vendido: false };
  }
  return {
    cartas,
    patua: patuaLoja,
    precoDispensa: DISPENSA_BASE + DISPENSA_PASSO * t.dispensas,
    dispensou: false,
  };
}

export function comprarCarta(estado: TemporadaState, indice: number): TemporadaState {
  if (estado.status !== 'fornecedores' || !estado.loja) throw new Error('Os fornecedores não estão abertos.');
  const item = estado.loja.cartas[indice];
  if (!item || item.vendido) throw new Error('Carta indisponível.');
  if (item.preco > estado.caixa) throw new Error('Caixa insuficiente.');
  const t = structuredClone(estado);
  t.caixa -= item.preco;
  t.loja!.cartas[indice].vendido = true;
  t.baralho.push(item.id);
  return t;
}

export function comprarPatua(estado: TemporadaState): TemporadaState {
  if (estado.status !== 'fornecedores' || !estado.loja?.patua) throw new Error('Patuá indisponível.');
  const item = estado.loja.patua;
  if (item.vendido) throw new Error('Patuá já vendido.');
  if (item.preco > estado.caixa) throw new Error('Caixa insuficiente.');
  const t = structuredClone(estado);
  t.caixa -= item.preco;
  t.loja!.patua!.vendido = true;
  t.patuas.push(item.id);
  return t;
}

/** Cartas do staff só saem do baralho quando o profissional sai da escola. */
export function podeDispensar(t: TemporadaState, indiceBaralho: number): boolean {
  const id = t.baralho[indiceBaralho];
  if (!id || !t.loja || t.loja.dispensou || t.loja.precoDispensa > t.caixa) return false;
  const doStaff = t.staff.flatMap((s) => staff(s).cartas);
  return !doStaff.includes(id.replace(/\+$/, ''));
}

export function dispensarCarta(estado: TemporadaState, indiceBaralho: number): TemporadaState {
  if (estado.status !== 'fornecedores' || !estado.loja) throw new Error('Os fornecedores não estão abertos.');
  if (!podeDispensar(estado, indiceBaralho)) throw new Error('Não dá para dispensar essa carta agora.');
  const t = structuredClone(estado);
  t.caixa -= t.loja!.precoDispensa;
  t.baralho.splice(indiceBaralho, 1);
  t.loja!.dispensou = true;
  t.dispensas += 1;
  return t;
}

export function sairDosFornecedores(estado: TemporadaState): TemporadaState {
  if (estado.status !== 'fornecedores') throw new Error('Os fornecedores não estão abertos.');
  const t = structuredClone(estado);
  concluirNo(t);
  return t;
}
