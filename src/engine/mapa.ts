import { embaralhar, escolher } from './rng';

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
 * Proporções do StS (MapGenerator): loja 5%, folga 12%, evento 22%, elite 8% (×1,6 do A1 em diante).
 * O resto vira semana comum. A proporção de crise vem da divisão (ver ConfigMapa).
 */
const PROPORCOES: Array<{ tipo: TipoNo; p: number }> = [
  { tipo: 'Fornecedores', p: 0.05 },
  { tipo: 'Folga', p: 0.12 },
  { tipo: 'Evento', p: 0.22 },
];
/** Tipos que não podem vir em sequência no mesmo caminho (regra 1 do StS). */
const SEM_SEQUENCIA: readonly TipoNo[] = ['Crise', 'Fornecedores', 'Folga'];

/**
 * Como a divisão mexe no mapa (o Ascension do jogo).
 * Diferente do StS, o mapa é escondido: o jogador não vê o caminho todo, então nenhum caminho pode
 * esconder mais crises que `crisesMax`.
 */
export interface ConfigMapa {
  taxaCrise: number;
  crisesMax: number;
}

const idNo = (linha: number, coluna: number) => `${linha}-${coluna}`;

export function gerarMapa(
  rngInicial: number,
  config: ConfigMapa = { taxaCrise: 0.08, crisesMax: 2 },
): { mapa: Mapa; rng: number } {
  let rng = rngInicial;
  const arestas = new Set<string>(); // "l-c>l2-c2"
  const existe = new Set<string>();

  // 1. Caminhos que sobem sem se cruzar, cada passo para um dos 3 nós mais próximos da linha de cima.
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

  // 2. Pontes (nosso, não do StS): como o mapa é escondido, quem só tem uma saída ganha uma segunda
  // para um vizinho que já existe na linha de cima. Assim o jogador quase sempre escolhe e não fica
  // preso num corredor que ele não via. Ponte pode cruzar outra ligação: o jogador não vê o desenho.
  const ordemPontes = embaralhar(rng, [...existe]);
  rng = ordemPontes.rng;
  for (const id of ordemPontes.valor) {
    const [l, c] = id.split('-').map(Number);
    if (l >= LINHAS - 1) continue;
    const saidas = [...arestas].filter((a) => a.startsWith(`${id}>`));
    if (saidas.length !== 1) continue;
    const vizinho = [c - 1, c + 1, c, c - 2, c + 2].find(
      (n) => existe.has(idNo(l + 1, n)) && !arestas.has(`${id}>${idNo(l + 1, n)}`),
    );
    if (vizinho !== undefined) arestas.add(`${id}>${idNo(l + 1, vizinho)}`);
  }

  // 3. Nós e ligações.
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

  // 4. Tipos pelo "balde" do StS: linhas fixas primeiro; depois um balde embaralhado com as proporções,
  // e cada nó pega o primeiro tipo do balde que respeita as regras. Quem sobra vira semana comum.
  const pais = (id: string) => Object.values(nos).filter((n) => n.proximos.includes(id));
  const fixos = new Set<string>();
  const livres: NoMapa[] = [];
  for (const n of Object.values(nos)) {
    if (n.tipo === 'Chefe') continue;
    if (n.linha === 0) n.tipo = 'Comum';
    else if (n.linha === LINHA_PATROCINIO) n.tipo = 'Patrocinio';
    else if (n.linha === LINHA_FOLGA) n.tipo = 'Folga';
    else {
      livres.push(n);
      continue;
    }
    fixos.add(n.id);
  }
  const balde: TipoNo[] = [];
  for (const { tipo, p } of [...PROPORCOES, { tipo: 'Crise' as TipoNo, p: config.taxaCrise }])
    for (let i = 0; i < Math.round(livres.length * p); i++) balde.push(tipo);
  while (balde.length < livres.length) balde.push('Comum');
  const emb = embaralhar(rng, balde);
  rng = emb.rng;
  const restante = emb.valor;
  const tipoDe = new Map<string, TipoNo>([...fixos].map((id) => [id, nos[id].tipo]));
  const pode = (n: NoMapa, tipo: TipoNo) => {
    const ps = pais(n.id);
    if (SEM_SEQUENCIA.includes(tipo)) {
      if (ps.some((p) => tipoDe.get(p.id) === tipo)) return false;
      if (n.proximos.some((f) => tipoDe.get(f) === tipo)) return false;
    }
    // Regra 2: irmãos (opções da mesma semana) não repetem tipo.
    if (ps.some((p) => p.proximos.some((f) => f !== n.id && tipoDe.get(f) === tipo))) return false;
    if ((tipo === 'Crise' || tipo === 'Folga') && n.linha < LINHA_MINIMA_CRISE_FOLGA) return false;
    if (tipo === 'Folga' && n.linha + 1 === LINHA_FOLGA) return false;
    return true;
  };
  livres.sort((a, b) => a.linha - b.linha || a.coluna - b.coluna);
  for (const n of livres) {
    const i = restante.findIndex((tipo) => pode(n, tipo));
    if (i < 0) continue;
    tipoDe.set(n.id, restante[i]);
    restante.splice(i, 1);
  }
  for (const n of livres) n.tipo = tipoDe.get(n.id) ?? 'Comum';

  // 5. Mapa escondido: nenhum caminho com mais de crisesMax crises. Como no StS, crise é evitável:
  // irmãos nunca são duas crises, então quase sempre há uma opção sem crise. A divisão pesa pela densidade.
  const contar = (modo: 'max' | 'min') => {
    const memo = new Map<string, number>();
    const f = (id: string): number => {
      if (memo.has(id)) return memo.get(id)!;
      const n = nos[id];
      const filhos = n.proximos.map(f);
      const v = (n.tipo === 'Crise' ? 1 : 0) + (filhos.length === 0 ? 0 : modo === 'max' ? Math.max(...filhos) : Math.min(...filhos));
      memo.set(id, v);
      return v;
    };
    return f;
  };
  const raizes = () => Object.values(nos).filter((n) => n.linha === 0);
  /** Segue um caminho extremo (o de mais ou o de menos crises) e devolve os nós dele. */
  const caminhoExtremo = (modo: 'max' | 'min') => {
    const f = contar(modo);
    const melhor = (xs: string[]) => xs.reduce((a, b) => ((modo === 'max' ? f(b) > f(a) : f(b) < f(a)) ? b : a));
    const caminho: NoMapa[] = [];
    let id: string | undefined = melhor(raizes().map((n) => n.id));
    while (id && nos[id].tipo !== 'Chefe') {
      caminho.push(nos[id]);
      id = nos[id].proximos.length ? melhor(nos[id].proximos) : undefined;
    }
    return { caminho, total: f(caminho[0].id) };
  };
  for (let guarda = 0; guarda < 40; guarda++) {
    const pior = caminhoExtremo('max');
    if (pior.total <= config.crisesMax) break;
    const crises = pior.caminho.filter((n) => n.tipo === 'Crise');
    const r = escolher(rng, crises);
    rng = r.rng;
    r.valor.tipo = 'Comum';
  }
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
