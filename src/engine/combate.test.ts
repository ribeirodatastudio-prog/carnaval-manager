import { describe, expect, it } from 'vitest';
import { PORTELA } from '../content/escolas';
import {
  encerrarTurno,
  estragoDoPrazo,
  estragoPrevisto,
  iniciarCombate,
  jogarCarta,
  podeJogar,
  type ParamsCombate,
} from './combate';
import type { CombateState } from './tipos';

const base: ParamsCombate = {
  rng: 42,
  desafioId: 'ensaio-de-rua-desafinado',
  baralho: PORTELA.baralhoInicial,
  comunidade: 75,
  comunidadeMax: 75,
  caixa: 150000,
  energiaMax: 3,
};

/** Monta um combate com a mão exatamente igual à lista dada. */
function comMao(defIds: string[], extra: Partial<CombateState> = {}, params: Partial<ParamsCombate> = {}): CombateState {
  const s = iniciarCombate({ ...base, ...params });
  const mao = defIds.map((defId, i) => ({ uid: `t${i}`, defId }));
  return { ...s, mao, compra: [], descarte: [], ...extra };
}

describe('início da semana', () => {
  it('compra 5 cartas e começa com energia cheia', () => {
    const s = iniciarCombate(base);
    expect(s.mao).toHaveLength(5);
    expect(s.compra).toHaveLength(PORTELA.baralhoInicial.length - 5);
    expect(s.energia).toBe(3);
    expect(s.problema).toBe(40);
    expect(s.status).toBe('emCurso');
  });

  it('é determinístico para a mesma semente', () => {
    const a = iniciarCombate(base);
    const b = iniciarCombate(base);
    expect(a.mao.map((c) => c.defId)).toEqual(b.mao.map((c) => c.defId));
    const c = iniciarCombate({ ...base, rng: 7 });
    expect(c.compra.concat(c.mao).map((x) => x.defId).sort()).toEqual([...PORTELA.baralhoInicial].sort());
  });
});

describe('cartas', () => {
  it('Ensaio de Quadra resolve 6 e gasta 1 energia', () => {
    const s = jogarCarta(comMao(['ensaio-de-quadra']), 't0');
    expect(s.problema).toBe(34);
    expect(s.energia).toBe(2);
    expect(s.descarte.map((c) => c.defId)).toEqual(['ensaio-de-quadra']);
  });

  it('Axé soma em toda Resolução, e Força dos Orixás conta o Axé duas vezes', () => {
    let s = comMao(['bencao-das-baianas', 'forca-dos-orixas']);
    s = jogarCarta(s, 't0');
    expect(s.axe).toBe(2);
    s = jogarCarta(s, 't1');
    expect(s.problema).toBe(40 - (8 + 2) - 2);
  });

  it('Paradinha só ganha Cadência se outra carta de Bateria já foi jogada', () => {
    let s = comMao(['paradinha', 'virada-de-caixa', 'paradinha']);
    s = jogarCarta(s, 't0');
    expect(s.cadencia).toBe(0);
    s = jogarCarta(s, 't1');
    s = jogarCarta(s, 't2');
    expect(s.cadencia).toBe(1);
  });

  it('Cadência soma só em cartas de Bateria', () => {
    let s = comMao(['virada-de-caixa', 'ensaio-de-quadra'], { cadencia: 2 });
    s = jogarCarta(s, 't0');
    expect(s.problema).toBe(40 - 5);
    s = jogarCarta(s, 't1');
    expect(s.problema).toBe(35 - 6);
  });

  it('Chamada da Bateria resolve 4 por carta de Bateria jogada no turno', () => {
    let s = comMao(['virada-de-caixa', 'virada-de-caixa', 'chamada-da-bateria']);
    s = jogarCarta(s, 't0');
    s = jogarCarta(s, 't1');
    s = jogarCarta(s, 't2');
    expect(s.problema).toBe(40 - 3 - 3 - 12);
  });

  it('Riscado consome o Material e resolve 4 por ficha', () => {
    let s = comMao(['mutirao-da-comunidade', 'riscado-do-carnavalesco']);
    s = jogarCarta(s, 't0');
    expect(s.material).toBe(2);
    expect(s.comunidade).toBe(73);
    s = jogarCarta(s, 't1');
    expect(s.problema).toBe(40 - 4 - 8);
    expect(s.material).toBe(0);
  });

  it('Refrão que Explode resolve igual à Empolgação sem consumir', () => {
    let s = comMao(['refrao-que-explode'], { empolgacao: 9 });
    s = jogarCarta(s, 't0');
    expect(s.problema).toBe(31);
    expect(s.empolgacao).toBe(9);
  });

  it('cartas de Verba gastam o caixa e são bloqueadas sem dinheiro', () => {
    const s = jogarCarta(comMao(['hora-extra-paga']), 't0');
    expect(s.caixa).toBe(120000);
    expect(s.energia).toBe(3);
    expect(podeJogar(comMao(['hora-extra-paga'], { caixa: 1000 }), 't0').ok).toBe(false);
  });

  it('Poderes saem do baralho da semana e agem no início de cada turno', () => {
    let s = comMao(['velha-guarda']);
    s = jogarCarta(s, 't0');
    expect(s.exaustas).toHaveLength(1);
    expect(s.axe).toBe(0);
    s = encerrarTurno(s);
    expect(s.axe).toBe(1);
  });

  it('não deixa jogar sem energia nem cartas de status', () => {
    expect(podeJogar(comMao(['abre-alas'], { energia: 2 }), 't0').ok).toBe(false);
    expect(podeJogar(comMao(['cansaco']), 't0').ok).toBe(false);
    expect(() => jogarCarta(comMao(['cansaco']), 't0')).toThrow();
  });

  it('não deixa um custo em Comunidade zerar a escola', () => {
    expect(podeJogar(comMao(['mutirao-da-comunidade'], { comunidade: 2 }), 't0').ok).toBe(false);
  });
});

describe('vez do desafio', () => {
  it('mostra o estrago previsto e a Proteção absorve primeiro', () => {
    let s = comMao(['jogo-de-cintura']);
    expect(estragoPrevisto(s)).toBe(7);
    s = jogarCarta(s, 't0');
    s = encerrarTurno(s);
    expect(s.comunidade).toBe(75 - 2);
    expect(s.turno).toBe(2);
    expect(s.protecao).toBe(0);
  });

  it('Pressão aumenta todo estrago seguinte', () => {
    let s = comMao([], {}, { desafioId: 'briga-na-ala-das-passistas' });
    s = encerrarTurno(s); // estrago 9
    s = { ...s, mao: [] };
    s = encerrarTurno(s); // pressão +3
    expect(s.pressao).toBe(3);
    expect(estragoPrevisto(s)).toBe(12);
  });

  it('Cansaço tem limite por semana e pune se ficar na mão', () => {
    let s = comMao([], {}, { desafioId: 'chuva-no-ensaio-de-quadra' });
    s = encerrarTurno(s);
    expect(s.cansacoAdicionado).toBe(2);
    const comCansaco = { ...s, mao: [{ uid: 'x', defId: 'cansaco' }] };
    const depois = encerrarTurno(comCansaco);
    expect(depois.comunidade).toBe(s.comunidade - 1 - 6);
  });

  it('vitória quando o Problema zera', () => {
    const s = jogarCarta(comMao(['ensaio-de-quadra'], { problema: 5 }), 't0');
    expect(s.status).toBe('vitoria');
  });

  it('derrota quando o prazo acaba, com o Problema restante virando estrago', () => {
    let s = comMao([], { turno: 5, intencaoIdx: 4, comunidade: 70 });
    const intencao = estragoPrevisto(s);
    s = encerrarTurno(s);
    expect(s.status).toBe('derrota');
    expect(s.comunidade).toBe(70 - intencao - estragoDoPrazo(40));
  });

  it('demissão quando a Comunidade chega a zero', () => {
    const s = encerrarTurno(comMao([], { comunidade: 3 }));
    expect(s.status).toBe('demitido');
    expect(s.comunidade).toBe(0);
  });

  it('não muda o estado original (imutável)', () => {
    const s = comMao(['ensaio-de-quadra']);
    jogarCarta(s, 't0');
    expect(s.problema).toBe(40);
    expect(s.mao).toHaveLength(1);
  });
});
