import { carta } from '../src/content/cartas';
import { estragoPrevisto, jogarCarta, podeJogar } from '../src/engine/combate';
import type { CombateState } from '../src/engine/tipos';

/**
 * Bot guloso de uma jogada: testa cada carta jogável num clone do estado
 * e joga a que mais melhora a avaliação. Encerra o turno quando nada melhora.
 * Não é um jogador ótimo; serve para comparar cartas e desafios entre si.
 */
/** Material só vale se o baralho tiver alguma carta que transforma Material em Resolução. */
function temPagamentoDeMaterial(s: CombateState): boolean {
  return [...s.mao, ...s.compra, ...s.descarte].some((c) =>
    carta(c.defId).efeitos.some((e) => e.k === 'resolverPorMaterial'),
  );
}

export function avaliar(s: CombateState): number {
  if (s.status === 'vitoria') return 1_000_000 + s.comunidade * 10;
  if (s.status === 'demitido') return -1_000_000;
  const turnosRestantes = Math.max(1, s.prazo - s.turno + 1);
  return (
    -s.problema * 1.0 +
    Math.min(s.protecao, estragoPrevisto(s)) * 1.1 +
    s.axe * 4 +
    s.cadencia * 2.5 +
    (temPagamentoDeMaterial(s) ? s.material * 3.5 : 0) +
    empolgacaoFutura(s.empolgacao, turnosRestantes) +
    (s.porTurno.axe * 8 + s.porTurno.material * 4 + s.porTurno.empolgacao * 3 + s.porTurno.protecao * 3) *
      Math.min(turnosRestantes, 4) +
    s.mao.length * 1.5 +
    s.comunidade * 1.2 -
    s.caixa / 20000
  );
}

/** Quanto a Empolgação ainda vai resolver: e + (e-1) + ... nos turnos que restam. */
function empolgacaoFutura(e: number, turnos: number): number {
  let total = 0;
  for (let k = 0; k < Math.min(e, turnos); k++) total += e - k;
  return total;
}

/**
 * Planeja o turno inteiro: testa sequências de jogadas (busca em profundidade com limite de estados)
 * e devolve a primeira carta da melhor sequência, ou null para encerrar o turno.
 * Assim o bot joga a preparação antes do finalizador (Material antes do Riscado,
 * cartas de Bateria antes da Chamada da Bateria).
 */
export function escolherJogada(s: CombateState, limite = 400): string | null {
  let estados = 0;
  let melhor = { valor: avaliar(s), primeira: null as string | null };

  const buscar = (atual: CombateState, primeira: string | null) => {
    const v = avaliar(atual);
    if (v > melhor.valor) melhor = { valor: v, primeira };
    if (atual.status !== 'emCurso' || estados >= limite) return;
    const vistos = new Set<string>();
    for (const c of atual.mao) {
      if (vistos.has(c.defId)) continue; // cópias iguais dão o mesmo resultado
      vistos.add(c.defId);
      if (!podeJogar(atual, c.uid).ok) continue;
      estados++;
      buscar(jogarCarta(atual, c.uid), primeira ?? c.uid);
      if (estados >= limite) return;
    }
  };
  buscar(s, null);
  return melhor.primeira;
}
