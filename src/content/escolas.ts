import type { EscolaDef } from '../engine/tipos';

/**
 * Escolas jogáveis. Cada uma tem um arquétipo (o "personagem" do StS2), que define o baralho inicial e as
 * cartas que aparecem nas recompensas. O arquétipo não aparece na tela: a descrição só dá pistas.
 * As 84 escolas de escolas_db.json entram na fase 5.
 */
export const PORTELA: EscolaDef = {
  id: 'portela',
  nome: 'Portela',
  divisao: 'Grupo Especial',
  bandeira: '/flags/portela.jpg',
  corPrincipal: '#002580',
  corSecundaria: '#d7d7e3',
  arquetipo: 'Raiz',
  descricao: 'Tradição de Madureira. A comunidade aguenta o tranco, paga o preço quando precisa e cresce com o Axé.',
  comunidadeMax: 55,
  caixaInicial: 150000,
  receitaSemanal: 15000,
  energiaMax: 3,
  patuaInicial: 'velha-guarda-show',
  baralhoInicial: [
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'enredo-de-raiz',
  ],
  profissionais: ['mestre-de-bateria-portela', 'interprete-portela', 'carnavalesco-portela'],
};

export const BEIJA_FLOR: EscolaDef = {
  id: 'beija-flor',
  nome: 'Beija-Flor',
  divisao: 'Grupo Especial',
  bandeira: '/flags/beija-flor.jpg',
  corPrincipal: '#1b3f8b',
  corSecundaria: '#ffffff',
  arquetipo: 'Luxo',
  descricao: 'Nilópolis e o luxo. Caixa cheio, barracão que não para e um carnavalesco que transforma material em espetáculo.',
  comunidadeMax: 55,
  caixaInicial: 300000,
  receitaSemanal: 25000,
  energiaMax: 3,
  patuaInicial: 'luxo-de-nilopolis',
  baralhoInicial: [
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'mutirao-da-comunidade',
    'adiantamento',
  ],
  profissionais: ['mestre-de-bateria-beija-flor', 'interprete-beija-flor', 'carnavalesco-beija-flor'],
};

export const ESCOLAS: readonly EscolaDef[] = [PORTELA, BEIJA_FLOR];

export function escola(id: string): EscolaDef {
  const e = ESCOLAS.find((x) => x.id === id);
  if (!e) throw new Error(`Escola desconhecida: ${id}`);
  return e;
}
