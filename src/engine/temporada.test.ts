import { describe, expect, it } from 'vitest';
import { POOL_RECOMPENSA } from '../content/cartas';
import { PORTELA } from '../content/escolas';
import { PITY_INICIAL, sortearOferta } from './recompensas';
import { acaoNaSemana, escolherOpcao, escolherRecompensa, novaTemporada, receitaSemanal, type TemporadaState } from './temporada';

/** Joga só cartas de Resolução, sempre a primeira possível, até a semana acabar. */
function jogarSemana(t: TemporadaState): TemporadaState {
  let s = t;
  let guarda = 0;
  while (s.status === 'semana' && s.combate && guarda++ < 500) {
    const c = s.combate;
    const jogavel = c.mao.find((x) => x.defId !== 'cansaco' && x.defId !== 'mutirao-da-comunidade');
    const cartaOk =
      jogavel &&
      (() => {
        try {
          acaoNaSemana(s, { tipo: 'jogar', uid: jogavel.uid });
          return true;
        } catch {
          return false;
        }
      })();
    s = cartaOk ? acaoNaSemana(s, { tipo: 'jogar', uid: jogavel!.uid }) : acaoNaSemana(s, { tipo: 'encerrarTurno' });
  }
  return s;
}

describe('temporada de treino', () => {
  it('começa com o baralho e a Comunidade da escola', () => {
    const t = novaTemporada(PORTELA, 'teste');
    expect(t.baralho).toEqual(PORTELA.baralhoInicial);
    expect(t.comunidade).toBe(75);
    expect(t.status).toBe('escolhendo');
    expect(t.opcoes.length).toBeGreaterThanOrEqual(2);
  });

  it('é repetível a partir da semente e das mesmas ações', () => {
    const a = jogarSemana(escolherOpcao(novaTemporada(PORTELA, 'mesma'), 0));
    const b = jogarSemana(escolherOpcao(novaTemporada(PORTELA, 'mesma'), 0));
    expect(a).toEqual(b);
  });

  it('a vitória dá Preparo nos quesitos do desafio, dinheiro e 3 cartas', () => {
    for (let i = 0; i < 20; i++) {
      const t = jogarSemana(escolherOpcao(novaTemporada(PORTELA, `v${i}`), 0));
      if (t.status !== 'recompensa') continue;
      expect(t.recompensa!.cartas).toHaveLength(3);
      expect(new Set(t.recompensa!.cartas).size).toBe(3);
      expect(t.recompensa!.caixa).toBeGreaterThanOrEqual(10000);
      expect(Object.values(t.preparo).some((v) => v > 0)).toBe(true);

      const depois = escolherRecompensa(t, t.recompensa!.cartas[0]);
      expect(depois.baralho).toHaveLength(PORTELA.baralhoInicial.length + 1);
      expect(depois.semana).toBe(2);
      expect(depois.status).toBe('escolhendo');
      return;
    }
    throw new Error('Nenhuma vitória em 20 sementes');
  });

  it('pular a recompensa não muda o baralho', () => {
    for (let i = 0; i < 20; i++) {
      const t = jogarSemana(escolherOpcao(novaTemporada(PORTELA, `p${i}`), 0));
      if (t.status !== 'recompensa') continue;
      expect(escolherRecompensa(t, null).baralho).toEqual(PORTELA.baralhoInicial);
      return;
    }
  });

  it('a receita semanal entra a cada semana, ganhando ou perdendo', () => {
    const t = novaTemporada(PORTELA, 'receita');
    const folga = { ...t, opcoes: [{ tipo: 'Folga' as const }] };
    const depois = escolherOpcao(folga, 0);
    expect(depois.caixa).toBe(t.caixa + PORTELA.receitaSemanal);
    expect(depois.semana).toBe(2);
  });

  it('começa com o patuá da escola e ganha um patuá de temporada ao vencer uma crise', () => {
    const t = novaTemporada(PORTELA, 'patua');
    expect(t.patuas).toEqual(['velha-guarda-show']);
    for (let i = 0; i < 30; i++) {
      const crise = { ...novaTemporada(PORTELA, `crise-${i}`), opcoes: [{ tipo: 'Desafio' as const, desafioId: 'debandada-da-bateria' }] };
      const fim = jogarSemana(escolherOpcao(crise, 0));
      if (fim.status !== 'recompensa') continue;
      expect(fim.recompensa!.patua).not.toBeNull();
      expect(fim.patuas).toHaveLength(2);
      return;
    }
    throw new Error('Nenhuma crise vencida em 30 sementes');
  });

  it('o Livro-Caixa aumenta a receita semanal', () => {
    const t = { ...novaTemporada(PORTELA, 'livro'), patuas: ['velha-guarda-show', 'livro-caixa'] };
    expect(receitaSemanal(t)).toBe(PORTELA.receitaSemanal + 10000);
  });

  it('a Comunidade passa de uma semana para a outra', () => {
    const t = jogarSemana(escolherOpcao(novaTemporada(PORTELA, 'c1'), 0));
    expect(t.comunidade).toBe(t.combate!.comunidade);
  });
});

describe('recompensas', () => {
  it('o pity timer aumenta a chance de rara até ela sair', () => {
    let pity = PITY_INICIAL;
    let rng = 123;
    let viuRara = false;
    for (let i = 0; i < 200; i++) {
      const o = sortearOferta(rng, pity, 'Comum');
      rng = o.rng;
      pity = o.pity;
      if (o.cartas.some((id) => POOL_RECOMPENSA.find((c) => c.id === id)!.raridade === 'Rara')) viuRara = true;
    }
    expect(viuRara).toBe(true);
  });

  it('nunca oferece carta inicial nem de status', () => {
    const o = sortearOferta(9, PITY_INICIAL, 'Crise', 3);
    for (const id of o.cartas) {
      const def = POOL_RECOMPENSA.find((c) => c.id === id);
      expect(def).toBeDefined();
    }
  });
});
