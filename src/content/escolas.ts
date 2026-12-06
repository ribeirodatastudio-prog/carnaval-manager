import type { EscolaDef } from '../engine/tipos';

/** Na fase 1 há uma escola fixa. As 84 escolas de escolas_db.json entram na fase 5. */
export const PORTELA: EscolaDef = {
  id: 'portela',
  nome: 'Portela',
  divisao: 'Grupo Especial',
  bandeira: '/flags/portela.jpg',
  corPrincipal: '#002580',
  corSecundaria: '#d7d7e3',
  comunidadeMax: 60,
  caixaInicial: 150000,
  receitaSemanal: 15000,
  energiaMax: 3,
  patuaInicial: 'velha-guarda-show',
  // Identidade: fica com qualquer staff. O staff soma as cartas dele (ver content/staff.ts).
  baralhoIdentidade: [
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'ensaio-de-quadra',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'jogo-de-cintura',
    'puxa-a-ala',
  ],
  staffFixo: ['mestre-cadenciado', 'interprete-puxador'],
  carnavalescos: ['carnavalesco-afro', 'carnavalesco-barracao'],
};
