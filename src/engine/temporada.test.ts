import { describe, expect, it } from 'vitest';
import { carta, POOL_RECOMPENSA } from '../content/cartas';
import { desafio } from '../content/desafios';
import { PORTELA } from '../content/escolas';
import { LINHA_FOLGA, LINHA_MINIMA_CRISE_FOLGA, LINHA_PATROCINIO, proximosNos } from './mapa';
import { PITY_INICIAL, poolDaEscola, sortearOferta } from './recompensas';
import {
  acaoNaSemana,
  comprarCarta,
  dispensarCarta,
  escolherFolga,
  escolherNo,
  escolherOpcaoEvento,
  escolherRecompensa,
  novaTemporada,
  podeDispensar,
  receitaSemanal,
  sairDosFornecedores,
  type TemporadaState,
  PROBLEMA_POR_QUESITO,
} from './temporada';
import { QUESITOS, type Quesito } from './tipos';

/** Joga a semana com a primeira carta jogável que Resolve, até acabar. */
function jogarSemana(t: TemporadaState): TemporadaState {
  let s = t;
  let guarda = 0;
  while (s.status === 'semana' && s.combate && guarda++ < 500) {
    const c = s.combate;
    let jogou = false;
    for (const x of c.mao) {
      try {
        s = acaoNaSemana(s, { tipo: 'jogar', uid: x.uid });
        jogou = true;
        break;
      } catch {
        /* não jogável */
      }
    }
    if (!jogou) s = acaoNaSemana(s, { tipo: 'encerrarTurno' });
  }
  return s;
}

const AFRO = 'carnavalesco-afro';
const BARRACAO = 'carnavalesco-barracao';

describe('temporada', () => {
  it('começa no mapa com identidade + cartas do staff e o patuá da escola', () => {
    const t = novaTemporada(PORTELA, 'inicio', AFRO);
    expect(t.status).toBe('mapa');
    expect(t.baralho).toEqual([...PORTELA.baralhoIdentidade, 'paradinha', 'chamada-do-interprete', 'enredo-de-raiz', 'oferenda']);
    expect(t.patuas).toEqual(['velha-guarda-show']);
    expect(proximosNos(t.mapa, null).length).toBeGreaterThanOrEqual(2);
  });

  it('é repetível a partir da semente e das mesmas ações', () => {
    const jogar = () => {
      const t = novaTemporada(PORTELA, 'mesma', AFRO);
      return jogarSemana(escolherNo(t, proximosNos(t.mapa, null)[0].id));
    };
    expect(jogar()).toEqual(jogar());
  });

  it('a recompensa só oferece cartas das sinergias do staff e neutras', () => {
    const pool = poolDaEscola(['Cadencia', 'Empolgacao', 'Axe']);
    expect(pool.some((c) => c.tags[0] === 'Barracao')).toBe(false);
    expect(pool.some((c) => c.tags[0] === 'Axe')).toBe(true);
    let rng = 5;
    for (let i = 0; i < 50; i++) {
      const o = sortearOferta(rng, PITY_INICIAL, 'Comum', 3, pool);
      rng = o.rng;
      for (const id of o.cartas) expect(carta(id).tags[0]).not.toBe('Barracao');
    }
    expect(POOL_RECOMPENSA.length).toBeGreaterThan(pool.length);
  });

  it('vencer uma semana dá Preparo, prêmio e 3 cartas; escolher volta ao mapa e entra a receita', () => {
    for (let i = 0; i < 20; i++) {
      const t0 = novaTemporada(PORTELA, `v${i}`, AFRO);
      const t = jogarSemana(escolherNo(t0, proximosNos(t0.mapa, null)[0].id));
      if (t.status !== 'recompensa') continue;
      expect(t.recompensa!.cartas).toHaveLength(3);
      const depois = escolherRecompensa(t, t.recompensa!.cartas[0]);
      expect(depois.status).toBe('mapa');
      expect(depois.semana).toBe(2);
      expect(depois.caixa).toBe(t.caixa + receitaSemanal(t));
      expect(depois.baralho).toHaveLength(t.baralho.length + 1);
      return;
    }
    throw new Error('Nenhuma vitória em 20 sementes');
  });

  it('não deixa pular para um nó que não está ligado ao atual', () => {
    const t = novaTemporada(PORTELA, 'ligacao', AFRO);
    expect(() => escolherNo(t, t.mapa.chefeId)).toThrow();
  });
});

describe('mapa', () => {
  it('todo caminho sobe até o chefe, com patrocínio e folga nas linhas fixas', () => {
    for (let i = 0; i < 30; i++) {
      const { mapa } = novaTemporada(PORTELA, `mapa-${i}`, AFRO);
      for (const n of Object.values(mapa.nos)) {
        if (n.tipo === 'Chefe') continue;
        expect(n.proximos.length).toBeGreaterThan(0);
        for (const p of n.proximos) expect(mapa.nos[p].linha).toBe(n.linha + 1);
        if (n.linha === 0) expect(n.tipo).toBe('Comum');
        if (n.linha === LINHA_PATROCINIO) expect(n.tipo).toBe('Patrocinio');
        if (n.linha === LINHA_FOLGA) expect(n.tipo).toBe('Folga');
        if (n.linha < LINHA_MINIMA_CRISE_FOLGA) expect(['Crise', 'Folga']).not.toContain(n.tipo);
        if (n.linha === LINHA_FOLGA - 1) expect(n.tipo).not.toBe('Folga');
      }
    }
  });

  it('no Grupo Especial nenhum caminho tem mais de 2 crises, e a crise não tem semana fixa', () => {
    const linhasComCrise = new Set<number>();
    for (let i = 0; i < 40; i++) {
      const { mapa } = novaTemporada(PORTELA, `asc-${i}`, AFRO);
      const extremos = (id: string): [number, number] => {
        const n = mapa.nos[id];
        if (n.tipo === 'Chefe') return [0, 0];
        const fs = n.proximos.map(extremos);
        const c = n.tipo === 'Crise' ? 1 : 0;
        return [c + Math.min(...fs.map((f) => f[0])), c + Math.max(...fs.map((f) => f[1]))];
      };
      for (const r of proximosNos(mapa, null)) {
        const [min, max] = extremos(r.id);
        expect(min).toBeGreaterThanOrEqual(0);
        expect(max).toBeLessThanOrEqual(2);
      }
      for (const n of Object.values(mapa.nos)) if (n.tipo === 'Crise') linhasComCrise.add(n.linha);
    }
    expect(linhasComCrise.size).toBeGreaterThan(3);
  });

  it('mapa escondido: quase toda semana oferece mais de uma opção', () => {
    let nos = 0;
    let comEscolha = 0;
    for (let i = 0; i < 30; i++) {
      const { mapa } = novaTemporada(PORTELA, `ramo-${i}`, AFRO);
      for (const n of Object.values(mapa.nos)) {
        if (n.tipo === 'Chefe' || n.linha === LINHA_FOLGA) continue;
        nos++;
        if (n.proximos.length > 1) comEscolha++;
      }
    }
    expect(comEscolha / nos).toBeGreaterThan(0.8);
  });

  it('crise, fornecedores e folga não se repetem em sequência', () => {
    for (let i = 0; i < 30; i++) {
      const { mapa } = novaTemporada(PORTELA, `seq-${i}`, AFRO);
      for (const n of Object.values(mapa.nos)) {
        for (const p of n.proximos) {
          const f = mapa.nos[p];
          if (['Crise', 'Fornecedores', 'Folga'].includes(n.tipo)) expect(f.tipo).not.toBe(n.tipo);
        }
        // Opções da mesma semana não repetem crise, loja ou folga.
        const filhos = n.proximos.map((p) => mapa.nos[p].tipo).filter((x) => ['Crise', 'Fornecedores', 'Folga'].includes(x));
        if (n.linha + 1 !== LINHA_PATROCINIO && n.linha + 1 !== LINHA_FOLGA) expect(new Set(filhos).size).toBe(filhos.length);
      }
    }
  });

  it('o "?" às vezes vira combate, com chance crescente', () => {
    let viraram = 0;
    let eventos = 0;
    for (let i = 0; i < 200; i++) {
      let t = novaTemporada(PORTELA, `ev-${i}`, AFRO);
      t = { ...t, chanceCombateEvento: 40 };
      const no = Object.values(t.mapa.nos).find((n) => n.tipo === 'Evento');
      if (!no) continue;
      t = { ...t, posicao: null, mapa: { ...t.mapa, nos: { ...t.mapa.nos } } };
      // força o nó a ser uma opção: troca a primeira opção pelo evento
      const primeira = proximosNos(t.mapa, null)[0];
      t.mapa.nos[primeira.id] = { ...primeira, tipo: 'Evento', desafioId: undefined };
      const depois = escolherNo(t, primeira.id);
      eventos++;
      if (depois.status === 'semana') {
        viraram++;
        expect(depois.chanceCombateEvento).toBe(10);
      } else {
        expect(depois.status).toBe('evento');
        expect(depois.chanceCombateEvento).toBe(50);
      }
    }
    expect(viraram / eventos).toBeGreaterThan(0.28);
    expect(viraram / eventos).toBeLessThan(0.52);
  });
});

describe('semanas com nome', () => {
  it('cada desafio só aparece dentro da sua janela de semanas', () => {
    for (let i = 0; i < 10; i++) {
      const t0 = novaTemporada(PORTELA, `nomes-${i}`, AFRO);
      const primeiras = proximosNos(t0.mapa, null);
      expect(new Set(primeiras.map((n) => n.desafioId)).size).toBe(primeiras.length);
      for (const n of primeiras) expect(desafio(n.desafioId!).semanas.de).toBe(1);
      const historico = ['quadra-vazia-na-segunda', 'interprete-rouco', 'casal-desencontrado'].map((id, k) => ({
        semana: k + 1,
        desafioId: id,
        resultado: 'vitoria' as const,
        turnos: 3,
        comunidadePerdida: 0,
        cartaEscolhida: null,
      }));
      // Depois do patrocínio (semana 7) os fáceis (até a semana 5) não aparecem mais.
      const patrocinio = Object.values(t0.mapa.nos).find((n) => n.tipo === 'Patrocinio')!;
      const pai = Object.values(t0.mapa.nos).find((n) => n.proximos.includes(patrocinio.id))!;
      const t = escolherNo({ ...t0, historico, posicao: pai.id }, patrocinio.id);
      const comuns = proximosNos(t.mapa, t.posicao).filter((n) => n.tipo === 'Comum');
      for (const n of comuns) {
        const d = desafio(n.desafioId!);
        expect(d.semanas.de).toBeLessThanOrEqual(n.linha + 1);
        expect(d.semanas.ate ?? 99).toBeGreaterThanOrEqual(n.linha + 1);
      }
    }
  });

  it('a opção mostra o desafio que será jogado', () => {
    const t0 = novaTemporada(PORTELA, 'mostra', AFRO);
    const no = proximosNos(t0.mapa, null)[0];
    expect(escolherNo(t0, no.id).combate!.desafioId).toBe(no.desafioId);
  });
});

describe('nós sem combate', () => {
  const base = novaTemporada(PORTELA, 'nos', AFRO);

  it('evento: a opção aplica o que promete e passa a semana', () => {
    const t = escolherOpcaoEvento({ ...base, status: 'evento', evento: 'cervejaria-quer-o-enredo', comunidade: 50 }, 0);
    expect(t.comunidade).toBe(40);
    expect(t.caixa).toBe(base.caixa + 70000 + receitaSemanal(base));
    expect(t.semana).toBe(2);
    expect(t.status).toBe('mapa');
  });

  it('evento: não deixa escolher uma opção sem caixa', () => {
    expect(() => escolherOpcaoEvento({ ...base, status: 'evento', evento: 'feijoada-ou-rifa', caixa: 1000 }, 1)).toThrow();
  });

  it('folga: descansar recupera 30% da Comunidade; ensaiar dá Preparo em tudo', () => {
    const d = escolherFolga({ ...base, status: 'folga', comunidade: 30 }, 'descansar');
    expect(d.comunidade).toBe(30 + Math.round(PORTELA.comunidadeMax * 0.3));
    const e = escolherFolga({ ...base, status: 'folga' }, 'ensaiar');
    expect(Object.values(e.preparo).every((v) => v === 4)).toBe(true);
  });

  it('fornecedores: comprar desconta o caixa; cartas do staff não podem ser dispensadas', () => {
    const loja = {
      cartas: [{ id: 'oferenda', preco: 25000, vendido: false }],
      patua: null,
      precoDispensa: 30000,
      dispensou: false,
    };
    let t: TemporadaState = { ...base, status: 'fornecedores', loja };
    t = comprarCarta(t, 0);
    expect(t.caixa).toBe(base.caixa - 25000);
    expect(t.baralho).toContain('oferenda');
    const idxStaff = t.baralho.indexOf('paradinha');
    expect(podeDispensar(t, idxStaff)).toBe(false);
    const idxEnsaio = t.baralho.indexOf('ensaio-de-quadra');
    t = dispensarCarta(t, idxEnsaio);
    expect(t.baralho.filter((c) => c === 'ensaio-de-quadra')).toHaveLength(2);
    expect(t.dispensas).toBe(1);
    expect(sairDosFornecedores(t).status).toBe('mapa');
  });

  it('folga: melhorar troca a carta pela versão + e não deixa melhorar duas vezes', () => {
    const i = base.baralho.indexOf('paradinha');
    const t = escolherFolga({ ...base, status: 'folga' }, { melhorar: i });
    expect(t.baralho[i]).toBe('paradinha+');
    expect(() => escolherFolga({ ...t, status: 'folga' }, { melhorar: i })).toThrow();
    expect(podeDispensar({ ...t, status: 'fornecedores', loja: { cartas: [], patua: null, precoDispensa: 1, dispensou: false } }, i)).toBe(false);
  });

  it('o carnavalesco de barracão traz Riscado e Mutirão', () => {
    const t = novaTemporada(PORTELA, 'barracao', BARRACAO);
    expect(t.baralho).toContain('riscado-do-carnavalesco');
    expect(t.baralho).toContain('mutirao-da-comunidade');
    expect(t.baralho).not.toContain('enredo-de-raiz');
  });
});

describe('chefe', () => {
  const cheio = Object.fromEntries(QUESITOS.map((q) => [q, 20])) as Record<Quesito, number>;

  it('quesito sem preparo aumenta o Problema da final', () => {
    const t0 = novaTemporada(PORTELA, 'chefe-preparo', AFRO);
    const antes = Object.values(t0.mapa.nos).find((n) => n.proximos.includes(t0.mapa.chefeId))!;
    const preparado = escolherNo({ ...t0, posicao: antes.id, preparo: cheio }, t0.mapa.chefeId);
    const cru = escolherNo({ ...t0, posicao: antes.id }, t0.mapa.chefeId);
    expect(cru.combate!.problema - preparado.combate!.problema).toBe(QUESITOS.length * PROBLEMA_POR_QUESITO);
    expect(cru.aviso).toContain('Problema na final');
  });

  it('vencer a final leva ao fim do ato depois da recompensa', () => {
    for (let i = 0; i < 40; i++) {
      const t0 = novaTemporada(PORTELA, `chefe-${i}`, AFRO);
      const antes = Object.values(t0.mapa.nos).find((n) => n.proximos.includes(t0.mapa.chefeId))!;
      const forte = [...t0.baralho, 'ensaio-de-quadra+', 'ensaio-de-quadra+', 'ensaio-de-quadra+', 'gerador-do-barracao'];
      const t = jogarSemana(
        escolherNo({ ...t0, baralho: forte, posicao: antes.id, comunidade: 900, comunidadeMax: 900, preparo: cheio }, t0.mapa.chefeId),
      );
      if (t.status !== 'recompensa') continue;
      expect(escolherRecompensa(t, null).status).toBe('fimDeAto');
      return;
    }
    throw new Error('Nenhuma final vencida em 40 sementes');
  });
});
