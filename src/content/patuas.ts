import type { PatuaDef } from '../engine/tipos';

/**
 * Patuás da fase 1. O de escola é o inicial e permanente; os de temporada saem como prêmio das crises.
 * Mangueira e Beija-Flor têm o patuá descrito no documento de design e entram com as outras escolas.
 */
const lista: PatuaDef[] = [
  // ---------- Escola ----------
  {
    id: 'velha-guarda-show',
    nome: 'Velha Guarda Show',
    tipo: 'Escola',
    texto: 'A tradição abre os trabalhos: começa cada semana com 1 de Axé.',
    inicioSemana: [{ k: 'axe', n: 1 }],
  },

  {
    id: 'luxo-de-nilopolis',
    nome: 'Luxo de Nilópolis',
    tipo: 'Escola',
    texto: 'O barracão nunca para: começa cada semana com 2 de Material.',
    inicioSemana: [{ k: 'material', n: 2 }],
  },

  // ---------- Profissionais (o staff é relíquia; nomes reais entram com o mercado) ----------
  {
    id: 'mestre-de-bateria-portela',
    nome: 'Mestre Vitinho',
    tipo: 'Profissional',
    cargo: 'MestreDeBateria',
    nivel: 'Bom',
    texto: 'Bateria segura: começa cada semana com Proteção 4.',
    inicioSemana: [{ k: 'protecao', valor: 4 }],
  },
  {
    id: 'interprete-portela',
    nome: 'Zé Paulo Sierra',
    tipo: 'Profissional',
    cargo: 'Interprete',
    nivel: 'Ótimo',
    texto: 'Puxa a quadra desde o primeiro minuto: compra 1 carta a mais no primeiro turno.',
    inicioSemana: [{ k: 'comprar', n: 1 }],
  },
  {
    id: 'carnavalesco-portela',
    // Profissional ruim tem nome inventado.
    nome: 'Valdecir Purpurina',
    tipo: 'Profissional',
    cargo: 'Carnavalesco',
    nivel: 'Ruim',
    texto: 'Estoura o orçamento: R$ 5 mil a menos de receita por semana.',
    receitaExtra: -5000,
  },
  {
    id: 'mestre-de-bateria-beija-flor',
    nome: 'Mestres Rodney e Plínio',
    tipo: 'Profissional',
    cargo: 'MestreDeBateria',
    nivel: 'Ótimo',
    texto: 'Bateria afinada: +1 de energia no primeiro turno de cada semana.',
    inicioSemana: [{ k: 'energia', n: 1 }],
  },
  {
    id: 'interprete-beija-flor',
    // Profissional ruim tem nome inventado.
    nome: 'Juninho Fôlego Curto',
    tipo: 'Profissional',
    cargo: 'Interprete',
    nivel: 'Ruim',
    texto: 'Voz cansada: começa cada semana com 1 Cansaço na mão.',
    inicioSemana: [{ k: 'criarCarta', id: 'cansaco', n: 1 }],
  },
  {
    id: 'carnavalesco-beija-flor',
    nome: 'João Vitor Araújo',
    tipo: 'Profissional',
    cargo: 'Carnavalesco',
    nivel: 'Bom',
    texto: 'Mão para alegoria: começa cada semana com 1 de Material a mais.',
    inicioSemana: [{ k: 'material', n: 1 }],
  },

  // ---------- Temporada ----------
  {
    id: 'fita-do-bonfim',
    nome: 'Fita do Bonfim',
    tipo: 'Temporada',
    texto: 'Ganha 1 de energia no primeiro turno de cada semana.',
    inicioSemana: [{ k: 'energia', n: 1 }],
  },
  {
    id: 'caderno-de-ensaios',
    nome: 'Caderno de Ensaios',
    tipo: 'Temporada',
    texto: 'Compra 2 cartas a mais no primeiro turno de cada semana.',
    inicioSemana: [{ k: 'comprar', n: 2 }],
  },
  {
    id: 'ferradura-do-barracao',
    arquetipo: 'Luxo',
    nome: 'Ferradura do Barracão',
    tipo: 'Temporada',
    texto: 'Começa cada semana com 3 de Material.',
    inicioSemana: [{ k: 'material', n: 3 }],
  },
  {
    id: 'apito-do-mestre',
    arquetipo: 'ChaoDeQuadra',
    nome: 'Apito do Mestre',
    tipo: 'Temporada',
    texto: 'Começa cada semana com 1 de Cadência.',
    inicioSemana: [{ k: 'cadencia', n: 1 }],
  },
  {
    id: 'microfone-de-ouro',
    arquetipo: 'ChaoDeQuadra',
    nome: 'Microfone de Ouro',
    tipo: 'Temporada',
    texto: 'Começa cada semana com 3 de Empolgação.',
    inicioSemana: [{ k: 'empolgacao', n: 3 }],
  },
  {
    id: 'pemba-riscada',
    arquetipo: 'Raiz',
    nome: 'Pemba Riscada',
    tipo: 'Temporada',
    texto: 'Começa cada semana com 1 de Axé a mais.',
    inicioSemana: [{ k: 'axe', n: 1 }],
  },
  {
    id: 'guarda-chuva-furado',
    nome: 'Guarda-Chuva Furado',
    tipo: 'Temporada',
    texto: 'Começa cada semana com Proteção 8.',
    inicioSemana: [{ k: 'protecao', valor: 8 }],
  },
  {
    id: 'garrafa-de-cafe',
    nome: 'Garrafa de Café',
    tipo: 'Temporada',
    texto: 'Ao vencer uma semana, recupera 4 de Comunidade.',
    curaVitoria: 4,
  },
  {
    id: 'livro-caixa',
    nome: 'Livro-Caixa',
    tipo: 'Temporada',
    texto: 'Entram R$ 10 mil a mais de receita toda semana.',
    receitaExtra: 10000,
  },
];

export const PATUAS: Readonly<Record<string, PatuaDef>> = Object.fromEntries(lista.map((p) => [p.id, p]));
export const PATUAS_TEMPORADA = lista.filter((p) => p.tipo === 'Temporada');

export function patua(id: string): PatuaDef {
  const p = PATUAS[id];
  if (!p) throw new Error(`Patuá desconhecido: ${id}`);
  return p;
}
