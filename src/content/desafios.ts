import type { DesafioDef } from '../engine/tipos';

/**
 * Desafios da fase 1: 8 semanas comuns e 2 crises (elites).
 * O padrão de intenções se repete em ciclo e é sempre mostrado ao jogador antes do turno.
 */
const lista: DesafioDef[] = [
  {
    id: 'ensaio-de-rua-desafinado',
    nome: 'Ensaio de Rua Desafinado',
    descricao: 'A escola saiu para o ensaio de rua e as alas não acertam o passo com o samba.',
    tipo: 'Comum',
    semanas: { de: 1, ate: 5 },
    problema: 46,
    prazo: 4,
    quesitos: ['Harmonia', 'Evolucao'],
    padrao: [[{ k: 'estrago', valor: 7 }], [{ k: 'estrago', valor: 6 }, { k: 'cansaco', n: 1 }], [{ k: 'estrago', valor: 9 }]],
  },
  {
    id: 'fornecedor-atrasou-o-ferro',
    nome: 'Fornecedor Atrasou o Ferro',
    descricao: 'A ferragem do abre-alas não chegou e o barracão parou.',
    tipo: 'Comum',
    semanas: { de: 4 },
    problema: 52,
    prazo: 4,
    quesitos: ['AlegoriasAderecos'],
    padrao: [[{ k: 'trava', tag: 'Barracao', n: 1 }, { k: 'estrago', valor: 9 }], [{ k: 'estrago', valor: 15 }], [{ k: 'estrago', valor: 15 }]],
  },
  {
    id: 'briga-na-ala-das-passistas',
    nome: 'Briga na Ala das Passistas',
    descricao: 'Duas passistas brigaram por posição e metade da ala ameaça não desfilar.',
    tipo: 'Comum',
    semanas: { de: 4 },
    problema: 42,
    prazo: 3,
    quesitos: ['Evolucao', 'ComissaoDeFrente'],
    padrao: [[{ k: 'estrago', valor: 17 }], [{ k: 'pressao', n: 3 }], [{ k: 'estrago', valor: 17 }]],
  },
  {
    id: 'chuva-no-ensaio-de-quadra',
    nome: 'Chuva no Ensaio de Quadra',
    descricao: 'Temporal no dia do ensaio. A bateria molhou e o pessoal quer ir embora.',
    tipo: 'Comum',
    semanas: { de: 1, ate: 5 },
    problema: 44,
    prazo: 4,
    quesitos: ['Bateria', 'Harmonia'],
    padrao: [[{ k: 'cansaco', n: 2 }], [{ k: 'estrago', valor: 6 }], [{ k: 'estrago', valor: 7 }]],
  },
  {
    id: 'costureiras-sobrecarregadas',
    nome: 'Costureiras Sobrecarregadas',
    descricao: 'O ateliê está com três alas atrasadas e as costureiras ameaçam parar.',
    tipo: 'Comum',
    semanas: { de: 5 },
    problema: 52,
    prazo: 4,
    quesitos: ['Fantasia'],
    padrao: [[{ k: 'estrago', valor: 9, vezes: 2 }], [{ k: 'cansaco', n: 1 }, { k: 'estrago', valor: 9 }], [{ k: 'estrago', valor: 17 }]],
  },
  {
    id: 'fiscalizacao-da-prefeitura',
    nome: 'Fiscalização da Prefeitura',
    descricao: 'Fiscais apareceram no barracão cobrando alvará e laudo dos bombeiros.',
    tipo: 'Comum',
    semanas: { de: 6 },
    problema: 48,
    prazo: 3,
    quesitos: ['AlegoriasAderecos', 'Enredo'],
    padrao: [[{ k: 'fraqueza', n: 1 }, { k: 'estrago', valor: 20 }], [{ k: 'papelada', n: 1 }, { k: 'estrago', valor: 9 }], [{ k: 'estrago', valor: 15 }]],
  },
  {
    id: 'interprete-rouco',
    nome: 'Intérprete Rouco',
    descricao: 'O intérprete perdeu a voz a dias da final do samba.',
    tipo: 'Comum',
    semanas: { de: 1, ate: 5 },
    problema: 40,
    prazo: 3,
    quesitos: ['SambaEnredo', 'Harmonia'],
    padrao: [[{ k: 'pressao', n: 2 }, { k: 'estrago', valor: 4 }], [{ k: 'estrago', valor: 7 }], [{ k: 'estrago', valor: 7 }]],
  },
  {
    id: 'casal-desencontrado',
    nome: 'Casal Desencontrado',
    descricao: 'Mestre-sala e porta-bandeira não se entendem na coreografia nova.',
    tipo: 'Comum',
    semanas: { de: 1, ate: 5 },
    problema: 44,
    prazo: 4,
    quesitos: ['MestreSalaPortaBandeira'],
    padrao: [[{ k: 'estrago', valor: 6 }], [{ k: 'estrago', valor: 6 }], [{ k: 'pressao', n: 2 }]],
  },

  {
    id: 'quadra-vazia-na-segunda',
    nome: 'Quadra Vazia na Segunda',
    descricao: 'Ensaio de segunda-feira com metade da comunidade. Quem veio está cansado e quer ir embora cedo.',
    tipo: 'Comum',
    semanas: { de: 1, ate: 5 },
    problema: 38,
    prazo: 4,
    quesitos: ['Evolucao', 'Harmonia'],
    padrao: [[{ k: 'estrago', valor: 5 }], [{ k: 'estrago', valor: 5 }], [{ k: 'cansaco', n: 1 }, { k: 'estrago', valor: 3 }]],
  },
  {
    id: 'torcida-comprada',
    nome: 'Torcida Comprada',
    descricao: 'Uma parceria rival pagou ônibus e camisa para lotar a quadra. A torcida vaia qualquer samba que não seja o deles.',
    tipo: 'Comum',
    semanas: { de: 7 },
    problema: 54,
    prazo: 4,
    quesitos: ['SambaEnredo', 'Harmonia'],
    padrao: [
      [{ k: 'trava', tag: 'Canto', n: 1 }, { k: 'estrago', valor: 12 }],
      [{ k: 'estrago', valor: 11, vezes: 2 }],
      [{ k: 'pressao', n: 2 }, { k: 'estrago', valor: 9 }],
    ],
  },

  // ---------- Crises ----------
  {
    id: 'incendio-no-barracao',
    nome: 'Incêndio no Barracão',
    descricao: 'Um curto-circuito queimou parte de duas alegorias. A escola corre contra o tempo.',
    tipo: 'Crise',
    semanas: { de: 5 },
    problema: 84,
    prazo: 5,
    quesitos: ['AlegoriasAderecos', 'Fantasia'],
    padrao: [
      [{ k: 'estrago', valor: 13 }],
      [{ k: 'cansaco', n: 2 }, { k: 'estrago', valor: 8 }],
      [{ k: 'estrago', valor: 17 }],
      [{ k: 'trava', tag: 'Barracao', n: 1 }, { k: 'estrago', valor: 9 }],
    ],
  },
  {
    id: 'debandada-da-bateria',
    nome: 'Debandada da Bateria',
    descricao: 'Uma escola rival está levando ritmistas com cachê. A bateria está rachada.',
    tipo: 'Crise',
    semanas: { de: 7 },
    problema: 82,
    prazo: 5,
    quesitos: ['Bateria'],
    padrao: [[{ k: 'vulneravel', n: 1 }, { k: 'pressao', n: 2 }], [{ k: 'estrago', valor: 8, vezes: 2 }], [{ k: 'estrago', valor: 14 }]],
  },

  // ---------- Chefe do Ato 1 ----------
  {
    id: 'final-do-samba',
    nome: 'Final da Disputa de Samba',
    descricao:
      'Noite da final na quadra lotada. As parcerias rivais trouxeram torcida, e a escola precisa sair com um samba que a comunidade abrace.',
    tipo: 'Chefe',
    semanas: { de: 13 },
    problema: 115,
    prazo: 6,
    quesitos: ['SambaEnredo', 'Harmonia'],
    padrao: [
      [{ k: 'cansaco', n: 2 }, { k: 'estrago', valor: 6 }],
      [{ k: 'estrago', valor: 6, vezes: 2 }],
      [{ k: 'trava', tag: 'Canto', n: 1 }, { k: 'estrago', valor: 9 }],
      [{ k: 'pressao', n: 3 }],
      [{ k: 'estrago', valor: 16 }],
    ],
  },
];

export const DESAFIOS: Readonly<Record<string, DesafioDef>> = Object.fromEntries(lista.map((d) => [d.id, d]));
export const DESAFIOS_COMUNS = lista.filter((d) => d.tipo === 'Comum');
/** As primeiras semanas comuns de cada ato saem do grupo de começo; as seguintes, do grupo de fim. */
export const COMUNS_INICIO = DESAFIOS_COMUNS.filter((d) => d.semanas.de === 1);
export const COMUNS_FIM = DESAFIOS_COMUNS.filter((d) => d.semanas.de > 1);
export const CRISES = lista.filter((d) => d.tipo === 'Crise');
export const CHEFE_ATO_1 = 'final-do-samba';

export function desafio(id: string): DesafioDef {
  const d = DESAFIOS[id];
  if (!d) throw new Error(`Desafio desconhecido: ${id}`);
  return d;
}
