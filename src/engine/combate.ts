import { carta } from '../content/cartas';
import { desafio } from '../content/desafios';
import { patua } from '../content/patuas';
import { REGRAS } from './regras';
import { embaralhar, inteiro } from './rng';
import type { AcaoDesafio, CartaDef, CartaInst, CombateState, Condicao, Efeito } from './tipos';

export const MAO_INICIAL = 5;
export const MAO_MAXIMA = 10;
/** Limite de cartas de Cansaço que um desafio pode colocar por semana (para não travar o turno). */
export const CANSACO_MAXIMO = 2;

export interface ParamsCombate {
  rng: number;
  desafioId: string;
  baralho: readonly string[];
  comunidade: number;
  comunidadeMax: number;
  caixa: number;
  energiaMax: number;
  /** Patuás ativos (de escola e de temporada). */
  patuas?: readonly string[];
  /** Problema a mais no começo (a final cresce com os quesitos que chegaram sem preparo). */
  problemaExtra?: number;
}

/** Ações que o jogador pode despachar durante a semana. */
export type AcaoCombate = { tipo: 'jogar'; uid: string } | { tipo: 'encerrarTurno' };

// ---------------------------------------------------------------------------
// Início
// ---------------------------------------------------------------------------

export function iniciarCombate(p: ParamsCombate): CombateState {
  const d = desafio(p.desafioId);
  const instancias: CartaInst[] = p.baralho.map((defId, i) => ({ uid: `c${i}`, defId }));
  const emb = embaralhar(p.rng, instancias);

  const s: CombateState = {
    rng: emb.rng,
    desafioId: d.id,
    problema: d.problema + (p.problemaExtra ?? 0),
    problemaMax: d.problema + (p.problemaExtra ?? 0),
    prazo: d.prazo,
    turno: 1,
    intencaoIdx: 0,
    pressao: 0,
    cansacoAdicionado: 0,
    comunidade: p.comunidade,
    comunidadeMax: p.comunidadeMax,
    comunidadeInicial: p.comunidade,
    caixa: p.caixa,
    energia: p.energiaMax,
    energiaMax: p.energiaMax,
    protecao: 0,
    axe: 0,
    cadencia: 0,
    material: 0,
    firmeza: 0,
    axeTurno: 0,
    desafioVulneravel: 0,
    desafioFraco: 0,
    voceVulneravel: 0,
    voceFraco: 0,
    manterProtecao: false,
    aoExaurir: { protecao: 0, compra: 0 },
    aoPerderComunidade: { axe: 0 },
    empolgacao: 0,
    porTurno: { axe: 0, empolgacao: 0, protecao: 0, material: 0, compra: 0, energia: 0, firmeza: 0, caixa: 0 },
    travas: {},
    travasProximo: {},
    menosCompraProximo: 0,
    compra: emb.valor,
    mao: [],
    descarte: [],
    exaustas: [],
    jogadasNoTurno: {},
    proximoUid: instancias.length,
    status: 'emCurso',
    log: [`Semana: ${d.nome}.`],
  };
  inicioDeTurno(s);
  for (const id of p.patuas ?? []) {
    const pt = patua(id);
    if (!pt.inicioSemana) continue;
    aplicarEfeitos(s, PSEUDO_CARTA, pt.inicioSemana);
    s.log.push(`${pt.nome}: ${pt.texto}`);
  }
  return s;
}

/** Usada para aplicar efeitos que não vêm de carta (patuás). */
const PSEUDO_CARTA: CartaDef = {
  id: '_patua',
  nome: 'Patuá',
  tipo: 'Habilidade',
  raridade: 'Status',
  custo: 0,
  tags: [],
  efeitos: [],
  origem: 'Patuá',
  texto: '',
};

// ---------------------------------------------------------------------------
// Despacho
// ---------------------------------------------------------------------------

export function aplicarAcao(estado: CombateState, acao: AcaoCombate): CombateState {
  return acao.tipo === 'jogar' ? jogarCarta(estado, acao.uid) : encerrarTurno(estado);
}

export interface Jogabilidade {
  ok: boolean;
  motivo?: string;
}

export function podeJogar(s: CombateState, uid: string): Jogabilidade {
  if (s.status !== 'emCurso') return { ok: false, motivo: 'A semana já terminou.' };
  const inst = s.mao.find((c) => c.uid === uid);
  if (!inst) return { ok: false, motivo: 'A carta não está na mão.' };
  const def = carta(inst.defId);
  if (def.tipo === 'Status' && !def.jogavel) return { ok: false, motivo: 'Cartas de status não podem ser jogadas.' };
  if (custoEfetivo(s, def) > s.energia) return { ok: false, motivo: 'Energia insuficiente.' };
  if ((def.custoVerba ?? 0) > s.caixa) return { ok: false, motivo: 'Caixa insuficiente.' };
  const custoComunidade = def.efeitos.reduce((t, e) => (e.k === 'comunidade' && e.n < 0 ? t - e.n : t), 0);
  if (custoComunidade > 0 && custoComunidade >= s.comunidade) return { ok: false, motivo: 'Comunidade insuficiente.' };
  return { ok: true };
}

/** Custo de energia já com as travas do desafio. */
export function custoEfetivo(s: CombateState, def: CartaDef): number {
  const extra = def.tags.reduce((m, t) => Math.max(m, s.travas[t] ?? 0), 0);
  return def.custo + extra;
}

export function jogarCarta(estado: CombateState, uid: string): CombateState {
  const check = podeJogar(estado, uid);
  if (!check.ok) throw new Error(check.motivo);

  const s = structuredClone(estado);
  const idx = s.mao.findIndex((c) => c.uid === uid);
  const [inst] = s.mao.splice(idx, 1);
  const def = carta(inst.defId);

  // Custo X (como o Whirlwind do StS): gasta toda a energia e repete os efeitos X vezes (+ bônus da melhoria).
  const x = def.custoX ? s.energia + (def.xBonus ?? 0) : 1;
  s.energia -= def.custoX ? s.energia : custoEfetivo(s, def);
  s.caixa -= def.custoVerba ?? 0;
  for (const tag of def.tags) s.jogadasNoTurno[tag] = (s.jogadasNoTurno[tag] ?? 0) + 1;
  s.log.push(def.custoX ? `Jogou ${def.nome} com X = ${x}.` : `Jogou ${def.nome}.`);

  for (let i = 0; i < x; i++) aplicarEfeitos(s, def, def.efeitos);

  if (def.tipo === 'Poder') s.exaustas.push(inst);
  else if (def.exaure) exaurir(s, inst);
  else if (def.volta && s.mao.length < MAO_MAXIMA) s.mao.push(inst);
  else s.descarte.push(inst);

  verificarFim(s);
  return s;
}

export function encerrarTurno(estado: CombateState): CombateState {
  if (estado.status !== 'emCurso') throw new Error('A semana já terminou.');
  const s = structuredClone(estado);

  // Cartas que punem se ficarem na mão.
  for (const inst of s.mao) {
    const def = carta(inst.defId);
    if (def.fimDeTurnoNaMao) {
      s.log.push(`${def.nome} ficou na mão.`);
      aplicarEfeitos(s, def, def.fimDeTurnoNaMao);
    }
  }
  s.descarte.push(...s.mao.filter((c) => !carta(c.defId).retem));
  s.mao = s.mao.filter((c) => carta(c.defId).retem);
  if (verificarFim(s)) return s;
  // Axé de um turno só (Flex) some aqui.
  s.axe -= s.axeTurno;
  s.axeTurno = 0;

  // Empolgação: resolve sozinha e cai 1 (como o veneno do StS).
  if (s.empolgacao > 0) {
    s.log.push(`A Empolgação da quadra resolveu ${Math.min(s.empolgacao, s.problema)}.`);
    s.problema = Math.max(0, s.problema - s.empolgacao);
    if (REGRAS.empolgacaoCai) s.empolgacao -= 1;
    if (verificarFim(s)) return s;
  }

  // Vez do desafio.
  for (const acao of intencaoAtual(s)) executarAcaoDesafio(s, acao);
  if (verificarFim(s)) return s;
  // Vulnerável e Fraco caem 1 no fim de cada rodada.
  s.desafioVulneravel = Math.max(0, s.desafioVulneravel - 1);
  s.desafioFraco = Math.max(0, s.desafioFraco - 1);
  s.voceVulneravel = Math.max(0, s.voceVulneravel - 1);
  s.voceFraco = Math.max(0, s.voceFraco - 1);

  // Prazo esgotado.
  if (s.turno >= s.prazo) {
    const estrago = estragoDoPrazo(s.problema);
    s.comunidade = Math.max(0, s.comunidade - estrago);
    s.log.push(`O prazo acabou com ${s.problema} de Problema. Perdeu ${estrago} de Comunidade.`);
    s.status = s.comunidade <= 0 ? 'demitido' : 'derrota';
    return s;
  }

  s.turno += 1;
  s.intencaoIdx += 1;
  inicioDeTurno(s);
  return s;
}

/** O Problema que sobra no fim do prazo vira estrago na Comunidade. */
export function estragoDoPrazo(problemaRestante: number): number {
  return Math.ceil(problemaRestante / 3);
}

// ---------------------------------------------------------------------------
// Intenções do desafio
// ---------------------------------------------------------------------------

export function intencaoAtual(s: CombateState): AcaoDesafio[] {
  const d = desafio(s.desafioId);
  return d.padrao[s.intencaoIdx % d.padrao.length];
}

/** Estrago total que o desafio vai causar neste turno, já com Pressão e antes da Proteção. */
export function estragoPrevisto(s: CombateState): number {
  let total = 0;
  let pressao = s.pressao;
  for (const a of intencaoAtual(s)) {
    if (a.k === 'pressao') pressao += a.n;
    if (a.k === 'estrago') total += Math.floor((a.valor + pressao) * fatorEstrago(s)) * (a.vezes ?? 1);
  }
  return total;
}

function executarAcaoDesafio(s: CombateState, a: AcaoDesafio): void {
  switch (a.k) {
    case 'estrago': {
      const vezes = a.vezes ?? 1;
      for (let i = 0; i < vezes; i++) {
        let valor = Math.floor((a.valor + s.pressao) * fatorEstrago(s));
        const bruto = valor;
        const absorvido = Math.min(s.protecao, valor);
        s.protecao -= absorvido;
        valor -= absorvido;
        s.comunidade = Math.max(0, s.comunidade - valor);
        s.log.push(
          absorvido > 0
            ? `O desafio causou ${bruto} de estrago (${absorvido} absorvido). Comunidade −${valor}.`
            : `O desafio causou ${valor} de estrago na Comunidade.`,
        );
      }
      break;
    }
    case 'cansaco': {
      const n = Math.min(a.n, CANSACO_MAXIMO - s.cansacoAdicionado);
      for (let i = 0; i < n; i++) s.descarte.push({ uid: `c${s.proximoUid++}`, defId: 'cansaco' });
      s.cansacoAdicionado += n;
      if (n > 0) s.log.push(`O desafio colocou ${n} Cansaço no seu descarte.`);
      break;
    }
    case 'trava': {
      s.travasProximo[a.tag] = (s.travasProximo[a.tag] ?? 0) + a.n;
      s.log.push(`Travou: cartas de ${a.tag} custam +${a.n} no próximo turno.`);
      break;
    }
    case 'papelada': {
      s.menosCompraProximo += a.n;
      s.log.push(`Papelada: você compra ${a.n} carta a menos no próximo turno.`);
      break;
    }
    case 'pressao': {
      s.pressao += a.n;
      s.log.push(`A pressão subiu: +${a.n} em todo estrago.`);
      break;
    }
    // +1 porque o contador cai no fim desta mesma rodada: dura n turnos seus.
    case 'vulneravel':
      s.voceVulneravel += a.n + 1;
      s.log.push(`Você ficou Vulnerável por ${a.n} turno(s): estrago +50%.`);
      break;
    case 'fraqueza':
      s.voceFraco += a.n + 1;
      s.log.push(`Você ficou Fraco por ${a.n} turno(s): suas cartas resolvem −25%.`);
      break;
  }
}

// ---------------------------------------------------------------------------
// Efeitos das cartas
// ---------------------------------------------------------------------------

function resolucaoBase(s: CombateState, def: CartaDef): number {
  return s.axe + (def.tags.includes('Bateria') ? s.cadencia : 0);
}

/** Vulnerável no desafio: +50%. Você Fraco: −25%. */
export function fatorResolucao(s: Pick<CombateState, 'desafioVulneravel' | 'voceFraco'>): number {
  return (s.desafioVulneravel > 0 ? 1.5 : 1) * (s.voceFraco > 0 ? 0.75 : 1);
}
/** Desafio Fraco: −25%. Você Vulnerável: +50%. */
export function fatorEstrago(s: Pick<CombateState, 'desafioFraco' | 'voceVulneravel'>): number {
  return (s.desafioFraco > 0 ? 0.75 : 1) * (s.voceVulneravel > 0 ? 1.5 : 1);
}

function reduzirProblema(s: CombateState, valor: number): void {
  const v = Math.floor(Math.max(0, valor) * fatorResolucao(s));
  s.problema = Math.max(0, s.problema - v);
  s.log.push(`Resolveu ${v}.`);
}

function condicaoAtende(s: CombateState, c: Condicao): boolean {
  switch (c.k) {
    case 'tagJogadaNoTurno':
      return (s.jogadasNoTurno[c.tag] ?? 0) >= c.minimo;
    case 'materialMinimo':
      return s.material >= c.n;
    case 'caixaMinimo':
      return s.caixa >= c.reais;
  }
}

function aplicarEfeitos(s: CombateState, def: CartaDef, efeitos: readonly Efeito[]): void {
  for (const e of efeitos) aplicarEfeito(s, def, e);
}

function aplicarEfeito(s: CombateState, def: CartaDef, e: Efeito): void {
  switch (e.k) {
    case 'resolver':
      for (let i = 0; i < (e.vezes ?? 1); i++) reduzirProblema(s, e.valor + resolucaoBase(s, def));
      break;
    case 'resolverPorProtecao':
      reduzirProblema(s, Math.floor(s.protecao * e.fator) + resolucaoBase(s, def));
      break;
    case 'firmeza':
      s.firmeza += e.n;
      break;
    case 'axeTurno':
      s.axe += e.n;
      s.axeTurno += e.n;
      break;
    case 'vulneravel':
      s.desafioVulneravel += e.n;
      s.log.push(`O desafio ficou Vulnerável (${s.desafioVulneravel} turnos).`);
      break;
    case 'fraqueza':
      s.desafioFraco += e.n;
      s.log.push(`O desafio ficou Fraco (${s.desafioFraco} turnos).`);
      break;
    case 'exaurirAleatoria':
      for (let i = 0; i < e.n && s.mao.length > 0; i++) {
        const r = inteiro(s.rng, 0, s.mao.length - 1);
        s.rng = r.rng;
        const [inst] = s.mao.splice(r.valor, 1);
        s.log.push(`Exauriu ${carta(inst.defId).nome}.`);
        exaurir(s, inst);
      }
      break;
    case 'multiplicarProtecao':
      s.protecao = Math.floor(s.protecao * e.fator);
      break;
    case 'multiplicarAxe':
      s.axe = Math.floor(s.axe * e.fator);
      break;
    case 'multiplicarMaterial':
      s.material = Math.floor(s.material * e.fator);
      break;
    case 'buscarCarta': {
      const daCarta = (c: CartaInst) => c.defId.replace(/\+$/, '') === e.id;
      if (s.mao.some(daCarta)) break;
      let achou: CartaInst | undefined;
      for (const pilha of [s.compra, s.descarte, s.exaustas]) {
        const i = pilha.findIndex(daCarta);
        if (i >= 0) {
          achou = pilha.splice(i, 1)[0];
          break;
        }
      }
      const inst = achou ?? { uid: `c${s.proximoUid++}`, defId: e.id };
      if (s.mao.length < MAO_MAXIMA) s.mao.push(inst);
      else s.descarte.push(inst);
      break;
    }
    case 'manterProtecao':
      s.manterProtecao = true;
      break;
    case 'caixa':
      s.caixa += e.reais;
      break;
    case 'aoExaurir':
      s.aoExaurir.protecao += e.protecao ?? 0;
      s.aoExaurir.compra += e.compra ?? 0;
      break;
    case 'aoPerderComunidade':
      s.aoPerderComunidade.axe += e.axe;
      break;
    case 'resolverPorMaterial': {
      const fichas = s.material;
      if (e.consome) s.material = 0;
      reduzirProblema(s, fichas * e.porFicha);
      break;
    }
    case 'resolverPorEmpolgacao':
      reduzirProblema(s, Math.floor(s.empolgacao * e.fator) + resolucaoBase(s, def));
      break;
    case 'dispararEmpolgacao':
      for (let i = 0; i < e.vezes; i++) reduzirProblema(s, s.empolgacao);
      break;
    case 'multiplicarEmpolgacao':
      s.empolgacao = Math.floor(s.empolgacao * e.fator);
      break;
    case 'resolverPorBateriaNoTurno':
      reduzirProblema(s, (s.jogadasNoTurno.Bateria ?? 0) * e.porCarta + resolucaoBase(s, def));
      break;
    case 'protecao':
      // Firmeza vale para Proteção de carta, não para a de Poder por turno (como a Destreza do StS).
      s.protecao += Math.max(0, e.valor + (def === PSEUDO_CARTA ? 0 : s.firmeza));
      break;
    case 'comprar':
      comprar(s, e.n);
      break;
    case 'energia':
      s.energia += e.n;
      break;
    case 'axe':
      s.axe += e.n;
      break;
    case 'cadencia':
      s.cadencia += e.n;
      break;
    case 'material':
      s.material += e.n;
      garantirRiscado(s);
      break;
    case 'empolgacao':
      s.empolgacao += e.n;
      break;
    case 'comunidade':
      s.comunidade = Math.max(0, Math.min(s.comunidadeMax, s.comunidade + e.n));
      if (e.n < 0 && s.aoPerderComunidade.axe > 0) s.axe += s.aoPerderComunidade.axe;
      break;
    case 'porTurno':
      s.porTurno[e.recurso] += e.n;
      break;
    case 'se':
      if (condicaoAtende(s, e.cond)) aplicarEfeitos(s, def, e.entao);
      break;
    case 'criarCarta':
      for (let i = 0; i < e.n; i++) {
        const inst = { uid: `c${s.proximoUid++}`, defId: e.id };
        if (s.mao.length < MAO_MAXIMA) s.mao.push(inst);
        else s.descarte.push(inst);
      }
      break;
  }
}

/** Manda a carta para as exaustas e dispara os Poderes de "ao exaurir". */
function exaurir(s: CombateState, inst: CartaInst): void {
  s.exaustas.push(inst);
  if (s.aoExaurir.protecao > 0) s.protecao += s.aoExaurir.protecao;
  if (s.aoExaurir.compra > 0) comprar(s, s.aoExaurir.compra);
}

/**
 * Como a Espada Soberana do Regent: o primeiro Material da semana coloca o Riscado do Carnavalesco na mão.
 * Enquanto ele estiver no baralho da semana, não nasce outro.
 */
export const ID_RISCADO = 'riscado-do-carnavalesco';
function garantirRiscado(s: CombateState): void {
  const tem = [...s.mao, ...s.compra, ...s.descarte].some((c) => c.defId.replace(/\+$/, '') === ID_RISCADO);
  if (tem) return;
  const inst = { uid: `c${s.proximoUid++}`, defId: ID_RISCADO };
  if (s.mao.length < MAO_MAXIMA) s.mao.push(inst);
  else s.descarte.push(inst);
  s.log.push('O carnavalesco pegou o Riscado.');
}

// ---------------------------------------------------------------------------
// Prévia para a tela: quanto a carta resolve se for jogada agora
// ---------------------------------------------------------------------------

/**
 * Soma toda a Resolução que a carta faria se fosse jogada agora, com Axé, Cadência,
 * Material e cartas de Bateria já jogadas no turno. Devolve null se a carta não Resolve.
 * `base` é o mesmo cálculo num turno zerado, para a tela saber se o valor subiu.
 */
export function previaResolucao(s: CombateState, def: CartaDef): { agora: number; base: number } | null {
  const calcular = (axe: number, cadencia: number, material: number, bateria: number, empolgacao: number, protecao: number) => {
    const bonus = axe + (def.tags.includes('Bateria') ? cadencia : 0);
    let total = 0;
    let tem = false;
    let fichas = material;
    for (const e of def.efeitos) {
      if (e.k === 'resolver') {
        total += (e.valor + bonus) * (e.vezes ?? 1);
        tem = true;
      } else if (e.k === 'resolverPorProtecao') {
        total += Math.floor(protecao * e.fator) + bonus;
        tem = true;
      } else if (e.k === 'resolverPorMaterial') {
        total += fichas * e.porFicha;
        if (e.consome) fichas = 0;
        tem = true;
      } else if (e.k === 'dispararEmpolgacao') {
        total += empolgacao * e.vezes;
        tem = true;
      } else if (e.k === 'resolverPorEmpolgacao') {
        total += Math.floor(empolgacao * e.fator) + bonus;
        tem = true;
      } else if (e.k === 'resolverPorBateriaNoTurno') {
        total += (bateria + (def.tags.includes('Bateria') ? 1 : 0)) * e.porCarta + bonus;
        tem = true;
      }
    }
    return tem ? total : null;
  };
  const agora = calcular(s.axe, s.cadencia, s.material, s.jogadasNoTurno.Bateria ?? 0, s.empolgacao, s.protecao);
  if (agora === null) return null;
  const x = vezesX(s, def);
  // Vulnerável/Fraco valem por golpe; aqui é uma aproximação do total.
  return { agora: Math.floor(agora * fatorResolucao(s)) * x, base: calcular(0, 0, 0, 0, 0, 0)! * x };
}

/** Quantas vezes os efeitos se repetem (custo X usa toda a energia atual). */
function vezesX(s: CombateState, def: CartaDef): number {
  return def.custoX ? s.energia + (def.xBonus ?? 0) : 1;
}

/** Quanto a carta protege agora, com a Firmeza; `base` sem Firmeza. Null se a carta não dá Proteção. */
export function previaProtecao(s: CombateState, def: CartaDef): { agora: number; base: number } | null {
  const valores = def.efeitos.filter((e): e is Extract<Efeito, { k: 'protecao' }> => e.k === 'protecao').map((e) => e.valor);
  if (valores.length === 0) return null;
  const x = vezesX(s, def);
  const base = valores.reduce((t, v) => t + v, 0) * x;
  const agora = valores.reduce((t, v) => t + Math.max(0, v + s.firmeza), 0) * x;
  return { agora, base };
}

// ---------------------------------------------------------------------------
// Turno e baralho
// ---------------------------------------------------------------------------

function inicioDeTurno(s: CombateState): void {
  s.energia = s.energiaMax + s.porTurno.energia;
  s.protecao = (s.manterProtecao ? s.protecao : 0) + s.porTurno.protecao;
  s.firmeza += s.porTurno.firmeza;
  s.caixa += s.porTurno.caixa;
  s.axe += s.porTurno.axe;
  s.empolgacao += s.porTurno.empolgacao;
  s.material += s.porTurno.material;
  if (s.porTurno.material > 0) garantirRiscado(s);
  s.jogadasNoTurno = {};
  s.travas = s.travasProximo;
  s.travasProximo = {};
  comprar(s, Math.max(0, MAO_INICIAL + s.porTurno.compra - s.menosCompraProximo));
  s.menosCompraProximo = 0;
}

function comprar(s: CombateState, n: number): void {
  for (let i = 0; i < n; i++) {
    if (s.mao.length >= MAO_MAXIMA) return;
    if (s.compra.length === 0) {
      if (s.descarte.length === 0) return;
      const emb = embaralhar(s.rng, s.descarte);
      s.rng = emb.rng;
      s.compra = emb.valor;
      s.descarte = [];
    }
    s.mao.push(s.compra.shift()!);
  }
}

/** Atualiza o status. Devolve true se a semana acabou. */
function verificarFim(s: CombateState): boolean {
  if (s.status !== 'emCurso') return true;
  if (s.comunidade <= 0) {
    s.status = 'demitido';
    s.log.push('A Comunidade chegou a zero. A diretoria demitiu o presidente.');
    return true;
  }
  if (s.problema <= 0) {
    s.status = 'vitoria';
    s.log.push('Problema resolvido!');
    return true;
  }
  return false;
}
