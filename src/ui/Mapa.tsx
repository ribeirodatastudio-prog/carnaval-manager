'use client';

import { COLUNAS, LINHAS, proximosNos, type Mapa, type NoMapa, type TipoNo } from '@/engine';

export const ESTILO_NO: Record<TipoNo, { cor: string; sigla: string; nome: string; descricao: string }> = {
  Comum: { cor: '#8fa3d9', sigla: 'S', nome: 'Semana comum', descricao: 'Um problema da escola. Prepara os quesitos dele.' },
  Crise: { cor: '#e0444e', sigla: '!', nome: 'Crise', descricao: 'Mais difícil. Paga melhor e dá um patuá.' },
  Evento: { cor: '#d9468f', sigla: '?', nome: 'Evento', descricao: 'Uma escolha. A consequência aparece antes.' },
  Patrocinio: { cor: '#57b65a', sigla: 'R$', nome: 'Patrocínio', descricao: 'Um padrinho aparece com dinheiro e um patuá.' },
  Fornecedores: { cor: '#d0803f', sigla: 'F', nome: 'Fornecedores', descricao: 'Compre cartas e patuás, ou dispense uma carta.' },
  Folga: { cor: '#3fb6b0', sigla: 'D', nome: 'Folga', descricao: 'Descansar a Comunidade ou fazer um ensaio geral.' },
  Chefe: { cor: '#e8b931', sigla: 'Final', nome: 'Final do samba', descricao: 'O chefe do ato.' },
};

const DX = 92;
const DY = 78;
const MARGEM = 44;
const LARGURA = (COLUNAS - 1) * DX + MARGEM * 2;
const ALTURA = LINHAS * DY + MARGEM * 2 + 20;

function posicao(n: NoMapa) {
  return { x: MARGEM + n.coluna * DX, y: ALTURA - MARGEM - n.linha * DY };
}

export default function MapaDoAto({
  mapa,
  posicao: atual,
  visitados,
  onEscolher,
}: {
  mapa: Mapa;
  posicao: string | null;
  visitados: string[];
  onEscolher: (id: string) => void;
}) {
  const alcancaveis = new Set(proximosNos(mapa, atual).map((n) => n.id));
  const nos = Object.values(mapa.nos);
  const percorrido = new Set<string>();
  for (let i = 1; i < visitados.length; i++) percorrido.add(`${visitados[i - 1]}>${visitados[i]}`);

  return (
    <svg
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      className="h-auto w-full max-w-[640px]"
      role="group"
      aria-label="Mapa do Ato 1. Comece embaixo e suba até a final do samba."
    >
      {/* Ligações */}
      {nos.flatMap((n) =>
        n.proximos.map((p) => {
          const a = posicao(n);
          const b = posicao(mapa.nos[p]);
          const feito = percorrido.has(`${n.id}>${p}`);
          const aberto = n.id === atual && alcancaveis.has(p);
          return (
            <line
              key={`${n.id}>${p}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={feito || aberto ? '#e8b931' : 'rgb(215 215 227 / 0.22)'}
              strokeWidth={feito ? 3 : aberto ? 2.5 : 1.5}
              strokeDasharray={feito ? undefined : '4 5'}
            />
          );
        }),
      )}

      {/* Nós */}
      {nos.map((n) => {
        const { x, y } = posicao(n);
        const estilo = ESTILO_NO[n.tipo];
        const pode = alcancaveis.has(n.id);
        const visitado = visitados.includes(n.id);
        const chefe = n.tipo === 'Chefe';
        const r = chefe ? 30 : 17;
        return (
          <g
            key={n.id}
            role={pode ? 'button' : undefined}
            tabIndex={pode ? 0 : undefined}
            aria-label={pode ? `${estilo.nome}: ${estilo.descricao}` : undefined}
            onClick={pode ? () => onEscolher(n.id) : undefined}
            onKeyDown={
              pode
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onEscolher(n.id);
                    }
                  }
                : undefined
            }
            className={pode ? 'cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-white' : ''}
          >
            <title>{`${estilo.nome}. ${estilo.descricao}`}</title>
            {pode && <circle cx={x} cy={y} r={r + 7} fill="none" stroke="#e8b931" strokeWidth={2.5} />}
            <circle
              cx={x}
              cy={y}
              r={r}
              fill={visitado ? '#122150' : estilo.cor}
              stroke={visitado ? estilo.cor : '#0b1433'}
              strokeWidth={visitado ? 2.5 : 2}
              opacity={!pode && !visitado && atual !== null && n.linha <= (mapa.nos[atual]?.linha ?? -1) ? 0.3 : 1}
            />
            <text
              x={x}
              y={y + (chefe ? 5 : 5)}
              textAnchor="middle"
              fontSize={chefe ? 15 : n.tipo === 'Patrocinio' ? 11 : 14}
              fontWeight={700}
              fill={visitado ? estilo.cor : '#0b1433'}
              style={{ fontFamily: 'var(--font-display)', pointerEvents: 'none' }}
            >
              {estilo.sigla}
            </text>
            {n.id === atual && (
              <circle cx={x} cy={y} r={r + 4} fill="none" stroke="#ffffff" strokeWidth={2} strokeDasharray="3 3" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
