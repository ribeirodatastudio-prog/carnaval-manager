/**
 * Gerador pseudoaleatório com semente (mulberry32).
 * O estado é um único número guardado dentro do estado do jogo, então
 * qualquer partida pode ser repetida a partir da semente e das ações.
 */

export interface Sorteio<T> {
  valor: T;
  rng: number;
}

export function proximo(rng: number): Sorteio<number> {
  let t = (rng + 0x6d2b79f5) | 0;
  const novo = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const valor = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { valor, rng: novo };
}

/** Inteiro entre min e max, inclusive. */
export function inteiro(rng: number, min: number, max: number): Sorteio<number> {
  const s = proximo(rng);
  return { valor: min + Math.floor(s.valor * (max - min + 1)), rng: s.rng };
}

export function escolher<T>(rng: number, lista: readonly T[]): Sorteio<T> {
  if (lista.length === 0) throw new Error('escolher: lista vazia');
  const s = inteiro(rng, 0, lista.length - 1);
  return { valor: lista[s.valor], rng: s.rng };
}

/** Fisher–Yates. Devolve uma cópia embaralhada. */
export function embaralhar<T>(rng: number, lista: readonly T[]): Sorteio<T[]> {
  const copia = [...lista];
  let r = rng;
  for (let i = copia.length - 1; i > 0; i--) {
    const s = inteiro(r, 0, i);
    r = s.rng;
    [copia[i], copia[s.valor]] = [copia[s.valor], copia[i]];
  }
  return { valor: copia, rng: r };
}

/** Transforma um texto (ou número) em semente inicial. */
export function semente(origem: string | number): number {
  const texto = String(origem);
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h | 0;
}
