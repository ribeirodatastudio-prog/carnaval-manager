import { describe, expect, it } from 'vitest';
import { carta } from '../content/cartas';
import { PORTELA } from '../content/escolas';
import { baralhoInicial } from './temporada';
import {
  encerrarTurno,
  estragoDoPrazo,
  estragoPrevisto,
  iniciarCombate,
  jogarCarta,
  podeJogar,
  previaResolucao,
  type ParamsCombate,
} from './combate';
import type { CombateState } from './tipos';

const BARALHO = baralhoInicial(PORTELA);

const base: ParamsCombate = {
  rng: 42,
  desafioId: 'ensaio-de-rua-desafinado',
  baralho: BARALHO,
  comunidade: 75,
  comunidadeMax: 75,
  caixa: 150000,
  energiaMax: 3,
};

/** Monta um combate com a mão exatamente igual à lista dada. */
function comMao(defIds: string[], extra: Partial<CombateState> = {}, params: Partial<ParamsCombate> = {}): CombateState {
  const s = iniciarCombate({ ...base, ...params });
  const mao = defIds.map((defId, i) => ({ uid: `t${i}`, defId }));
  return { ...s, mao, compra: [], descarte: [], problema: 40, problemaMax: 40, ...extra };
}

describe('início da semana', () => {
  it('compra 5 cartas e começa com energia cheia', () => {
    const s = iniciarCombate(base);
    expect(s.mao).toHaveLength(5);
    expect(s.compra).toHaveLength(BARALHO.length - 5);
    expect(s.energia).toBe(3);
    expect(s.problema).toBe(s.problemaMax);
    expect(s.status).toBe('emCurso');
  });

  it('é determinístico para a mesma semente', () => {
    const a = iniciarCombate(base);
    const b = iniciarCombate(base);
    expect(a.mao.map((c) => c.defId)).toEqual(b.mao.map((c) => c.defId));
    const c = iniciarCombate({ ...base, rng: 7 });
    expect(c.compra.concat(c.mao).map((x) => x.defId).sort()).toEqual([...BARALHO].sort());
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
    expect(s.axe).toBe(3);
    s = jogarCarta(s, 't1');
    expect(s.problema).toBe(40 - (10 + 3) - 3);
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

  it('o primeiro Material põe o Riscado na mão; ele resolve 8 + Material sem gastar', () => {
    let s = comMao(['mutirao-da-comunidade', 'pedraria']);
    s = jogarCarta(s, 't0');
    expect(s.material).toBe(3);
    const riscado = s.mao.find((c) => c.defId === 'riscado-do-carnavalesco')!;
    expect(riscado).toBeDefined();
    s = jogarCarta(s, 't1'); // +6 Material, não cria outro Riscado
    expect(s.mao.filter((c) => c.defId === 'riscado-do-carnavalesco')).toHaveLength(1);
    s = { ...s, energia: 3 };
    s = jogarCarta(s, riscado.uid);
    expect(s.problema).toBe(40 - 10 - 9);
    expect(s.material).toBe(9);
    // Jogado, vai para o descarte; o Abre-Alas (Summon Forth) traz de volta.
    expect(s.descarte.some((c) => c.defId === 'riscado-do-carnavalesco')).toBe(true);
    s = jogarCarta({ ...s, mao: [...s.mao, { uid: 'aa', defId: 'abre-alas' }], energia: 1 }, 'aa');
    expect(s.mao.some((c) => c.defId === 'riscado-do-carnavalesco')).toBe(true);
    expect(s.material).toBe(15);
  });

  it('Firmeza soma na Proteção de carta; Pisada Firme resolve a Proteção', () => {
    let s = comMao(['preparo-fisico', 'jogo-de-cintura', 'pisada-firme']);
    s = jogarCarta(s, 't0');
    s = jogarCarta(s, 't1');
    expect(s.protecao).toBe(5 + 2);
    s = jogarCarta(s, 't2');
    expect(s.problema).toBe(40 - 7);
  });

  it('resolver várias vezes soma o Axé em cada uma (como a Força no Twin Strike)', () => {
    const s = jogarCarta(comMao(['batuque-dobrado'], { axe: 2 }), 't0');
    expect(s.problema).toBe(40 - 2 * (4 + 2));
  });

  it('Barricada mantém a Proteção; Couro Grosso protege ao exaurir; Dor que Vira Força dá Axé', () => {
    let s = comMao(['barricada-da-comunidade'], { energia: 9 });
    s = jogarCarta(s, 't0');
    const estrago = estragoPrevisto(s);
    s = encerrarTurno({ ...s, protecao: estrago + 20 });
    expect(s.protecao).toBe(20);
    let r = comMao(['couro-grosso', 'oferenda', 'dor-que-vira-forca', 'sangue-na-avenida'], { energia: 9 });
    r = jogarCarta(r, 't0');
    r = jogarCarta(r, 't1'); // Oferenda exaure: Proteção 3
    expect(r.protecao).toBe(3);
    r = jogarCarta(r, 't2');
    const axe = r.axe;
    r = jogarCarta(r, 't3'); // perde Comunidade: +1 Axé
    expect(r.axe).toBe(axe + 1);
  });

  it('Refrão que Explode dobra a Empolgação e exaure', () => {
    let s = comMao(['refrao-que-explode'], { empolgacao: 5 });
    s = jogarCarta(s, 't0');
    expect(s.empolgacao).toBe(10);
    expect(s.exaustas).toHaveLength(1);
  });

  it('cartas de Verba gastam o caixa e são bloqueadas sem dinheiro', () => {
    const s = jogarCarta(comMao(['hora-extra-paga']), 't0');
    expect(s.caixa).toBe(105000);
    expect(s.energia).toBe(3);
    expect(podeJogar(comMao(['hora-extra-paga'], { caixa: 1000 }), 't0').ok).toBe(false);
  });

  it('Poderes saem do baralho da semana e agem no início de cada turno', () => {
    let s = comMao(['velha-guarda']);
    s = jogarCarta(s, 't0');
    expect(s.exaustas).toHaveLength(1);
    expect(s.axe).toBe(1);
    s = encerrarTurno(s);
    expect(s.axe).toBe(2);
  });

  it('não deixa jogar sem energia nem cartas de status', () => {
    expect(podeJogar(comMao(['carro-alegorico'], { energia: 1 }), 't0').ok).toBe(false);
    // Cansaço pode ser pago (1 de energia) para sair da mão, como o Slimed do StS.
    expect(podeJogar(comMao(['cansaco'], { energia: 0 }), 't0').ok).toBe(false);
    const s = jogarCarta(comMao(['cansaco'], { energia: 1 }), 't0');
    expect(s.exaustas.some((c) => c.defId === 'cansaco')).toBe(true);
    expect(s.energia).toBe(0);
  });

  it('Vulnerável no desafio aumenta a Resolução em 50% e dura n rodadas', () => {
    let s = comMao(['enredo-de-raiz', 'ensaio-de-quadra'], { energia: 3 });
    s = jogarCarta(s, 't0');
    expect(s.problema).toBe(40 - 8);
    s = jogarCarta(s, 't1');
    expect(s.problema).toBe(40 - 8 - 9);
    expect(s.desafioVulneravel).toBe(2);
  });

  it('Axé de turno some no fim do turno', () => {
    let s = comMao(['bencao-das-baianas'], { axe: 1 });
    s = jogarCarta(s, 't0');
    expect(s.axe).toBe(4);
    s = encerrarTurno(s);
    expect(s.axe).toBe(1);
  });

  it('custo X gasta toda a energia e repete o efeito X vezes', () => {
    const s = jogarCarta(comMao(['redemoinho-de-saia'], { energia: 3, axe: 1 }), 't0');
    expect(s.energia).toBe(0);
    expect(s.problema).toBe(40 - 3 * (5 + 1));
    const m = jogarCarta(comMao(['redemoinho-de-saia+'], { energia: 2 }), 't0');
    expect(m.problema).toBe(40 - 3 * 5);
  });

  it('não deixa um custo em Comunidade zerar a escola', () => {
    expect(podeJogar(comMao(['virada-de-madrugada'], { comunidade: 2 }), 't0').ok).toBe(false);
  });
});

describe('cartas novas e melhorias', () => {
  it('Toque de Atabaque coloca 3 Atabaques de custo 0 na mão', () => {
    let s = comMao(['toque-de-atabaque', 'chamada-da-bateria']);
    s = jogarCarta(s, 't0');
    const atabaques = s.mao.filter((c) => c.defId === 'atabaque');
    expect(atabaques).toHaveLength(3);
    for (const a of atabaques) s = jogarCarta(s, a.uid);
    expect(s.energia).toBe(2);
    expect(s.problema).toBe(40 - 9);
    expect(s.exaustas.filter((c) => c.defId === 'atabaque')).toHaveLength(3);
    s = jogarCarta(s, 't1');
    expect(s.problema).toBe(31 - 5 * 4);
  });

  it('a versão + de uma carta usa os números melhorados', () => {
    const s = jogarCarta(comMao(['ensaio-de-quadra+']), 't0');
    expect(s.problema).toBe(31);
    expect(carta('velha-guarda+').custo).toBe(0);
    expect(carta('ensaio-de-quadra+').nome).toBe('Ensaio de Quadra+');
  });
});

describe('disparar a Empolgação', () => {
  it('Coro da Comunidade faz a Empolgação resolver 2 vezes sem cair', () => {
    const s = jogarCarta(comMao(['coro-da-comunidade'], { empolgacao: 6 }), 't0');
    expect(s.problema).toBe(40 - 12);
    expect(s.empolgacao).toBe(6);
  });
});

describe('prévia da carta', () => {
  it('mostra quanto a carta resolve agora, com Axé, Cadência e Material', () => {
    const s = comMao([], { axe: 2, cadencia: 1, material: 3, jogadasNoTurno: { Bateria: 1 } });
    expect(previaResolucao(s, carta('ensaio-de-quadra'))).toEqual({ agora: 8, base: 6 });
    expect(previaResolucao(s, carta('paradinha'))).toEqual({ agora: 9, base: 6 });
    expect(previaResolucao(s, carta('riscado-do-carnavalesco'))).toEqual({ agora: 10 + 2 + 3, base: 10 });
    expect(previaResolucao(s, carta('chamada-da-bateria'))).toEqual({ agora: 8 + 3, base: 4 });
    expect(previaResolucao(s, carta('jogo-de-cintura'))).toBeNull();
  });
});

describe('patuás', () => {
  it('o patuá da escola age no começo da semana', () => {
    const s = iniciarCombate({ ...base, patuas: ['velha-guarda-show', 'ferradura-do-barracao', 'caderno-de-ensaios'] });
    expect(s.axe).toBe(1);
    expect(s.material).toBe(3);
    // 5 + 2 do Caderno + o Riscado que o primeiro Material traz.
    expect(s.mao).toHaveLength(8);
  });
});

describe('Empolgação (como o veneno)', () => {
  it('resolve sozinha no fim do turno e cai 1', () => {
    let s = comMao(['chamada-do-interprete']);
    s = jogarCarta(s, 't0');
    expect(s.empolgacao).toBe(3);
    s = encerrarTurno(s);
    expect(s.problema).toBe(s.problemaMax - 3);
    expect(s.empolgacao).toBe(2);
  });

  it('pode vencer a semana antes do desafio agir', () => {
    const s = encerrarTurno(comMao([], { problema: 3, empolgacao: 5, comunidade: 75 }));
    expect(s.status).toBe('vitoria');
    expect(s.comunidade).toBe(75);
  });
});

describe('vez do desafio', () => {
  it('trava deixa as cartas da família mais caras só no próximo turno', () => {
    let s = comMao([], {}, { desafioId: 'fornecedor-atrasou-o-ferro' });
    s = encerrarTurno(s);
    expect(s.travas.Barracao).toBe(1);
    const riscado = { ...s, mao: [{ uid: 'r', defId: 'riscado-do-carnavalesco' }], energia: 1 };
    expect(podeJogar(riscado, 'r').ok).toBe(false);
    s = encerrarTurno({ ...s, mao: [] });
    expect(s.travas.Barracao ?? 0).toBe(0);
  });

  it('papelada faz comprar uma carta a menos no próximo turno', () => {
    let s = iniciarCombate({ ...base, desafioId: 'fiscalizacao-da-prefeitura', comunidade: 75 });
    s = encerrarTurno(s); // estrago 11
    expect(s.mao).toHaveLength(5);
    s = encerrarTurno(s); // papelada
    expect(s.mao).toHaveLength(4);
  });

  it('nenhum desafio recupera o Problema', () => {
    let s = comMao([], { comunidade: 999, comunidadeMax: 999 }, { desafioId: 'incendio-no-barracao' });
    for (let i = 0; i < 5 && s.status === 'emCurso'; i++) {
      const antes = s.problema;
      s = encerrarTurno({ ...s, mao: [] });
      expect(s.problema).toBeLessThanOrEqual(antes);
    }
  });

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
    s = encerrarTurno(s); // estrago 11
    s = { ...s, mao: [] };
    s = encerrarTurno(s); // pressão +3
    expect(s.pressao).toBe(3);
    expect(estragoPrevisto(s)).toBe(17 + 3);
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
