import type { CartaDef } from '../engine/tipos';

/**
 * Catálogo de cartas da fase 1.
 *
 * Famílias de sinergia (ver documento de design):
 * - Axé: soma em toda Resolução.
 * - Cadência: soma na Resolução de cartas de Bateria; cartas de Bateria em sequência ficam mais fortes.
 * - Material: fichas geradas no barracão e convertidas em Resolução.
 * - Empolgação: no fim de cada turno resolve sozinha o valor dela e cai 1 (como o veneno do StS).
 * - Verba: cartas pagas com o caixa da escola em vez de energia.
 * - Cansaço: carta de status que os desafios colocam no descarte.
 */
const lista: CartaDef[] = [
  // ---------- Identidade (baralho inicial) ----------
  {
    id: 'ensaio-de-quadra',
    nome: 'Ensaio de Quadra',
    tipo: 'Acao',
    raridade: 'Inicial',
    custo: 1,
    tags: ['Comunidade'],
    efeitos: [{ k: 'resolver', valor: 6 }],
    origem: 'Identidade',
    texto: 'Resolve 6.',
  },
  {
    id: 'jogo-de-cintura',
    nome: 'Jogo de Cintura',
    tipo: 'Habilidade',
    raridade: 'Inicial',
    custo: 1,
    tags: ['Comunidade'],
    efeitos: [{ k: 'protecao', valor: 5 }],
    origem: 'Identidade',
    texto: 'Proteção 5.',
  },
  {
    id: 'mutirao-da-comunidade',
    nome: 'Mutirão da Comunidade',
    tipo: 'Habilidade',
    raridade: 'Inicial',
    custo: 0,
    tags: ['Comunidade', 'Barracao'],
    efeitos: [
      { k: 'material', n: 2 },
      { k: 'comunidade', n: -2 },
    ],
    origem: 'Identidade',
    texto: 'Ganha 2 Material. Custa 2 de Comunidade.',
  },

  // ---------- Staff (baralho inicial) ----------
  {
    id: 'paradinha',
    nome: 'Paradinha',
    tipo: 'Acao',
    raridade: 'Inicial',
    custo: 1,
    tags: ['Bateria'],
    efeitos: [
      { k: 'resolver', valor: 6 },
      { k: 'se', cond: { k: 'tagJogadaNoTurno', tag: 'Bateria', minimo: 2 }, entao: [{ k: 'cadencia', n: 1 }] },
    ],
    origem: 'Mestre de Bateria',
    texto: 'Resolve 6. Se outra carta de Bateria já foi jogada neste turno, ganha 1 Cadência.',
  },
  {
    id: 'chamada-do-interprete',
    nome: 'Chamada do Intérprete',
    tipo: 'Habilidade',
    raridade: 'Inicial',
    custo: 1,
    tags: ['Canto'],
    efeitos: [
      { k: 'empolgacao', n: 3 },
      { k: 'comprar', n: 1 },
    ],
    origem: 'Intérprete',
    texto: 'Ganha 3 Empolgação. Compra 1 carta.',
  },
  {
    id: 'riscado-do-carnavalesco',
    nome: 'Riscado do Carnavalesco',
    tipo: 'Acao',
    raridade: 'Inicial',
    custo: 2,
    tags: ['Barracao'],
    efeitos: [
      { k: 'resolver', valor: 4 },
      { k: 'resolverPorMaterial', porFicha: 4, consome: true },
    ],
    origem: 'Carnavalesco',
    texto: 'Resolve 4, mais 4 por ficha de Material. Consome o Material.',
  },
  {
    id: 'puxa-a-ala',
    nome: 'Puxa a Ala',
    tipo: 'Acao',
    raridade: 'Inicial',
    custo: 1,
    tags: ['Harmonia'],
    efeitos: [
      { k: 'resolver', valor: 4 },
      { k: 'protecao', valor: 4 },
    ],
    origem: 'Diretor de Harmonia',
    texto: 'Resolve 4. Proteção 4.',
  },

  // ---------- Bateria / Cadência ----------
  {
    id: 'bossa-do-surdo',
    nome: 'Bossa do Surdo',
    tipo: 'Acao',
    raridade: 'Comum',
    custo: 1,
    tags: ['Bateria'],
    efeitos: [
      { k: 'resolver', valor: 4 },
      { k: 'cadencia', n: 1 },
    ],
    origem: 'Recompensa',
    texto: 'Resolve 4. Ganha 1 Cadência.',
  },
  {
    id: 'virada-de-caixa',
    nome: 'Virada de Caixa',
    tipo: 'Acao',
    raridade: 'Comum',
    custo: 0,
    tags: ['Bateria'],
    efeitos: [{ k: 'resolver', valor: 3 }],
    origem: 'Recompensa',
    texto: 'Resolve 3.',
  },
  {
    id: 'tamborim-afiado',
    nome: 'Tamborim Afiado',
    tipo: 'Acao',
    raridade: 'Comum',
    custo: 1,
    tags: ['Bateria'],
    efeitos: [
      { k: 'resolver', valor: 3 },
      { k: 'comprar', n: 1 },
    ],
    origem: 'Recompensa',
    texto: 'Resolve 3. Compra 1 carta.',
  },
  {
    id: 'chamada-da-bateria',
    nome: 'Chamada da Bateria',
    tipo: 'Acao',
    raridade: 'Incomum',
    custo: 2,
    tags: ['Bateria'],
    efeitos: [{ k: 'resolverPorBateriaNoTurno', porCarta: 4 }],
    origem: 'Recompensa',
    texto: 'Resolve 4 para cada carta de Bateria jogada neste turno, contando esta.',
  },
  {
    id: 'ritmo-no-sangue',
    nome: 'Ritmo no Sangue',
    tipo: 'Poder',
    raridade: 'Rara',
    custo: 1,
    tags: ['Bateria'],
    efeitos: [
      { k: 'resolver', valor: 4 },
      { k: 'cadencia', n: 2 },
    ],
    origem: 'Recompensa',
    texto: 'Poder. Resolve 4. Ganha 2 Cadência.',
  },

  // ---------- Axé ----------
  {
    id: 'bencao-das-baianas',
    nome: 'Bênção das Baianas',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 1,
    tags: ['Axe'],
    efeitos: [{ k: 'axe', n: 2 }],
    origem: 'Recompensa',
    texto: 'Ganha 2 Axé.',
  },
  {
    id: 'oferenda',
    nome: 'Oferenda',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 0,
    tags: ['Axe'],
    efeitos: [{ k: 'axe', n: 1 }],
    exaure: true,
    origem: 'Recompensa',
    texto: 'Ganha 1 Axé. Exaure.',
  },
  {
    id: 'forca-dos-orixas',
    nome: 'Força dos Orixás',
    tipo: 'Acao',
    raridade: 'Incomum',
    custo: 2,
    tags: ['Axe'],
    efeitos: [
      { k: 'resolver', valor: 10 },
      { k: 'resolver', valor: 0 },
    ],
    origem: 'Recompensa',
    texto: 'Resolve 10. O Axé conta duas vezes.',
  },
  {
    id: 'velha-guarda',
    nome: 'Velha Guarda',
    tipo: 'Poder',
    raridade: 'Rara',
    custo: 1,
    tags: ['Axe'],
    efeitos: [
      { k: 'axe', n: 1 },
      { k: 'porTurno', recurso: 'axe', n: 1 },
    ],
    origem: 'Recompensa',
    texto: 'Poder. Ganha 1 Axé agora e mais 1 no início de cada turno.',
  },

  // ---------- Barracão / Material ----------
  {
    id: 'ferragem-reaproveitada',
    nome: 'Ferragem Reaproveitada',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 1,
    tags: ['Barracao'],
    efeitos: [
      { k: 'material', n: 2 },
      { k: 'protecao', valor: 4 },
    ],
    origem: 'Recompensa',
    texto: 'Ganha 2 Material. Proteção 4.',
  },
  {
    id: 'escultor-de-isopor',
    nome: 'Escultor de Isopor',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 1,
    tags: ['Barracao'],
    efeitos: [
      { k: 'material', n: 2 },
      { k: 'comprar', n: 1 },
    ],
    origem: 'Recompensa',
    texto: 'Ganha 2 Material. Compra 1 carta.',
  },
  {
    id: 'abre-alas',
    nome: 'Abre-Alas',
    tipo: 'Acao',
    raridade: 'Incomum',
    custo: 2,
    tags: ['Barracao'],
    efeitos: [
      { k: 'resolver', valor: 10 },
      { k: 'resolverPorMaterial', porFicha: 3, consome: false },
    ],
    origem: 'Recompensa',
    texto: 'Resolve 10, mais 3 por ficha de Material. Não consome o Material.',
  },
  {
    id: 'barracao-a-todo-vapor',
    nome: 'Barracão a Todo Vapor',
    tipo: 'Poder',
    raridade: 'Rara',
    custo: 1,
    tags: ['Barracao'],
    efeitos: [
      { k: 'material', n: 2 },
      { k: 'porTurno', recurso: 'material', n: 2 },
    ],
    origem: 'Recompensa',
    texto: 'Poder. Ganha 2 Material agora e mais 2 no início de cada turno.',
  },

  // ---------- Canto / Empolgação ----------
  {
    id: 'grito-de-guerra',
    nome: 'Grito de Guerra',
    tipo: 'Acao',
    raridade: 'Comum',
    custo: 1,
    tags: ['Canto'],
    efeitos: [
      { k: 'resolver', valor: 5 },
      { k: 'empolgacao', n: 2 },
    ],
    origem: 'Recompensa',
    texto: 'Resolve 5. Ganha 2 Empolgação.',
  },
  {
    id: 'refrao-que-explode',
    nome: 'Refrão que Explode',
    tipo: 'Habilidade',
    raridade: 'Incomum',
    custo: 1,
    tags: ['Canto'],
    efeitos: [{ k: 'multiplicarEmpolgacao', fator: 2 }],
    exaure: true,
    origem: 'Recompensa',
    texto: 'Dobra sua Empolgação. Exaure.',
  },
  {
    id: 'esquenta',
    nome: 'Esquenta',
    tipo: 'Poder',
    raridade: 'Incomum',
    custo: 1,
    tags: ['Canto'],
    efeitos: [
      { k: 'empolgacao', n: 2 },
      { k: 'porTurno', recurso: 'empolgacao', n: 2 },
    ],
    origem: 'Recompensa',
    texto: 'Poder. Ganha 2 Empolgação agora e mais 2 no início de cada turno.',
  },

  // ---------- Harmonia / Proteção / geral ----------
  {
    id: 'segura-a-evolucao',
    nome: 'Segura a Evolução',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 2,
    tags: ['Harmonia'],
    efeitos: [{ k: 'protecao', valor: 12 }],
    origem: 'Recompensa',
    texto: 'Proteção 12.',
  },
  {
    id: 'reuniao-de-diretoria',
    nome: 'Reunião de Diretoria',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 1,
    tags: ['Harmonia'],
    efeitos: [{ k: 'comprar', n: 2 }],
    origem: 'Recompensa',
    texto: 'Compra 2 cartas.',
  },
  {
    id: 'cafezinho-no-barracao',
    nome: 'Cafezinho no Barracão',
    tipo: 'Habilidade',
    raridade: 'Incomum',
    custo: 0,
    tags: ['Comunidade'],
    efeitos: [{ k: 'energia', n: 1 }],
    exaure: true,
    origem: 'Recompensa',
    texto: 'Ganha 1 energia. Exaure.',
  },
  {
    id: 'cordao-de-isolamento',
    nome: 'Cordão de Isolamento',
    tipo: 'Poder',
    raridade: 'Incomum',
    custo: 1,
    tags: ['Harmonia'],
    efeitos: [{ k: 'porTurno', recurso: 'protecao', n: 3 }],
    origem: 'Recompensa',
    texto: 'Poder. No início de cada turno, ganha Proteção 3.',
  },
  {
    id: 'ensaio-extra',
    nome: 'Ensaio Extra',
    tipo: 'Habilidade',
    raridade: 'Incomum',
    custo: 0,
    tags: ['Comunidade'],
    efeitos: [
      { k: 'energia', n: 2 },
      { k: 'comprar', n: 2 },
      { k: 'comunidade', n: -4 },
    ],
    exaure: true,
    origem: 'Recompensa',
    texto: 'Ganha 2 de energia e compra 2 cartas. Custa 4 de Comunidade. Exaure.',
  },
  {
    id: 'feijoada-na-quadra',
    nome: 'Feijoada na Quadra',
    tipo: 'Habilidade',
    raridade: 'Rara',
    custo: 1,
    tags: ['Comunidade'],
    efeitos: [{ k: 'comunidade', n: 6 }],
    exaure: true,
    origem: 'Recompensa',
    texto: 'Recupera 6 de Comunidade. Exaure.',
  },

  // ---------- Verba ----------
  {
    id: 'padrinho-generoso',
    nome: 'Padrinho Generoso',
    tipo: 'Habilidade',
    raridade: 'Incomum',
    custo: 0,
    custoVerba: 50000,
    tags: ['Verba'],
    efeitos: [
      { k: 'protecao', valor: 10 },
      { k: 'comprar', n: 2 },
    ],
    origem: 'Recompensa',
    texto: 'Custa R$ 50 mil. Proteção 10. Compra 2 cartas.',
  },
  {
    id: 'hora-extra-paga',
    nome: 'Hora Extra Paga',
    tipo: 'Acao',
    raridade: 'Comum',
    custo: 0,
    custoVerba: 45000,
    tags: ['Verba'],
    efeitos: [{ k: 'resolver', valor: 9 }],
    origem: 'Recompensa',
    texto: 'Custa R$ 45 mil. Resolve 9.',
  },

  // ---------- Status ----------
  {
    id: 'cansaco',
    nome: 'Cansaço',
    tipo: 'Status',
    raridade: 'Status',
    custo: 0,
    tags: [],
    efeitos: [],
    fimDeTurnoNaMao: [{ k: 'comunidade', n: -1 }],
    origem: 'Desafio',
    texto: 'Não pode ser jogada. Se estiver na mão no fim do turno, perde 1 de Comunidade.',
  },
];

export const CARTAS: Readonly<Record<string, CartaDef>> = Object.fromEntries(lista.map((c) => [c.id, c]));

/** Cartas que podem aparecer como recompensa. */
export const POOL_RECOMPENSA: readonly CartaDef[] = lista.filter(
  (c) => c.raridade === 'Comum' || c.raridade === 'Incomum' || c.raridade === 'Rara',
);

export function carta(id: string): CartaDef {
  const c = CARTAS[id];
  if (!c) throw new Error(`Carta desconhecida: ${id}`);
  return c;
}
