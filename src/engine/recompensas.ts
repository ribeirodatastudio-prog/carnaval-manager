import { POOL_RECOMPENSA } from '../content/cartas';
import { inteiro, proximo } from './rng';
import type { CartaDef, Raridade, TipoDesafio } from './tipos';

/**
 * Sorteio de cartas de recompensa com pity timer, como no Slay the Spire:
 * a chance de rara começa negativa, sobe 1 ponto a cada carta comum oferecida
 * e volta ao início quando sai uma rara.
 */
export const PITY_INICIAL = -5;

const CHANCES: Record<TipoDesafio, { rara: number; incomum: number }> = {
  Comum: { rara: 3, incomum: 37 },
  Crise: { rara: 10, incomum: 40 },
};

export interface OfertaSorteada {
  cartas: string[];
  pity: number;
  rng: number;
}

export function sortearOferta(rng: number, pity: number, tipo: TipoDesafio, quantidade = 3): OfertaSorteada {
  let r = rng;
  let p = pity;
  const escolhidas: string[] = [];

  for (let i = 0; i < quantidade; i++) {
    const rolagem = proximo(r);
    r = rolagem.rng;
    const pct = rolagem.valor * 100;
    const { rara, incomum } = CHANCES[tipo];

    let raridade: Raridade;
    if (pct < rara + p) raridade = 'Rara';
    else if (pct < rara + p + incomum) raridade = 'Incomum';
    else raridade = 'Comum';

    if (raridade === 'Rara') p = PITY_INICIAL;
    else if (raridade === 'Comum') p += 1;

    const candidatas = disponiveis(raridade, escolhidas);
    const pick = inteiro(r, 0, candidatas.length - 1);
    r = pick.rng;
    escolhidas.push(candidatas[pick.valor].id);
  }
  return { cartas: escolhidas, pity: p, rng: r };
}

function disponiveis(raridade: Raridade, jaEscolhidas: string[]): CartaDef[] {
  const mesmas = POOL_RECOMPENSA.filter((c) => c.raridade === raridade && !jaEscolhidas.includes(c.id));
  if (mesmas.length > 0) return mesmas;
  return POOL_RECOMPENSA.filter((c) => !jaEscolhidas.includes(c.id));
}
