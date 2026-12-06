import { carta } from '@/content/cartas';
import { desafio } from '@/content/desafios';
import { patua } from '@/content/patuas';
import { staff } from '@/content/staff';
import type { TemporadaState } from '@/engine';

/**
 * Histórico das partidas jogadas neste navegador, para comparar com o simulador.
 * Fica no localStorage: só quem jogou vê, e pode sumir se o navegador limpar os dados.
 */
const CHAVE = 'carnaval-manager:partidas';
export const VERSAO_REGRAS = 'fase-2-2026-12-06a';

export interface ResumoPartida {
  versao: string;
  data: string;
  semente: string;
  escola: string;
  carnavalesco: string;
  resultado: 'final vencida' | 'final perdida' | 'demitido' | 'em andamento';
  semanaFinal: number;
  comunidadeFinal: number;
  comunidadeMax: number;
  caixaFinal: number;
  caminho: string[];
  semanas: Array<{
    semana: number;
    desafio: string;
    resultado: string;
    turnos: number;
    comunidadePerdida: number;
    cartaEscolhida: string | null;
  }>;
  baralhoFinal: string[];
  patuas: string[];
  preparo: Record<string, number>;
}

export function resumir(t: TemporadaState): ResumoPartida {
  const ultimo = t.historico.at(-1);
  const resultado: ResumoPartida['resultado'] =
    t.status === 'demitido'
      ? 'demitido'
      : t.status !== 'fimDeAto'
        ? 'em andamento'
        : ultimo?.resultado === 'vitoria'
          ? 'final vencida'
          : 'final perdida';
  const hoje = new Date();
  const data = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
  return {
    versao: VERSAO_REGRAS,
    data,
    semente: t.semente,
    escola: t.escola.nome,
    carnavalesco: staff(t.staff.find((id) => staff(id).cargo === 'Carnavalesco')!).nome,
    resultado,
    semanaFinal: t.semana,
    comunidadeFinal: t.comunidade,
    comunidadeMax: t.comunidadeMax,
    caixaFinal: t.caixa,
    caminho: t.visitados.map((id) => t.mapa.nos[id].tipo),
    semanas: t.historico.map((h) => ({
      semana: h.semana,
      desafio: desafio(h.desafioId).nome,
      resultado: h.resultado,
      turnos: h.turnos,
      comunidadePerdida: h.comunidadePerdida,
      cartaEscolhida: h.cartaEscolhida ? carta(h.cartaEscolhida).nome : null,
    })),
    baralhoFinal: t.baralho.map((id) => carta(id).nome),
    patuas: t.patuas.map((id) => patua(id).nome),
    preparo: { ...t.preparo },
  };
}

export function lerPartidas(): ResumoPartida[] {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? (JSON.parse(bruto) as ResumoPartida[]) : [];
  } catch {
    return [];
  }
}

/** Guarda a partida uma única vez (pela semente). */
export function salvarPartida(t: TemporadaState): void {
  try {
    const todas = lerPartidas();
    if (todas.some((p) => p.semente === t.semente)) return;
    todas.push(resumir(t));
    localStorage.setItem(CHAVE, JSON.stringify(todas));
  } catch {
    /* navegador sem armazenamento: segue sem histórico */
  }
}

export function apagarPartidas(): void {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    /* nada a fazer */
  }
}
