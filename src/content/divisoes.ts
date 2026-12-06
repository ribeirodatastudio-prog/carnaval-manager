/**
 * A divisão funciona como o Ascension do StS: quanto mais alta, mais crises obrigatórias no caminho.
 * A mesma escola sobe ou cai de divisão e o ato muda junto.
 */
export type Divisao = 'Grupo Especial' | 'Série Ouro' | 'Série Prata' | 'Série Bronze';

export interface ConfigDivisao {
  /** Linhas do mapa (0 = primeira semana) em que todos os caminhos passam por uma crise. */
  linhasDeCrise: number[];
}

export const DIVISOES: Record<Divisao, ConfigDivisao> = {
  'Grupo Especial': { linhasDeCrise: [8] },
  'Série Ouro': { linhasDeCrise: [] },
  'Série Prata': { linhasDeCrise: [] },
  'Série Bronze': { linhasDeCrise: [] },
};
