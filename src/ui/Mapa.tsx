'use client';

import type { TipoNo } from '@/engine';

export const ESTILO_NO: Record<TipoNo, { cor: string; sigla: string; nome: string; descricao: string }> = {
  Comum: { cor: '#8fa3d9', sigla: 'S', nome: 'Semana comum', descricao: 'Um problema da escola. Prepara os quesitos dele.' },
  Crise: { cor: '#e0444e', sigla: '!', nome: 'Crise', descricao: 'Mais difícil. Paga melhor e dá um patuá.' },
  Evento: { cor: '#d9468f', sigla: '?', nome: 'Evento', descricao: 'Em geral uma escolha com a consequência à vista. Às vezes vira semana de combate.' },
  Patrocinio: { cor: '#57b65a', sigla: 'R$', nome: 'Patrocínio', descricao: 'Um padrinho aparece com dinheiro e um patuá.' },
  Fornecedores: { cor: '#d0803f', sigla: 'F', nome: 'Fornecedores', descricao: 'Compre cartas e patuás, ou dispense uma carta.' },
  Folga: { cor: '#3fb6b0', sigla: 'D', nome: 'Folga', descricao: 'Descansar, melhorar uma carta ou fazer um ensaio geral.' },
  Chefe: { cor: '#e8b931', sigla: 'Final', nome: 'Final do samba', descricao: 'O chefe do ato.' },
};

/** O caminho já percorrido, da primeira semana até a atual. O mapa à frente fica escondido. */
export function Trilha({ tipos }: { tipos: TipoNo[] }) {
  if (tipos.length === 0) return null;
  return (
    <ol aria-label="Caminho até aqui" className="flex flex-wrap items-center gap-1.5">
      {tipos.map((t, i) => {
        const e = ESTILO_NO[t];
        return (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span className="h-px w-3 bg-prata/30" aria-hidden />}
            <span
              title={e.nome}
              className="grid h-7 min-w-7 place-items-center rounded-full px-1 font-display text-[11px] font-bold text-avenida"
              style={{ background: e.cor }}
            >
              {e.sigla}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
