import { escolher, inteiro, proximo } from './rng';

/**
 * Mapa de um ato, no estilo do Slay the Spire: cada linha é uma semana, cada nó um tipo de semana.
 * O jogador sobe de baixo para cima escolhendo um nó ligado ao atual; a última linha é o chefe.
 */
export type TipoNo = 'Comum' | 'Crise' | 'Evento' | 'Patrocinio' | 'Fornecedores' | 'Folga' | 'Chefe';

export interface NoMapa {
  id: string;
  linha: number;
  coluna: number;
  tipo: TipoNo;
  proximos: string[];
  /** Desafio sorteado quando o nó aparece para o jogador, para mostrar o que a semana prepara. */
  desafioId?: string;
}

export interface Mapa {
  nos: Record<string, NoMapa>;
  /** Linhas antes do chefe. */
  linhas: number;
  colunas: number;
  chefeId: string;
}

export const LINHAS = 12;
export const COLUNAS = 7;
export const CAMINHOS = 6;
/** Linha (0 = primeira) com patrocínio garantido (o baú do StS) e linha com folga antes do chefe. */
export const LINHA_PATROCINIO = 6;
export const LINHA_FOLGA = LINHAS - 1;
/** Crise e folga só a partir desta linha (no StS, elite e fogueira só depois do andar 5 de 15). */
export const LINHA_MINIMA_CRISE_FOLGA = 4;

/**
 * Pesos no estilo do StS: combate é o grosso do mapa (~50%), evento ~22%, folga ~12%, crise ~8%, loja ~6%.
 * Quem foge de combate pelo "?" ainda pode cair numa semana comum (ver CHANCE_COMBATE_EVENTO).
 */
const PESOS: Array<{ tipo: TipoNo; peso: number; desde: number }> = [
  { tipo: 'Comum', peso: 50, desde: 0 },
  { tipo: 'Evento', peso: 22, desde: 1 },
  { tipo: 'Crise', peso: 8, desde: LINHA_MINIMA_CRISE_FOLGA },
  { tipo: 'Fornecedores', peso: 6, desde: 2 },
  { tipo: 'Folga', peso: 12, desde: LINHA_MINIMA_CRISE_FOLGA },
];
/** Tipos que não podem aparecer duas vezes seguidas no mesmo caminho, nem como duas opções da mesma semana. */
const SEM_REPETIR: readonly TipoNo[] = ['Crise', 'Fornecedores', 'Folga'];

const idNo = (linha: number, coluna: number) => `${linha}-${coluna}`;

export function gerarMapa(rngInicial: number, linhasDeCrise: readonly number[] = []): { mapa: Mapa; rng: number } {
  let rng = rngInicial;
  const arestas = new Set<string>(); // "l-c>l2-c2"
  const existe = new Set<string>();

  // 1. Caminhos que sobem sem se cruzar.
  const iniciosUsados: number[] = [];
  for (let p = 0; p < CAMINHOS; p++) {
    let opcoesInicio = Array.from({ length: COLUNAS }, (_, i) => i);
    if (p < 2) opcoesInicio = opcoesInicio.filter((c) => !iniciosUsados.includes(c));
    const ini = escolher(rng, opcoesInicio);
    rng = ini.rng;
    let c = ini.valor;
    iniciosUsados.push(c);
    existe.add(idNo(0, c));

    for (let l = 0; l < LINHAS - 1; l++) {
      const candidatos = [c - 1, c, c + 1].filter((n) => n >= 0 && n < COLUNAS && !cruza(arestas, l, c, n));
      const pick = escolher(rng, candidatos.length > 0 ? candidatos : [c]);
      rng = pick.rng;
      arestas.add(`${idNo(l, c)}>${idNo(l + 1, pick.valor)}`);
      c = pick.valor;
      existe.add(idNo(l + 1, c));
    }
  }

  // 2. Nós e ligações.
  const nos: Record<string, NoMapa> = {};
  for (const id of existe) {
    const [linha, coluna] = id.split('-').map(Number);
    nos[id] = { id, linha, coluna, tipo: 'Comum', proximos: [] };
  }
  for (const a of arestas) {
    const [de, para] = a.split('>');
    if (!nos[de].proximos.includes(para)) nos[de].proximos.push(para);
  }
  const chefeId = 'chefe';
  nos[chefeId] = { id: chefeId, linha: LINHAS, coluna: Math.floor(COLUNAS / 2), tipo: 'Chefe', proximos: [] };
  for (const n of Object.values(nos)) if (n.linha === LINHAS - 1) n.proximos = [chefeId];

  // 3. Tipos, linha a linha. Regras do StS: crise, loja e folga nunca em sequência no mesmo caminho,
  // nem repetidas entre as opções de uma mesma semana; nada de folga logo antes da folga obrigatória.
  const pais = (id: string) => Object.values(nos).filter((n) => n.proximos.includes(id));
  const irmaos = (n: NoMapa) =>
    pais(n.id)
      .flatMap((p) => p.proximos)
      .filter((id) => id !== n.id)
      .map((id) => nos[id]);
  const ordenados = Object.values(nos)
    .filter((n) => n.tipo !== 'Chefe')
    .sort((a, b) => a.linha - b.linha || a.coluna - b.coluna);
  const definidos = new Set<string>();
  for (const n of ordenados) {
    if (n.linha === 0) n.tipo = 'Comum';
    else if (linhasDeCrise.includes(n.linha)) n.tipo = 'Crise';
    else if (n.linha === LINHA_PATROCINIO) n.tipo = 'Patrocinio';
    else if (n.linha === LINHA_FOLGA) n.tipo = 'Folga';
    else {
      const tiposPais = pais(n.id).map((p) => p.tipo);
      const tiposIrmaos = irmaos(n).filter((i) => definidos.has(i.id)).map((i) => i.tipo);
      const proibido = (tipo: TipoNo) =>
        (SEM_REPETIR.includes(tipo) && (tiposPais.includes(tipo) || tiposIrmaos.includes(tipo))) ||
        (tipo === 'Crise' && linhasDeCrise.includes(n.linha + 1)) ||
        (tipo === 'Folga' && n.linha + 1 === LINHA_FOLGA);
      const validos = PESOS.filter((p) => n.linha >= p.desde && !proibido(p.tipo));
      const total = validos.reduce((t, p) => t + p.peso, 0);
      const r = inteiro(rng, 0, total - 1);
      rng = r.rng;
      let acc = 0;
      for (const p of validos) {
        acc += p.peso;
        if (r.valor < acc) {
          n.tipo = p.tipo;
          break;
        }
      }
    }
    definidos.add(n.id);
  }
  // Uma rolagem extra deixa o rng avançar mesmo em mapas iguais.
  rng = proximo(rng).rng;

  return { mapa: { nos, linhas: LINHAS, colunas: COLUNAS, chefeId }, rng };
}

/** A aresta (l, de) → (l+1, para) cruzaria alguma aresta já existente entre as mesmas linhas? */
function cruza(arestas: Set<string>, l: number, de: number, para: number): boolean {
  for (const a of arestas) {
    const [x, y] = a.split('>');
    const [l1, c1] = x.split('-').map(Number);
    const [, c2] = y.split('-').map(Number);
    if (l1 !== l) continue;
    if ((c1 < de && c2 > para) || (c1 > de && c2 < para)) return true;
  }
  return false;
}

/** Nós que o jogador pode escolher agora. */
export function proximosNos(mapa: Mapa, posicao: string | null): NoMapa[] {
  if (posicao === null) return Object.values(mapa.nos).filter((n) => n.linha === 0).sort((a, b) => a.coluna - b.coluna);
  return mapa.nos[posicao].proximos.map((id) => mapa.nos[id]);
}
