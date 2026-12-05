import type { AcaoDesafio, CartaDef, Quesito, Tag, TipoCarta } from '@/engine';

export const NOME_QUESITO: Record<Quesito, string> = {
  Bateria: 'Bateria',
  SambaEnredo: 'Samba-Enredo',
  Harmonia: 'Harmonia',
  Evolucao: 'Evolução',
  Enredo: 'Enredo',
  AlegoriasAderecos: 'Alegorias e Adereços',
  Fantasia: 'Fantasias',
  ComissaoDeFrente: 'Comissão de Frente',
  MestreSalaPortaBandeira: 'Mestre-Sala e Porta-Bandeira',
};

export const NOME_TIPO: Record<TipoCarta, string> = {
  Acao: 'Ação',
  Habilidade: 'Habilidade',
  Poder: 'Poder',
  Status: 'Status',
};

const FAMILIA: Record<Tag, { nome: string; cor: string }> = {
  Bateria: { nome: 'Bateria', cor: 'var(--color-fam-bateria)' },
  Barracao: { nome: 'Barracão', cor: 'var(--color-fam-barracao)' },
  Canto: { nome: 'Canto', cor: 'var(--color-fam-canto)' },
  Axe: { nome: 'Axé', cor: 'var(--color-fam-axe)' },
  Harmonia: { nome: 'Harmonia', cor: 'var(--color-fam-harmonia)' },
  Comunidade: { nome: 'Comunidade', cor: 'var(--color-fam-comunidade)' },
  Verba: { nome: 'Verba', cor: 'var(--color-fam-verba)' },
};

/** A família principal é a primeira tag; Mutirão (Comunidade + Barracão) fica azul. */
export function familia(def: CartaDef): { nome: string; cor: string } {
  if (def.tipo === 'Status') return { nome: 'Status', cor: 'var(--color-fam-status)' };
  return FAMILIA[def.tags[0]] ?? { nome: 'Geral', cor: 'var(--color-prata)' };
}

export function dinheiro(valor: number): string {
  if (Math.abs(valor) >= 1_000_000) return `R$ ${(valor / 1_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} mi`;
  return `R$ ${Math.round(valor / 1000).toLocaleString('pt-BR')} mil`;
}

/** Frase curta para cada ação do desafio, já com a Pressão somada. */
export function descreverAcao(a: AcaoDesafio, pressao: number): string {
  switch (a.k) {
    case 'estrago': {
      const v = a.valor + pressao;
      return a.vezes && a.vezes > 1 ? `Estrago ${v} × ${a.vezes}` : `Estrago ${v}`;
    }
    case 'cansaco':
      return a.n === 1 ? 'Coloca 1 Cansaço no descarte' : `Coloca ${a.n} Cansaço no descarte`;
    case 'reforco':
      return `Problema cresce ${a.valor}`;
    case 'pressao':
      return `Pressão +${a.n} em todo estrago`;
  }
}
