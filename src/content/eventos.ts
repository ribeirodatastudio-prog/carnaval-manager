import type { Quesito } from '../engine/tipos';

/**
 * Eventos do mapa ("?" do StS). Toda opção mostra a consequência antes da escolha.
 * Vários trocam Comunidade por dinheiro: é o dilema de toda escola de samba.
 */
export type EfeitoEvento =
  | { k: 'comunidade'; n: number }
  | { k: 'comunidadeMax'; n: number }
  | { k: 'caixa'; n: number }
  | { k: 'carta'; id: string }
  | { k: 'preparo'; quesito: Quesito; n: number }
  | { k: 'preparoTodos'; n: number }
  | { k: 'patua' };

export interface OpcaoEvento {
  rotulo: string;
  consequencia: string;
  efeitos: EfeitoEvento[];
}

export interface EventoDef {
  id: string;
  nome: string;
  texto: string;
  opcoes: OpcaoEvento[];
}

const lista: EventoDef[] = [
  {
    id: 'show-fora-de-casa',
    nome: 'Show fora de casa',
    texto: 'Uma casa de shows da Zona Sul quer a bateria num sábado. O cachê é bom, mas o pessoal já está cansado dos ensaios.',
    opcoes: [
      {
        rotulo: 'Aceitar o show',
        consequencia: 'Ganha R$ 40 mil. Perde 6 de Comunidade.',
        efeitos: [
          { k: 'caixa', n: 40000 },
          { k: 'comunidade', n: -6 },
        ],
      },
      {
        rotulo: 'Ensaiar na quadra',
        consequencia: '+5 de Preparo em Bateria.',
        efeitos: [{ k: 'preparo', quesito: 'Bateria', n: 5 }],
      },
    ],
  },
  {
    id: 'cervejaria-quer-o-enredo',
    nome: 'A cervejaria quer o enredo',
    texto: 'Uma cervejaria oferece patrocínio se a marca aparecer no abre-alas. A velha guarda torce o nariz.',
    opcoes: [
      {
        rotulo: 'Fechar o patrocínio',
        consequencia: 'Ganha R$ 70 mil. Perde 10 de Comunidade.',
        efeitos: [
          { k: 'caixa', n: 70000 },
          { k: 'comunidade', n: -10 },
        ],
      },
      {
        rotulo: 'Recusar',
        consequencia: 'Recupera 4 de Comunidade.',
        efeitos: [{ k: 'comunidade', n: 4 }],
      },
    ],
  },
  {
    id: 'feijoada-ou-rifa',
    nome: 'Domingo de arrecadação',
    texto: 'A diretoria quer arrecadar no domingo. Rifa dá dinheiro rápido; feijoada aproxima a comunidade, mas custa.',
    opcoes: [
      {
        rotulo: 'Fazer a rifa',
        consequencia: 'Ganha R$ 25 mil. Perde 3 de Comunidade.',
        efeitos: [
          { k: 'caixa', n: 25000 },
          { k: 'comunidade', n: -3 },
        ],
      },
      {
        rotulo: 'Feijoada beneficente',
        consequencia: 'Gasta R$ 15 mil. Recupera 10 de Comunidade.',
        efeitos: [
          { k: 'caixa', n: -15000 },
          { k: 'comunidade', n: 10 },
        ],
      },
    ],
  },
  {
    id: 'entrevista-na-tv',
    nome: 'Entrevista na TV',
    texto: 'Um programa de domingo quer o presidente ao vivo. Dá para falar do enredo ou alimentar a rivalidade.',
    opcoes: [
      {
        rotulo: 'Falar do enredo',
        consequencia: '+5 de Preparo em Enredo.',
        efeitos: [{ k: 'preparo', quesito: 'Enredo', n: 5 }],
      },
      {
        rotulo: 'Provocar a rival',
        consequencia: 'Ganha R$ 30 mil em patrocínio. Perde 5 de Comunidade.',
        efeitos: [
          { k: 'caixa', n: 30000 },
          { k: 'comunidade', n: -5 },
        ],
      },
    ],
  },
  {
    id: 'oficina-das-criancas',
    nome: 'Oficina de percussão',
    texto: 'Os pais da comunidade pedem uma oficina de percussão para as crianças. Custa, mas forma a bateria do futuro.',
    opcoes: [
      {
        rotulo: 'Abrir a oficina',
        consequencia: 'Gasta R$ 20 mil. +5 de Comunidade máxima até o fim da temporada.',
        efeitos: [
          { k: 'caixa', n: -20000 },
          { k: 'comunidadeMax', n: 5 },
        ],
      },
      {
        rotulo: 'Deixar para o ano que vem',
        consequencia: 'Nada acontece.',
        efeitos: [],
      },
    ],
  },
  {
    id: 'ex-ritmista-volta',
    nome: 'Um ritmista volta para casa',
    texto: 'Um ritmista que tinha ido para a rival quer voltar. Parte da bateria não perdoou.',
    opcoes: [
      {
        rotulo: 'Receber de volta',
        consequencia: 'Ganha a carta Tamborim Afiado. Perde 4 de Comunidade.',
        efeitos: [
          { k: 'carta', id: 'tamborim-afiado' },
          { k: 'comunidade', n: -4 },
        ],
      },
      {
        rotulo: 'Fechar a porta',
        consequencia: 'Recupera 3 de Comunidade.',
        efeitos: [{ k: 'comunidade', n: 3 }],
      },
    ],
  },
  {
    id: 'visita-ao-terreiro',
    nome: 'Visita ao terreiro',
    texto: 'A ala das baianas convida a diretoria para pedir proteção ao carnaval no terreiro da comunidade.',
    opcoes: [
      {
        rotulo: 'Ir com a diretoria',
        consequencia: 'Ganha um patuá de temporada. Perde 3 de Comunidade com quem não foi.',
        efeitos: [{ k: 'patua' }, { k: 'comunidade', n: -3 }],
      },
      {
        rotulo: 'Mandar uma oferenda',
        consequencia: 'Gasta R$ 10 mil. +2 de Preparo em todos os quesitos.',
        efeitos: [
          { k: 'caixa', n: -10000 },
          { k: 'preparoTodos', n: 2 },
        ],
      },
    ],
  },
];

export const EVENTOS: Readonly<Record<string, EventoDef>> = Object.fromEntries(lista.map((e) => [e.id, e]));
export const LISTA_EVENTOS = lista;

export function evento(id: string): EventoDef {
  const e = EVENTOS[id];
  if (!e) throw new Error(`Evento desconhecido: ${id}`);
  return e;
}
