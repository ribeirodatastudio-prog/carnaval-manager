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
    melhoria: { efeitos: [{ k: 'resolver', valor: 9 }], texto: 'Resolve 9.' },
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
    melhoria: { efeitos: [{ k: 'protecao', valor: 8 }], texto: 'Proteção 8.' },
  },
  {
    id: 'mutirao-da-comunidade',
    nome: 'Mutirão da Comunidade',
    tipo: 'Habilidade',
    raridade: 'Inicial',
    custo: 0,
    tags: ['Comunidade', 'Barracao'],
    efeitos: [
      { k: 'material', n: 3 },
      { k: 'comprar', n: 1 },
    ],
    origem: 'Carnavalesco',
    texto: 'Ganha 3 Material. Compra 1 carta.',
    melhoria: { efeitos: [{ k: 'material', n: 4 }, { k: 'comprar', n: 1 }], texto: 'Ganha 4 Material. Compra 1 carta.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 8 }, { k: 'se', cond: { k: 'tagJogadaNoTurno', tag: 'Bateria', minimo: 2 }, entao: [{ k: 'cadencia', n: 1 }] }], texto: 'Resolve 8. Se outra carta de Bateria já foi jogada neste turno, ganha 1 Cadência.' },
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
    melhoria: { efeitos: [{ k: 'empolgacao', n: 5 }, { k: 'comprar', n: 1 }], texto: 'Ganha 5 Empolgação. Compra 1 carta.' },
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
      { k: 'resolverPorMaterial', porFicha: 5, consome: true },
    ],
    origem: 'Carnavalesco',
    texto: 'Resolve 4, mais 5 por ficha de Material. Consome o Material.',
    melhoria: { efeitos: [{ k: 'resolver', valor: 7 }, { k: 'resolverPorMaterial', porFicha: 5, consome: true }], texto: 'Resolve 7, mais 5 por ficha de Material. Consome o Material.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 6 }, { k: 'protecao', valor: 6 }], texto: 'Resolve 6. Proteção 6.' },
  },

  {
    id: 'enredo-de-raiz',
    nome: 'Enredo de Raiz',
    tipo: 'Acao',
    raridade: 'Inicial',
    custo: 1,
    tags: ['Axe'],
    efeitos: [
      { k: 'resolver', valor: 5 },
      { k: 'axe', n: 1 },
    ],
    origem: 'Carnavalesco',
    texto: 'Resolve 5. Ganha 1 Axé.',
    melhoria: { efeitos: [{ k: 'resolver', valor: 7 }, { k: 'axe', n: 1 }], texto: 'Resolve 7. Ganha 1 Axé.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 4 }, { k: 'cadencia', n: 2 }], texto: 'Resolve 4. Ganha 2 Cadência.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 5 }], texto: 'Resolve 5.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 5 }, { k: 'comprar', n: 1 }], texto: 'Resolve 5. Compra 1 carta.' },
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
    melhoria: { efeitos: [{ k: 'resolverPorBateriaNoTurno', porCarta: 5 }], texto: 'Resolve 5 para cada carta de Bateria jogada neste turno, contando esta.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 4 }, { k: 'cadencia', n: 3 }], texto: 'Poder. Resolve 4. Ganha 3 Cadência.' },
  },

  // ---------- Bateria: Atabaques (como as adagas da Silent) ----------
  {
    id: 'atabaque',
    nome: 'Atabaque',
    tipo: 'Acao',
    raridade: 'Gerada',
    custo: 0,
    tags: ['Bateria'],
    efeitos: [{ k: 'resolver', valor: 3 }],
    exaure: true,
    origem: 'Gerada',
    texto: 'Resolve 3. Exaure.',
  },
  {
    id: 'toque-de-atabaque',
    nome: 'Toque de Atabaque',
    tipo: 'Habilidade',
    raridade: 'Incomum',
    custo: 1,
    tags: ['Bateria'],
    efeitos: [{ k: 'criarCarta', id: 'atabaque', n: 3 }],
    origem: 'Recompensa',
    texto: 'Coloca 3 Atabaques na sua mão.',
    melhoria: { efeitos: [{ k: 'criarCarta', id: 'atabaque', n: 4 }], texto: 'Coloca 4 Atabaques na sua mão.' },
  },
  {
    id: 'agogo',
    nome: 'Agogô',
    tipo: 'Acao',
    raridade: 'Comum',
    custo: 1,
    tags: ['Bateria'],
    efeitos: [
      { k: 'resolver', valor: 3 },
      { k: 'criarCarta', id: 'atabaque', n: 1 },
    ],
    origem: 'Recompensa',
    texto: 'Resolve 3. Coloca 1 Atabaque na sua mão.',
    melhoria: {
      efeitos: [
        { k: 'resolver', valor: 4 },
        { k: 'criarCarta', id: 'atabaque', n: 2 },
      ],
      texto: 'Resolve 4. Coloca 2 Atabaques na sua mão.',
    },
  },
  {
    id: 'repique',
    nome: 'Repique',
    tipo: 'Acao',
    raridade: 'Comum',
    custo: 0,
    tags: ['Bateria'],
    efeitos: [
      { k: 'resolver', valor: 2 },
      { k: 'comprar', n: 1 },
    ],
    origem: 'Recompensa',
    texto: 'Resolve 2. Compra 1 carta.',
    melhoria: {
      efeitos: [
        { k: 'resolver', valor: 3 },
        { k: 'comprar', n: 1 },
      ],
      texto: 'Resolve 3. Compra 1 carta.',
    },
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
    melhoria: { efeitos: [{ k: 'axe', n: 3 }], texto: 'Ganha 3 Axé.' },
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
    melhoria: { efeitos: [{ k: 'axe', n: 2 }], texto: 'Ganha 2 Axé. Exaure.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 14 }, { k: 'resolver', valor: 0 }], texto: 'Resolve 14. O Axé conta duas vezes.' },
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
    melhoria: { custo: 0, texto: 'Poder. Ganha 1 Axé agora e mais 1 no início de cada turno.' },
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
      { k: 'material', n: 3 },
      { k: 'protecao', valor: 4 },
    ],
    origem: 'Recompensa',
    texto: 'Ganha 3 Material. Proteção 4.',
    melhoria: { efeitos: [{ k: 'material', n: 4 }, { k: 'protecao', valor: 5 }], texto: 'Ganha 4 Material. Proteção 5.' },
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
    melhoria: { efeitos: [{ k: 'material', n: 3 }, { k: 'comprar', n: 1 }], texto: 'Ganha 3 Material. Compra 1 carta.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 13 }, { k: 'resolverPorMaterial', porFicha: 4, consome: false }], texto: 'Resolve 13, mais 4 por ficha de Material. Não consome o Material.' },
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
    melhoria: { efeitos: [{ k: 'material', n: 4 }, { k: 'porTurno', recurso: 'material', n: 2 }], texto: 'Poder. Ganha 4 Material agora e mais 2 no início de cada turno.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 7 }, { k: 'empolgacao', n: 3 }], texto: 'Resolve 7. Ganha 3 Empolgação.' },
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
    melhoria: { custo: 0, texto: 'Dobra sua Empolgação. Exaure.' },
  },
  {
    id: 'samba-no-pe',
    nome: 'Samba no Pé',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 0,
    tags: ['Canto'],
    efeitos: [{ k: 'empolgacao', n: 2 }],
    origem: 'Recompensa',
    texto: 'Ganha 2 Empolgação.',
    melhoria: { efeitos: [{ k: 'empolgacao', n: 3 }], texto: 'Ganha 3 Empolgação.' },
  },
  {
    id: 'puxada-de-arquibancada',
    nome: 'Puxada de Arquibancada',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 1,
    tags: ['Canto'],
    efeitos: [
      { k: 'empolgacao', n: 3 },
      { k: 'protecao', valor: 4 },
    ],
    origem: 'Recompensa',
    texto: 'Ganha 3 Empolgação. Proteção 4.',
    melhoria: {
      efeitos: [
        { k: 'empolgacao', n: 4 },
        { k: 'protecao', valor: 6 },
      ],
      texto: 'Ganha 4 Empolgação. Proteção 6.',
    },
  },
  {
    id: 'arrastao',
    nome: 'Arrastão',
    tipo: 'Acao',
    raridade: 'Rara',
    custo: 1,
    tags: ['Canto'],
    efeitos: [{ k: 'resolverPorEmpolgacao', fator: 1 }],
    origem: 'Recompensa',
    texto: 'Resolve igual à sua Empolgação agora, sem gastar a Empolgação.',
    melhoria: { efeitos: [{ k: 'resolverPorEmpolgacao', fator: 1.5 }], texto: 'Resolve 1,5 vez a sua Empolgação agora, sem gastar a Empolgação.' },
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
    melhoria: { efeitos: [{ k: 'empolgacao', n: 4 }, { k: 'porTurno', recurso: 'empolgacao', n: 2 }], texto: 'Poder. Ganha 4 Empolgação agora e mais 2 no início de cada turno.' },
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
    melhoria: { efeitos: [{ k: 'protecao', valor: 16 }], texto: 'Proteção 16.' },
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
    melhoria: { efeitos: [{ k: 'comprar', n: 3 }], texto: 'Compra 3 cartas.' },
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
    melhoria: { efeitos: [{ k: 'energia', n: 2 }], texto: 'Ganha 2 de energia. Exaure.' },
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
    melhoria: { efeitos: [{ k: 'energia', n: 2 }, { k: 'comprar', n: 3 }, { k: 'comunidade', n: -4 }], texto: 'Ganha 2 de energia e compra 3 cartas. Custa 4 de Comunidade. Exaure.' },
  },
  {
    id: 'escala-de-plantao',
    nome: 'Escala de Plantão',
    tipo: 'Poder',
    raridade: 'Rara',
    custo: 1,
    tags: ['Harmonia'],
    efeitos: [
      { k: 'comprar', n: 1 },
      { k: 'porTurno', recurso: 'compra', n: 1 },
    ],
    origem: 'Recompensa',
    texto: 'Poder. Compra 1 carta agora e mais 1 no início de cada turno.',
    melhoria: { custo: 0, texto: 'Poder. Compra 1 carta agora e mais 1 no início de cada turno.' },
  },
  {
    id: 'gerador-do-barracao',
    nome: 'Gerador do Barracão',
    tipo: 'Poder',
    raridade: 'Rara',
    custo: 2,
    tags: ['Comunidade'],
    efeitos: [{ k: 'porTurno', recurso: 'energia', n: 1 }],
    origem: 'Recompensa',
    texto: 'Poder. Ganha 1 de energia a mais no início de cada turno.',
    melhoria: { custo: 1, texto: 'Poder. Ganha 1 de energia a mais no início de cada turno.' },
  },
  {
    id: 'virada-de-madrugada',
    nome: 'Virada de Madrugada',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 0,
    tags: ['Harmonia'],
    efeitos: [
      { k: 'comprar', n: 2 },
      { k: 'comunidade', n: -2 },
    ],
    origem: 'Recompensa',
    texto: 'Compra 2 cartas. Custa 2 de Comunidade.',
    melhoria: { efeitos: [{ k: 'comprar', n: 3 }, { k: 'comunidade', n: -2 }], texto: 'Compra 3 cartas. Custa 2 de Comunidade.' },
  },
  {
    id: 'adiantamento',
    nome: 'Adiantamento',
    tipo: 'Habilidade',
    raridade: 'Comum',
    custo: 0,
    custoVerba: 30000,
    tags: ['Verba'],
    efeitos: [{ k: 'energia', n: 2 }],
    origem: 'Recompensa',
    texto: 'Custa R$ 30 mil. Ganha 2 de energia.',
    melhoria: { custoVerba: 20000, texto: 'Custa R$ 20 mil. Ganha 2 de energia.' },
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
    melhoria: { efeitos: [{ k: 'comunidade', n: 9 }], texto: 'Recupera 9 de Comunidade. Exaure.' },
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
    melhoria: { efeitos: [{ k: 'protecao', valor: 14 }, { k: 'comprar', n: 2 }], texto: 'Custa R$ 50 mil. Proteção 14. Compra 2 cartas.' },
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
    melhoria: { efeitos: [{ k: 'resolver', valor: 13 }], texto: 'Custa R$ 45 mil. Resolve 13.' },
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

const cacheMelhoradas = new Map<string, CartaDef>();

/** Busca a carta pelo id. Um "+" no fim do id devolve a versão melhorada. */
export function carta(id: string): CartaDef {
  if (id.endsWith('+')) {
    const pronta = cacheMelhoradas.get(id);
    if (pronta) return pronta;
    const base = carta(id.slice(0, -1));
    if (!base.melhoria) throw new Error(`Carta sem melhoria: ${base.id}`);
    const { texto, ...resto } = base.melhoria;
    const m: CartaDef = { ...base, ...resto, id, nome: `${base.nome}+`, texto, melhoria: undefined };
    cacheMelhoradas.set(id, m);
    return m;
  }
  const c = CARTAS[id];
  if (!c) throw new Error(`Carta desconhecida: ${id}`);
  return c;
}

export function podeMelhorar(id: string): boolean {
  return !id.endsWith('+') && !!CARTAS[id]?.melhoria;
}
