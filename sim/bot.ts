import { estragoPrevisto, jogarCarta, podeJogar } from '../src/engine/combate';
import type { CombateState } from '../src/engine/tipos';

/**
 * Bot guloso de uma jogada: testa cada carta jogável num clone do estado
 * e joga a que mais melhora a avaliação. Encerra o turno quando nada melhora.
 * Não é um jogador ótimo; serve para comparar cartas e desafios entre si.
 */
export function avaliar(s: CombateState): number {
  if (s.status === 'vitoria') return 1_000_000 + s.comunidade * 10;
  if (s.status === 'demitido') return -1_000_000;
  const turnosRestantes = Math.max(1, s.prazo - s.turno + 1);
  return (
    -s.problema * 1.0 +
    Math.min(s.protecao, estragoPrevisto(s)) * 1.1 +
    s.axe * 4 +
    s.cadencia * 2.5 +
    s.material * 3.5 +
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

/** Devolve o uid da melhor carta, ou null para encerrar o turno. */
export function escolherJogada(s: CombateState): string | null {
  const atual = avaliar(s);
  let melhor: { uid: string; ganho: number } | null = null;
  for (const c of s.mao) {
    if (!podeJogar(s, c.uid).ok) continue;
    const ganho = avaliar(jogarCarta(s, c.uid)) - atual;
    if (ganho > 0 && (!melhor || ganho > melhor.ganho)) melhor = { uid: c.uid, ganho };
  }
  return melhor?.uid ?? null;
}
