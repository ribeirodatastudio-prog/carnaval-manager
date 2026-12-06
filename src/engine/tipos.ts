/**
 * Tipos da engine. Nada aqui depende de React ou do navegador.
 */

export type Quesito =
  | 'Bateria'
  | 'SambaEnredo'
  | 'Harmonia'
  | 'Evolucao'
  | 'Enredo'
  | 'AlegoriasAderecos'
  | 'Fantasia'
  | 'ComissaoDeFrente'
  | 'MestreSalaPortaBandeira';

export const QUESITOS: readonly Quesito[] = [
  'Bateria',
  'SambaEnredo',
  'Harmonia',
  'Evolucao',
  'Enredo',
  'AlegoriasAderecos',
  'Fantasia',
  'ComissaoDeFrente',
  'MestreSalaPortaBandeira',
];

/** Famílias de carta. Usadas por condições e por Cadência. */
export type Tag = 'Bateria' | 'Barracao' | 'Comunidade' | 'Canto' | 'Axe' | 'Verba' | 'Harmonia';

/** Gerada: cartas criadas por outras cartas durante a semana (ex.: Atabaque). Não aparecem em recompensas. */
export type Raridade = 'Inicial' | 'Comum' | 'Incomum' | 'Rara' | 'Status' | 'Gerada';

/** Ação some no descarte; Poder fica ativo até o fim da semana e sai do baralho da semana; Status entope a mão. */
export type TipoCarta = 'Acao' | 'Habilidade' | 'Poder' | 'Status';

export type RecursoPorTurno = 'axe' | 'empolgacao' | 'protecao' | 'material' | 'compra' | 'energia' | 'firmeza' | 'caixa';

/**
 * Arquétipos de escola: os "personagens" do StS2. Cada escola tem um, com baralho inicial e cartas próprios.
 * Nunca aparece com nome na tela: o jogador descobre jogando.
 * Raiz = Ironclad · ChaoDeQuadra = Silent · Luxo = Regent · Harmonia = Defect · Comunidade = Necrobinder.
 */
export type Arquetipo = 'Raiz' | 'ChaoDeQuadra' | 'Luxo' | 'Harmonia' | 'Comunidade';
/** Neutra = incolor do StS: só aparece nos Fornecedores, para qualquer escola. */
export type ArquetipoCarta = Arquetipo | 'Neutra';

export type Condicao =
  /** Quantas cartas com a tag foram jogadas no turno, contando a própria carta. */
  | { k: 'tagJogadaNoTurno'; tag: Tag; minimo: number }
  | { k: 'materialMinimo'; n: number }
  | { k: 'caixaMinimo'; reais: number };

export type Efeito =
  /** Reduz o Problema em valor + Axé (+ Cadência se a carta for de Bateria). */
  | { k: 'resolver'; valor: number; vezes?: number }
  /** Resolve fator × a Proteção atual, sem gastá-la (Body Slam). */
  | { k: 'resolverPorProtecao'; fator: number }
  /** Axé só até o fim do turno (Flex, Setup Strike). */
  | { k: 'axeTurno'; n: number }
  /** Deixa o desafio Vulnerável (suas cartas resolvem +50%) ou Fraco (estrago −25%) por n turnos. */
  | { k: 'vulneravel'; n: number }
  | { k: 'fraqueza'; n: number }
  /** Firmeza: soma em toda Proteção dada por carta (a Destreza do StS). */
  | { k: 'firmeza'; n: number }
  /** Exaure n cartas aleatórias da mão (True Grit). */
  | { k: 'exaurirAleatoria'; n: number }
  | { k: 'multiplicarProtecao'; fator: number }
  | { k: 'multiplicarAxe'; fator: number }
  | { k: 'multiplicarMaterial'; fator: number }
  /** Traz a carta para a mão de onde estiver (compra, descarte ou exaustas); cria se não existir. */
  | { k: 'buscarCarta'; id: string }
  /** A Proteção não zera no começo do turno até o fim da semana (Barricade). */
  | { k: 'manterProtecao' }
  /** Ganha (ou paga) reais no caixa da escola durante a semana. */
  | { k: 'caixa'; reais: number }
  /** Gatilhos de Poder: valem até o fim da semana. */
  | { k: 'aoExaurir'; protecao?: number; compra?: number }
  | { k: 'aoPerderComunidade'; axe: number }
  | { k: 'resolverPorMaterial'; porFicha: number; consome: boolean }
  /** A Empolgação resolve agora, n vezes, sem cair. */
  | { k: 'dispararEmpolgacao'; vezes: number }
  /** Multiplica a Empolgação atual. */
  | { k: 'multiplicarEmpolgacao'; fator: number }
  | { k: 'resolverPorBateriaNoTurno'; porCarta: number }
  /** Resolve uma fração da Empolgação atual, sem gastá-la. */
  | { k: 'resolverPorEmpolgacao'; fator: number }
  | { k: 'protecao'; valor: number }
  | { k: 'comprar'; n: number }
  | { k: 'energia'; n: number }
  | { k: 'axe'; n: number }
  | { k: 'cadencia'; n: number }
  | { k: 'material'; n: number }
  | { k: 'empolgacao'; n: number }
  /** Positivo cura, negativo é custo em Comunidade. */
  | { k: 'comunidade'; n: number }
  /** Efeito de Poder: repete no início de cada turno. */
  | { k: 'porTurno'; recurso: RecursoPorTurno; n: number }
  | { k: 'se'; cond: Condicao; entao: Efeito[] }
  /** Coloca n cópias de uma carta na mão (ou no descarte, se a mão estiver cheia). */
  | { k: 'criarCarta'; id: string; n: number };

export interface CartaDef {
  id: string;
  nome: string;
  tipo: TipoCarta;
  raridade: Raridade;
  /** Energia. */
  custo: number;
  /** Custo em reais, para cartas de Verba. */
  custoVerba?: number;
  tags: Tag[];
  efeitos: Efeito[];
  /** A quem a carta pertence. Sem valor: decidido pela família (ver content/cartas.ts). */
  arquetipo?: ArquetipoCarta;
  /** Sai do combate depois de jogada. */
  exaure?: boolean;
  /** Retém: não é descartada no fim do turno (o Retain do StS). */
  retem?: boolean;
  /** Depois de jogada, volta para a mão em vez de ir para o descarte. */
  volta?: boolean;
  /** Custo X: gasta toda a energia e repete os efeitos X vezes. */
  custoX?: boolean;
  /** Repetições extras do custo X (a melhoria costuma dar +1). */
  xBonus?: number;
  /** Status que pode ser jogado (pagando o custo) para sair da mão. */
  jogavel?: boolean;
  /** Efeitos aplicados se a carta ainda estiver na mão no fim do turno (cartas de Status). */
  fimDeTurnoNaMao?: Efeito[];
  /** De onde a carta vem: staff, identidade, enredo, recompensa. */
  origem: string;
  texto: string;
  /** Versão melhorada (id com "+" no fim). Só os campos que mudam. */
  melhoria?: {
    custo?: number;
    xBonus?: number;
    custoVerba?: number;
    efeitos?: Efeito[];
    exaure?: boolean;
    texto: string;
  };
}

export type AcaoDesafio =
  | { k: 'estrago'; valor: number; vezes?: number }
  | { k: 'cansaco'; n: number }
  /** Cartas com a tag custam +n de energia no próximo turno do jogador. */
  | { k: 'trava'; tag: Tag; n: number }
  /** O jogador compra n cartas a menos no próximo turno. */
  | { k: 'papelada'; n: number }
  | { k: 'pressao'; n: number }
  /** Deixa você Vulnerável (estrago +50%) ou Fraco (suas cartas resolvem −25%) por n turnos. */
  | { k: 'vulneravel'; n: number }
  | { k: 'fraqueza'; n: number };

export type TipoDesafio = 'Comum' | 'Crise' | 'Chefe';

export interface DesafioDef {
  id: string;
  nome: string;
  descricao: string;
  tipo: TipoDesafio;
  /**
   * Como os inimigos do StS: cada desafio age sempre igual, em qualquer semana. O balanceamento vem do
   * próprio desafio e de quando ele pode aparecer: a partir da semana X e, para os fáceis, só até a semana Y.
   */
  semanas: { de: number; ate?: number };
  problema: number;
  /** Número de turnos que o jogador tem para zerar o Problema. */
  prazo: number;
  quesitos: Quesito[];
  /** Sequência de intenções, repetida em ciclo. Cada intenção é um conjunto de ações no mesmo turno. */
  padrao: AcaoDesafio[][];
}

export interface CartaInst {
  uid: string;
  defId: string;
}

export type StatusCombate = 'emCurso' | 'vitoria' | 'derrota' | 'demitido';

export interface CombateState {
  rng: number;
  desafioId: string;
  problema: number;
  problemaMax: number;
  prazo: number;
  turno: number;
  intencaoIdx: number;
  pressao: number;
  cansacoAdicionado: number;

  comunidade: number;
  comunidadeMax: number;
  comunidadeInicial: number;
  caixa: number;
  energia: number;
  energiaMax: number;
  protecao: number;

  axe: number;
  cadencia: number;
  material: number;
  firmeza: number;
  /** Parte do Axé que some no fim do turno. */
  axeTurno: number;
  /** Turnos restantes de cada estado. No desafio: Vulnerável/Fraco. Em você: os mesmos, aplicados pelo desafio. */
  desafioVulneravel: number;
  desafioFraco: number;
  voceVulneravel: number;
  voceFraco: number;
  manterProtecao: boolean;
  aoExaurir: { protecao: number; compra: number };
  aoPerderComunidade: { axe: number };
  /** Como o veneno do StS: no fim de cada turno do jogador, resolve o valor dela e cai 1. */
  empolgacao: number;
  porTurno: Record<RecursoPorTurno, number>;
  travas: Partial<Record<Tag, number>>;
  travasProximo: Partial<Record<Tag, number>>;
  menosCompraProximo: number;

  compra: CartaInst[];
  mao: CartaInst[];
  descarte: CartaInst[];
  exaustas: CartaInst[];
  jogadasNoTurno: Partial<Record<Tag, number>>;
  proximoUid: number;

  status: StatusCombate;
  log: string[];
}

/**
 * Patuá: relíquia passiva.
 * - Escola: o patuá inicial, permanente, que diferencia uma escola da outra.
 * - Temporada: ganho em crises; dura até o fim da temporada.
 */
export interface PatuaDef {
  id: string;
  nome: string;
  tipo: 'Escola' | 'Temporada' | 'Profissional';
  /** Patuá de mecânica de um arquétipo: só aparece para escolas dele. Sem valor: serve a todas. */
  arquetipo?: Arquetipo;
  /** Só para profissionais (o staff virou relíquia): cargo e qualidade. Profissional ruim tem efeito negativo. */
  cargo?: Cargo;
  nivel?: 'Péssimo' | 'Ruim' | 'Bom' | 'Ótimo';
  texto: string;
  /** Aplicados no começo de cada semana, depois da primeira compra. */
  inicioSemana?: Efeito[];
  /** Comunidade recuperada ao vencer uma semana. */
  curaVitoria?: number;
  /** Receita semanal extra, em reais. */
  receitaExtra?: number;
}

export type Cargo = 'MestreDeBateria' | 'Interprete' | 'Carnavalesco';

export interface EscolaDef {
  id: string;
  nome: string;
  divisao: 'Grupo Especial' | 'Série Ouro' | 'Série Prata' | 'Série Bronze';
  bandeira: string;
  corPrincipal: string;
  corSecundaria: string;
  comunidadeMax: number;
  caixaInicial: number;
  /** Repasse da liga e patrocínio que entra toda semana, ganhando ou perdendo. */
  receitaSemanal: number;
  energiaMax: number;
  arquetipo: Arquetipo;
  /** Descrição que dá pistas do estilo de jogo sem dizer o arquétipo. */
  descricao: string;
  baralhoInicial: string[];
  patuaInicial: string;
  /** Profissionais (relíquias) com que a escola começa. */
  profissionais: string[];
}
