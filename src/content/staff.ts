import type { Sinergia, StaffPerfil, Tag } from '../engine/tipos';

/**
 * Perfis de staff da fase 2. Cada profissional principal traz uma sinergia:
 * as cartas dele entram no baralho e as recompensas passam a oferecer cartas dessa família.
 * Os nomes reais entram com o mercado (fase 4).
 */
const lista: StaffPerfil[] = [
  {
    id: 'mestre-cadenciado',
    cargo: 'MestreDeBateria',
    nome: 'Mestre de bateria cadenciado',
    descricao: 'Bateria de muitas bossas curtas. Cartas baratas que ficam mais fortes jogadas em sequência.',
    sinergia: 'Cadencia',
    cartas: ['paradinha'],
  },
  {
    id: 'interprete-puxador',
    cargo: 'Interprete',
    nome: 'Intérprete puxador de arquibancada',
    descricao: 'Esquenta a quadra até ela resolver sozinha. A Empolgação trabalha a cada fim de turno.',
    sinergia: 'Empolgacao',
    cartas: ['chamada-do-interprete'],
  },
  {
    id: 'carnavalesco-barracao',
    cargo: 'Carnavalesco',
    nome: 'Carnavalesco de barracão',
    descricao: 'Alegorias grandes e engenharia. Junta Material e transforma tudo de uma vez em Resolução.',
    sinergia: 'Material',
    cartas: ['riscado-do-carnavalesco', 'mutirao-da-comunidade'],
  },
  {
    id: 'carnavalesco-afro',
    cargo: 'Carnavalesco',
    nome: 'Carnavalesco de enredo afro',
    descricao: 'Enredos de raiz, orixás e resistência. Acumula Axé, que soma em toda carta que Resolve.',
    sinergia: 'Axe',
    cartas: ['enredo-de-raiz', 'oferenda'],
  },
];

export const STAFF: Readonly<Record<string, StaffPerfil>> = Object.fromEntries(lista.map((s) => [s.id, s]));

export function staff(id: string): StaffPerfil {
  const s = STAFF[id];
  if (!s) throw new Error(`Staff desconhecido: ${id}`);
  return s;
}

export const TAG_DA_SINERGIA: Record<Sinergia, Tag> = {
  Cadencia: 'Bateria',
  Empolgacao: 'Canto',
  Material: 'Barracao',
  Axe: 'Axe',
};

export const NOME_SINERGIA: Record<Sinergia, string> = {
  Cadencia: 'Cadência',
  Empolgacao: 'Empolgação',
  Material: 'Material',
  Axe: 'Axé',
};

/** Famílias neutras: aparecem nas recompensas de qualquer escola. */
export const TAGS_NEUTRAS: readonly Tag[] = ['Harmonia', 'Comunidade', 'Verba'];
