import { POOL_RECOMPENSA } from '../content/cartas';
import { REGRAS } from './regras';
import { TAG_DA_SINERGIA, TAGS_NEUTRAS } from '../content/staff';
import { inteiro, proximo } from './rng';
import type { CartaDef, Raridade, Sinergia, Tag, TipoDesafio } from './tipos';

/**
 * Sorteio de cartas de recompensa com pity timer, como no Slay the Spire:
 * a chance de rara começa negativa, sobe 1 ponto a cada carta comum oferecida
 * e volta ao início quando sai uma rara.
 */
export const PITY_INICIAL = -5;

const CHANCES: Record<TipoDesafio, { rara: number; incomum: number }> = {
  // Calibrado pela análise do StS2: no ato, as ofertas ficam perto de 50/35/15 (comum/incomum/rara).
  Comum: { rara: 6, incomum: 36 },
  Crise: { rara: 20, incomum: 40 },
  Chefe: { rara: 100, incomum: 0 },
};

/** Cartas que a escola pode receber: as famílias das sinergias do staff e as neutras. */
export function poolDaEscola(sinergias: readonly Sinergia[]): CartaDef[] {
  const tags = new Set<Tag>([...sinergias.map((s) => TAG_DA_SINERGIA[s]), ...TAGS_NEUTRAS]);
  return POOL_RECOMPENSA.filter((c) => tags.has(c.tags[0]) && !REGRAS.cartasFora.has(c.id));
}

export interface OfertaSorteada {
  cartas: string[];
  pity: number;
  rng: number;
}

export function sortearOferta(
  rng: number,
  pity: number,
  tipo: TipoDesafio,
  quantidade = 3,
  pool: readonly CartaDef[] = POOL_RECOMPENSA,
): OfertaSorteada {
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

    const candidatas = disponiveis(pool, raridade, escolhidas);
    const pick = inteiro(r, 0, candidatas.length - 1);
    r = pick.rng;
    escolhidas.push(candidatas[pick.valor].id);
  }
  return { cartas: escolhidas, pity: p, rng: r };
}

function disponiveis(pool: readonly CartaDef[], raridade: Raridade, jaEscolhidas: string[]): CartaDef[] {
  const mesmas = pool.filter((c) => c.raridade === raridade && !jaEscolhidas.includes(c.id));
  if (mesmas.length > 0) return mesmas;
  return pool.filter((c) => !jaEscolhidas.includes(c.id));
}
