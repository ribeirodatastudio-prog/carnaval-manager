'use client';

import type { CartaDef } from '@/engine';
import { dinheiro, familia, NOME_TIPO } from './texto';

interface Props {
  def: CartaDef;
  onClick?: () => void;
  desabilitada?: boolean;
  motivo?: string;
  atalho?: number;
  tamanho?: 'mao' | 'grande';
  /** Custo de energia com as travas do desafio, quando diferente do custo da carta. */
  custoAtual?: number;
  /** Quanto protege agora (com Firmeza). */
  protegeAgora?: { agora: number; base: number } | null;
  /** Quanto a carta resolve se for jogada agora (com Axé, Cadência, Material). */
  resolveAgora?: { agora: number; base: number } | null;
  onFoco?: (foco: boolean) => void;
}

/** Selo de raridade no topo da carta. Inicial e geradas não levam selo. */
const SELO: Partial<Record<CartaDef['raridade'], { fundo: string; cor: string }>> = {
  Comum: { fundo: 'rgb(20 26 46 / 0.14)', cor: '#141a2e' },
  Incomum: { fundo: '#1b3fa0', cor: '#ffffff' },
  Rara: { fundo: '#141a2e', cor: '#e8b931' },
};

/** A carta é a peça visual principal do jogo: faixa na cor da família, custo em paetê. */
export default function Carta({ def, onClick, desabilitada, motivo, atalho, tamanho = 'mao', custoAtual, resolveAgora, protegeAgora, onFoco }: Props) {
  const custo: number | string = def.custoX ? 'X' : (custoAtual ?? def.custo);
  const fam = familia(def);
  const grande = tamanho === 'grande';
  const status = def.tipo === 'Status';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => onFoco?.(true)}
      onMouseLeave={() => onFoco?.(false)}
      onFocus={() => onFoco?.(true)}
      onBlur={() => onFoco?.(false)}
      disabled={!onClick}
      aria-disabled={desabilitada}
      title={motivo}
      aria-label={`${def.nome}. Custo ${custo}. ${def.texto}${motivo ? ` (${motivo})` : ''}`}
      className={[
        'group relative flex shrink-0 flex-col overflow-hidden rounded-[14px] text-left',
        status ? 'bg-[#5a1f2b] text-white ring-2 ring-[#ff6b6b]' : 'bg-[#f7f5ef] text-[#141a2e]',
        'shadow-[0_10px_30px_-12px_rgb(0_0_0/0.7)]',
        'transition-transform duration-150',
        grande ? 'h-[244px] w-[162px] sm:h-[276px] sm:w-[188px]' : 'h-[170px] w-[118px] sm:h-[214px] sm:w-[150px]',
        onClick && !desabilitada ? 'cursor-pointer hover:-translate-y-3 focus-visible:-translate-y-3' : '',
        desabilitada && !status ? 'opacity-45 saturate-50' : '',
      ].join(' ')}
    >
      {/* Faixa da família */}
      <div className="h-[38px] w-full px-2.5 pt-2 sm:h-[46px] sm:px-3 sm:pt-2.5" style={{ background: fam.cor }}>
        <div className="flex items-start justify-between gap-2">
          <span className="truncate font-display text-[11.5px] font-semibold leading-tight text-[#141a2e]/80 sm:text-[13px]">{fam.nome}</span>
          <span className="flex items-center gap-1">
            {SELO[def.raridade] && (
              <span
                className="rounded-full px-1.5 py-px text-[10.5px] font-bold leading-tight"
                style={{ background: SELO[def.raridade]!.fundo, color: SELO[def.raridade]!.cor }}
              >
                {def.raridade}
              </span>
            )}
            {atalho !== undefined && (
              <kbd className="rounded bg-[#141a2e]/15 px-1.5 font-sans text-[11px] text-[#141a2e]/70 max-sm:hidden">{atalho}</kbd>
            )}
          </span>
        </div>
      </div>

      {/* Custo */}
      {(!status || def.jogavel) && (
        <div className="absolute left-2 top-[24px] flex items-center gap-1 sm:left-2.5 sm:top-[30px]">
          <span
            className={`grid h-7 w-7 place-items-center rounded-full border-2 border-[#141a2e] font-display text-[15px] font-bold sm:h-8 sm:w-8 sm:text-[17px] ${typeof custo === 'number' && custo > def.custo ? 'bg-rubro text-white' : 'bg-paete text-[#141a2e]'}`}
          >
            {custo}
          </span>
          {def.custoVerba ? (
            <span className="rounded-full bg-fam-verba px-2 py-0.5 text-[11px] font-bold text-[#0d2a10]">
              {dinheiro(def.custoVerba)}
            </span>
          ) : null}
        </div>
      )}

      <div className={`flex min-h-0 flex-1 flex-col overflow-hidden px-2.5 sm:px-3 ${status && !def.jogavel ? 'pt-3' : 'pt-5 sm:pt-6'}`}>
        <h3 className={`font-display font-bold leading-[1.05] ${grande ? 'text-[18px] sm:text-[20px]' : 'text-[14px] sm:text-[16.5px]'}`}>{def.nome}</h3>
        <p className={`mt-0.5 text-[10.5px] max-sm:hidden sm:text-[11.5px] ${status ? 'text-white/70' : 'text-[#141a2e]/55'}`}>
          {def.origem.startsWith('Recompensa')
            ? NOME_TIPO[def.tipo]
            : def.tipo === 'Poder' || def.tipo === 'Status'
              ? `${NOME_TIPO[def.tipo]} de ${def.origem}`
              : def.origem}
        </p>
        <p className={`mt-1.5 leading-snug sm:mt-2 ${grande ? 'text-[13px] sm:text-[14px]' : 'text-[11.5px] sm:text-[12.5px]'}`}>{def.texto}</p>
      </div>
      {resolveAgora && (
        <div
          className={`mx-1.5 mb-1.5 rounded-lg px-1.5 py-1 text-center font-display text-[12px] font-bold sm:mx-2 sm:mb-2 sm:px-2 sm:text-[14px] ${
            resolveAgora.agora > resolveAgora.base ? 'bg-folha/20 text-[#0f5c40]' : 'bg-[#141a2e]/8 text-[#141a2e]/80'
          }`}
        >
          <span className="max-sm:hidden">Resolve agora: </span>
          <span className="sm:hidden">Agora: </span>
          {resolveAgora.agora}
        </div>
      )}
      {protegeAgora && (
        <div
          className={`mx-1.5 mb-1.5 rounded-lg px-1.5 py-1 text-center font-display text-[12px] font-bold sm:mx-2 sm:mb-2 sm:px-2 sm:text-[14px] ${
            protegeAgora.agora > protegeAgora.base ? 'bg-folha/20 text-[#0f5c40]' : 'bg-[#141a2e]/8 text-[#141a2e]/80'
          }`}
        >
          <span className="max-sm:hidden">Protege agora: </span>
          <span className="sm:hidden">Agora: </span>
          {protegeAgora.agora}
        </div>
      )}
      {def.raridade === 'Rara' && <div className="h-1.5 w-full bg-paete" aria-hidden />}
      {def.raridade === 'Incomum' && <div className="h-1.5 w-full bg-fam-comunidade" aria-hidden />}
    </button>
  );
}
