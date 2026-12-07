import { carta } from '@/content/cartas';
import { desafio } from '@/content/desafios';
import { patua } from '@/content/patuas';
import type { TemporadaState } from '@/engine';

/**
 * Histórico das partidas jogadas neste navegador, para comparar com o simulador.
 * Fica no localStorage: só quem jogou vê, e pode sumir se o navegador limpar os dados.
 */
const CHAVE = 'carnaval-manager:partidas';
export const VERSAO_REGRAS = 'fase-2-2026-12-06i';

export interface ResumoPartida {
  versao: string;
  data: string;
  semente: string;
  escola: string;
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
  /** Quem jogou e o que a pessoa (ou quem assistiu) anotou. Opcional: partidas antigas não têm. */
  jogador?: string;
  anotacoes?: string;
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
    ...lerNotas(t.semente),
  };
}

const CHAVE_NOTAS = 'carnaval-manager:notas:';
const CHAVE_JOGADOR = 'carnaval-manager:ultimo-jogador';

/** Quem jogou e as anotações de uma partida (pela semente). Sem armazenamento, volta vazio. */
export function lerNotas(sementePartida: string): { jogador?: string; anotacoes?: string } {
  try {
    const bruto = localStorage.getItem(CHAVE_NOTAS + sementePartida);
    const n = bruto ? (JSON.parse(bruto) as { jogador?: string; anotacoes?: string }) : {};
    const jogador = n.jogador?.trim() || undefined;
    const anotacoes = n.anotacoes?.trim() || undefined;
    return { ...(jogador ? { jogador } : {}), ...(anotacoes ? { anotacoes } : {}) };
  } catch {
    return {};
  }
}

export function salvarNotas(sementePartida: string, notas: { jogador: string; anotacoes: string }): void {
  try {
    localStorage.setItem(CHAVE_NOTAS + sementePartida, JSON.stringify(notas));
    if (notas.jogador.trim()) localStorage.setItem(CHAVE_JOGADOR, notas.jogador.trim());
    // Atualiza a cópia já guardada no histórico, se houver.
    const todas = lerPartidas();
    const i = todas.findIndex((p) => p.semente === sementePartida);
    if (i >= 0) {
      todas[i] = { ...todas[i], jogador: notas.jogador.trim() || undefined, anotacoes: notas.anotacoes.trim() || undefined };
      localStorage.setItem(CHAVE, JSON.stringify(todas));
    }
  } catch {
    /* sem armazenamento: as notas vão só na cópia desta tela */
  }
}

/** Último nome digitado em "Quem jogou", para não precisar digitar de novo. */
export function ultimoJogador(): string {
  try {
    return localStorage.getItem(CHAVE_JOGADOR) ?? '';
  } catch {
    return '';
  }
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
