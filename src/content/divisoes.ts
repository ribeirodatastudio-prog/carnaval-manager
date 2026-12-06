import type { ConfigMapa } from '../engine/mapa';
/**
 * A divisão funciona como o Ascension do StS: quanto mais alta, mais crises no mapa (nunca numa semana fixa).
 * A mesma escola sobe ou cai de divisão e o ato muda junto.
 */
export type Divisao = 'Grupo Especial' | 'Série Ouro' | 'Série Prata' | 'Série Bronze';

export type ConfigDivisao = ConfigMapa;

/**
 * Crise = elite do StS (8% dos nós, ×1,6 do A1 em diante). Sem semana fixa: a divisão só muda a
 * proporção e o máximo de crises por caminho (o mapa é escondido, então o máximo protege o jogador).
 */
export const DIVISOES: Record<Divisao, ConfigDivisao> = {
  'Grupo Especial': { taxaCrise: 0.128, crisesMax: 2 },
  'Série Ouro': { taxaCrise: 0.1, crisesMax: 2 },
  'Série Prata': { taxaCrise: 0.08, crisesMax: 2 },
  'Série Bronze': { taxaCrise: 0.06, crisesMax: 1 },
};
