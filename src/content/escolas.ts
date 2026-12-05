import type { EscolaDef } from '../engine/tipos';

/** Na fase 1 há uma escola fixa. As 84 escolas de escolas_db.json entram na fase 5. */
export const PORTELA: EscolaDef = {
  id: 'portela',
  nome: 'Portela',
  bandeira: '/flags/portela.jpg',
  corPrincipal: '#002580',
  corSecundaria: '#d7d7e3',
  comunidadeMax: 75,
  caixaInicial: 150000,
  receitaSemanal: 15000,
  energiaMax: 3,
  patuaInicial: 'velha-guarda-show',
  baralhoInicial: [
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'mutirao-da-comunidade',
    'paradinha',
    'chamada-do-interprete',
    'riscado-do-carnavalesco',
    'puxa-a-ala',
  ],
};
