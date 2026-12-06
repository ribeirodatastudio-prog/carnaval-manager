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

export const NOME_TAG: Record<Tag, string> = {
  Bateria: 'Bateria',
  Barracao: 'Barracão',
  Canto: 'Canto',
  Axe: 'Axé',
  Harmonia: 'Harmonia',
  Comunidade: 'Comunidade',
  Verba: 'Verba',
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
    case 'trava':
      return `Cartas de ${NOME_TAG[a.tag]} custam +${a.n} no próximo turno`;
    case 'papelada':
      return `Você compra ${a.n} carta a menos no próximo turno`;
    case 'pressao':
      return `Pressão +${a.n} em todo estrago`;
    case 'vulneravel':
      return `Deixa você Vulnerável por ${a.n} turno(s)`;
    case 'fraqueza':
      return `Deixa você Fraco por ${a.n} turno(s)`;
  }
}

/** Explicações curtas das palavras-chave, como as dicas de carta do StS. */
export const GLOSSARIO: Record<string, string> = {
  Resolve: 'Reduz o Problema da semana. Zerou o Problema, venceu a semana.',
  'Proteção': 'Segura o estrago do desafio neste turno. Some no início do seu próximo turno.',
  'Axé': 'Cada ponto soma +1 em toda carta que Resolve, até o fim da semana. Funciona com qualquer carta que Resolve.',
  'Cadência': 'Cada ponto soma +1 nas cartas de Bateria que Resolvem, até o fim da semana.',
  Material: 'Fichas do barracão. Ficam até o fim da semana. O primeiro Material da semana coloca o Riscado do Carnavalesco na mão. Só o Riscado resolve mais quanto mais Material houver (sem gastar).',
  Firmeza: 'Cada ponto soma +1 em toda Proteção dada por carta, até o fim da semana.',
  'Vulnerável': 'No desafio: suas cartas resolvem 50% a mais. Em você: o estrago é 50% maior. Cai 1 por turno.',
  Fraco: 'No desafio: o estrago dele é 25% menor. Em você: suas cartas resolvem 25% menos. Cai 1 por turno.',
  'Empolgação': 'No fim de cada turno, a quadra empolgada resolve sozinha o valor da Empolgação, e depois ela cai 1.',
  Poder: 'Fica ativo até o fim da semana. Sai do baralho da semana depois de jogado.',
  Exaure: 'Sai do baralho da semana depois de jogada.',
  'Retém': 'Não é descartada no fim do turno: continua na mão.',
  Verba: 'Paga com o caixa da escola em vez de energia.',
  'Cansaço': 'Não pode ser jogada. Se ficar na mão no fim do turno, você perde 1 de Comunidade.',
};

export function palavrasChave(def: CartaDef): string[] {
  const texto = `${def.nome} ${def.texto} ${def.tipo === 'Poder' ? 'Poder' : ''} ${def.custoVerba ? 'Verba' : ''}`;
  return Object.keys(GLOSSARIO).filter((k) => texto.includes(k));
}
