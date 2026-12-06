import type { Condicao, Efeito, RecursoPorTurno } from '../engine/tipos';

/** Texto da carta gerado a partir dos efeitos, para as cartas novas não divergirem do que fazem. */
const NOME_RECURSO: Record<RecursoPorTurno, string> = {
  axe: 'de Axé',
  empolgacao: 'de Empolgação',
  protecao: 'de Proteção',
  material: 'de Material',
  compra: 'carta a mais',
  energia: 'de energia',
  firmeza: 'de Firmeza',
  caixa: 'reais',
};

const mil = (reais: number) => `R$ ${Math.round(reais / 1000)} mil`;

function cond(c: Condicao): string {
  switch (c.k) {
    case 'tagJogadaNoTurno':
      return `se ${c.minimo - 1} carta(s) de ${c.tag} já foram jogadas neste turno`;
    case 'materialMinimo':
      return `se tiver ${c.n} de Material ou mais`;
    case 'caixaMinimo':
      return `se o caixa tiver ${mil(c.reais)} ou mais`;
  }
}

export function textoEfeito(e: Efeito): string {
  switch (e.k) {
    case 'resolver':
      return e.vezes && e.vezes > 1 ? `Resolve ${e.valor}, ${e.vezes} vezes` : `Resolve ${e.valor}`;
    case 'resolverPorProtecao':
      return e.fator === 1 ? 'Resolve igual à sua Proteção' : `Resolve ${e.fator}× a sua Proteção`;
    case 'resolverPorMaterial':
      return `Resolve ${e.porFicha} por Material${e.consome ? ' e gasta o Material' : ''}`;
    case 'resolverPorEmpolgacao':
      return `Resolve ${e.fator === 1 ? 'igual à' : `${e.fator}× a`} sua Empolgação`;
    case 'resolverPorBateriaNoTurno':
      return `Resolve ${e.porCarta} por carta de Bateria jogada neste turno`;
    case 'dispararEmpolgacao':
      return `A Empolgação resolve agora${e.vezes > 1 ? ` ${e.vezes} vezes` : ''}, sem cair`;
    case 'multiplicarEmpolgacao':
      return e.fator === 2 ? 'Dobra sua Empolgação' : `Multiplica sua Empolgação por ${e.fator}`;
    case 'multiplicarProtecao':
      return e.fator === 2 ? 'Dobra sua Proteção' : `Multiplica sua Proteção por ${e.fator}`;
    case 'multiplicarAxe':
      return e.fator === 2 ? 'Dobra seu Axé' : `Multiplica seu Axé por ${e.fator}`;
    case 'multiplicarMaterial':
      return e.fator === 2 ? 'Dobra seu Material' : `Multiplica seu Material por ${e.fator}`;
    case 'protecao':
      return `Proteção ${e.valor}`;
    case 'comprar':
      return `Compra ${e.n}`;
    case 'energia':
      return `+${e.n} de energia`;
    case 'axe':
      return `+${e.n} de Axé`;
    case 'cadencia':
      return `+${e.n} de Cadência`;
    case 'material':
      return `+${e.n} de Material`;
    case 'empolgacao':
      return `+${e.n} de Empolgação`;
    case 'firmeza':
      return `+${e.n} de Firmeza`;
    case 'axeTurno':
      return `+${e.n} de Axé neste turno`;
    case 'vulneravel':
      return `Desafio Vulnerável ${e.n}`;
    case 'fraqueza':
      return `Desafio Fraco ${e.n}`;
    case 'comunidade':
      return e.n > 0 ? `Recupera ${e.n} de Comunidade` : `Perde ${-e.n} de Comunidade`;
    case 'caixa':
      return e.reais > 0 ? `Entra ${mil(e.reais)} no caixa` : `Sai ${mil(-e.reais)} do caixa`;
    case 'exaurirAleatoria':
      return `Exaure ${e.n === 1 ? 'uma carta aleatória' : `${e.n} cartas aleatórias`} da mão`;
    case 'buscarCarta':
      return `Traz ${e.id} para a mão, de onde estiver`;
    case 'manterProtecao':
      return 'Sua Proteção não zera mais no começo do turno';
    case 'aoExaurir': {
      const partes = [e.protecao ? `ganha Proteção ${e.protecao}` : '', e.compra ? `compra ${e.compra}` : ''].filter(Boolean);
      return `Toda vez que uma carta for exaurida, ${partes.join(' e ')}`;
    }
    case 'aoPerderComunidade':
      return `Toda vez que uma carta tirar Comunidade, ganha ${e.axe} de Axé`;
    case 'porTurno':
      return e.recurso === 'caixa'
        ? `No começo de cada turno entra ${mil(e.n)} no caixa`
        : `No começo de cada turno, +${e.n} ${NOME_RECURSO[e.recurso]}`;
    case 'se':
      return `${cap(cond(e.cond))}: ${e.entao.map(textoEfeito).map(min).join(', ')}`;
    case 'criarCarta':
      return `Coloca ${e.n} ${e.id} na mão`;
  }
}

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const min = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);

export function textoCarta(efeitos: readonly Efeito[], opcoes: { exaure?: boolean; custoVerba?: number; poder?: boolean } = {}): string {
  const partes: string[] = [];
  if (opcoes.custoVerba) partes.push(`Custa ${mil(opcoes.custoVerba)}`);
  if (opcoes.poder) partes.push('Poder');
  partes.push(...efeitos.map(textoEfeito));
  if (opcoes.exaure) partes.push('Exaure');
  return partes.map((p) => `${p}.`).join(' ');
}
