'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { carta, podeMelhorar } from '@/content/cartas';
import { desafio } from '@/content/desafios';
import { ESCOLAS, PORTELA } from '@/content/escolas';
import { evento } from '@/content/eventos';
import { patua } from '@/content/patuas';
import {
  acaoNaSemana,
  comprarCarta,
  comprarPatua,
  custoEfetivo,
  dispensarCarta,
  escolherFolga,
  escolherNo,
  escolherOpcaoEvento,
  escolherRecompensa,
  estragoPrevisto,
  FOLGA_CURA,
  FOLGA_ENSAIO,
  PREPARO_MINIMO_FINAL,
  PROBLEMA_POR_QUESITO,
  quesitosDescobertos,
  intencaoAtual,
  LINHAS,
  novaTemporada,
  podeDispensar,
  podeEscolherOpcaoEvento,
  podeJogar,
  PREPARO_VITORIA,
  previaProtecao,
  previaResolucao,
  proximosNos,
  QUESITOS,
  receitaSemanal,
  sairDosFornecedores,
  type Cargo,
  type CombateState,
  type EscolhaFolga,
  type TemporadaState,
} from '@/engine';
import Carta from './Carta';
import { ESTILO_NO, Trilha } from './Mapa';
import { apagarPartidas, lerNotas, lerPartidas, resumir, salvarNotas, salvarPartida, ultimoJogador } from './historico';
import { descreverAcao, dinheiro, GLOSSARIO, NOME_QUESITO, palavrasChave } from './texto';

export default function Jogo() {
  const [t, setT] = useState<TemporadaState | null>(null);
  const [escolhendoStaff, setEscolhendoStaff] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const comecar = useCallback((escolaId: string) => {
    const e = ESCOLAS.find((x) => x.id === escolaId)!;
    setT(novaTemporada(e, `${e.id}-${Date.now()}`));
    setEscolhendoStaff(false);
    setErro(null);
  }, []);

  const recomecar = useCallback(() => {
    setT(null);
    setEscolhendoStaff(true);
    setErro(null);
  }, []);

  const atualizar = (f: (s: TemporadaState) => TemporadaState) => {
    if (!t) return;
    try {
      setT(f(t));
      setErro(null);
    } catch (e) {
      setErro(e instanceof Error ? e.message : String(e));
    }
  };

  useEffect(() => {
    if (t && (t.status === 'fimDeAto' || t.status === 'demitido')) salvarPartida(t);
  }, [t]);

  // Cada tela nova (mapa, semana, recompensa...) começa do topo: no celular, a rolagem da tela anterior escondia o desafio.
  const tela = t ? `${t.status}-${t.semana}` : 'inicio';
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tela]);

  if (!t && escolhendoStaff) return <TelaEscola onEscolher={comecar} />;
  if (!t) return <TelaInicio onComecar={() => setEscolhendoStaff(true)} />;

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1680px] flex-col px-4 pb-6 sm:px-6">
      <BarraTopo t={t} />
      {t.status === 'mapa' && <TelaMapa t={t} onEscolher={(id) => atualizar((s) => escolherNo(s, id))} />}
      {t.status === 'semana' && t.combate && (
        <TelaSemana
          c={t.combate}
          aviso={t.aviso}
          onJogar={(uid) => atualizar((s) => acaoNaSemana(s, { tipo: 'jogar', uid }))}
          onEncerrar={() => atualizar((s) => acaoNaSemana(s, { tipo: 'encerrarTurno' }))}
        />
      )}
      {t.status === 'recompensa' && <TelaRecompensa t={t} onEscolher={(id) => atualizar((s) => escolherRecompensa(s, id))} />}
      {t.status === 'evento' && <TelaEvento t={t} onEscolher={(i) => atualizar((s) => escolherOpcaoEvento(s, i))} />}
      {t.status === 'folga' && <TelaFolga t={t} onEscolher={(e) => atualizar((s) => escolherFolga(s, e))} />}
      {t.status === 'fornecedores' && <TelaFornecedores t={t} atualizar={atualizar} />}
      {t.status === 'fimDeAto' && <TelaFimDeAto t={t} onRecomecar={recomecar} />}
      {t.status === 'demitido' && <TelaDemitido t={t} onRecomecar={recomecar} />}
      {erro && (
        <p role="alert" className="mt-3 text-center text-sm text-rubro">
          {erro}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Início
// ---------------------------------------------------------------------------

function TelaInicio({ onComecar }: { onComecar: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[720px] flex-col justify-center px-6">
      <img src={PORTELA.bandeira} alt="Bandeira da Portela" className="h-20 w-auto self-start rounded-md" />
      <h1 className="mt-8 font-display text-[clamp(48px,9vw,96px)] font-extrabold leading-[0.92] tracking-[-0.02em] text-white">
        Carnaval
        <br />
        Manager
      </h1>
      <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-prata/85">
        Cada semana até a final do samba é um problema na sua escola. Resolva com as cartas da sua comunidade antes
        que o prazo acabe. Se a Comunidade chegar a zero, a diretoria tira você do cargo.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onComecar}
          className="rounded-full bg-paete px-8 py-4 font-display text-lg font-bold text-[#141a2e] transition-transform hover:scale-[1.03]"
        >
          Começar temporada
        </button>
        <span className="text-sm text-prata/60">Fase 2: o Ato 1 completo, até a final do samba.</span>
      </div>
      <CopiarHistorico />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Escolha da escola (cada uma joga de um jeito; o arquétipo não aparece com nome)
// ---------------------------------------------------------------------------

const NOME_CARGO: Record<Cargo, string> = { MestreDeBateria: 'mestre de bateria', Interprete: 'intérprete', Carnavalesco: 'carnavalesco' };

function TelaEscola({ onEscolher }: { onEscolher: (id: string) => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1000px] flex-col justify-center px-6 py-10">
      <h1 className="font-display text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.02] text-white">
        Qual escola você vai presidir?
      </h1>
      <p className="mt-3 max-w-[64ch] text-prata/80">
        Cada escola joga de um jeito: baralho, cartas que aparecem e profissionais próprios. Descubra jogando.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {ESCOLAS.map((e) => (
          <section key={e.id} className="flex flex-col rounded-3xl border border-white/15 bg-avenida-2/70 p-6">
            <img src={e.bandeira} alt={`Bandeira da ${e.nome}`} className="h-14 w-auto self-start rounded-md" />
            <h2 className="mt-3 font-display text-2xl font-bold text-white">{e.nome}</h2>
            <p className="mt-2 text-prata/85">{e.descricao}</p>
            <p className="mt-3 text-sm text-prata/70">
              Comunidade {e.comunidadeMax} · Caixa {dinheiro(e.caixaInicial)} · Receita {dinheiro(e.receitaSemanal)} por semana
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              {[e.patuaInicial, ...e.profissionais].map((id) => {
                const p = patua(id);
                return (
                  <li key={id} className="text-prata/85">
                    <strong className="text-white">
                      {p.nome}
                      {p.cargo ? ` (${NOME_CARGO[p.cargo]}, ${p.nivel})` : ''}
                    </strong>
                    : {p.texto}
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => onEscolher(e.id)}
              className="mt-6 self-start rounded-full bg-paete px-6 py-3 font-display font-bold text-[#141a2e] hover:brightness-110"
            >
              Presidir a {e.nome}
            </button>
          </section>
        ))}
      </div>
    </main>
  );
}

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Barra do topo
// ---------------------------------------------------------------------------

function BarraTopo({ t }: { t: TemporadaState }) {
  const comunidade = t.combate && t.status === 'semana' ? t.combate.comunidade : t.comunidade;
  const caixa = t.combate && t.status === 'semana' ? t.combate.caixa : t.caixa;
  const frac = comunidade / t.comunidadeMax;
  const [preparoAberto, setPreparoAberto] = useState(false);
  const [patuasAbertos, setPatuasAbertos] = useState(false);
  // No celular, patuás, preparo e "Copiar partida" ficam atrás de um botão para o topo caber em duas linhas.
  const [maisAberto, setMaisAberto] = useState(false);
  const soNoMais = maisAberto ? '' : 'max-sm:hidden';

  return (
    <header className="sticky top-0 z-10 -mx-4 mb-3 border-b border-white/10 bg-avenida/90 px-4 py-2 backdrop-blur sm:mb-4 sm:py-3 sm:-mx-6 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:gap-x-6 sm:gap-y-2">
        <div className="flex min-w-0 items-center gap-2 max-sm:flex-1 sm:gap-3">
          <img src={t.escola.bandeira} alt="" className="h-7 w-auto rounded sm:h-9" />
          <div className="min-w-0">
            <p className="font-display text-base font-bold leading-none text-white sm:text-lg">{t.escola.nome}</p>
            <p className="text-xs text-prata/70 sm:text-sm">
              <span className="max-sm:hidden">Ato {t.ato}, semana </span>
              <span className="sm:hidden">Semana </span>
              {Math.min(t.semana, LINHAS + 1)} de {LINHAS + 1}
            </p>
          </div>
        </div>

        <div className="min-w-[200px] flex-1 max-sm:order-last max-sm:basis-full">
          <div className="flex justify-between text-sm">
            <span>Comunidade</span>
            <span className="font-display font-bold text-white">
              {comunidade} de {t.comunidadeMax}
            </span>
          </div>
          <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-[width] duration-500"
              style={{
                width: `${frac * 100}%`,
                background: frac > 0.5 ? 'var(--color-folha)' : frac > 0.25 ? 'var(--color-paete)' : 'var(--color-rubro)',
              }}
            />
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm text-prata/70 max-sm:hidden">Caixa</p>
          <p className="font-display font-bold text-white">{dinheiro(caixa)}</p>
          <p className="text-xs text-folha max-sm:hidden">+{dinheiro(receitaSemanal(t))} por semana</p>
        </div>

        <button
          type="button"
          onClick={() => setMaisAberto((v) => !v)}
          aria-expanded={maisAberto}
          className="rounded-full border border-white/20 px-3 py-1.5 text-sm sm:hidden"
        >
          {maisAberto ? 'Fechar' : 'Mais'}
        </button>

        <div className={`flex flex-wrap items-center gap-2 max-sm:order-last max-sm:basis-full ${soNoMais}`}>
          <button
            type="button"
            onClick={() => setPreparoAberto((v) => !v)}
            aria-expanded={preparoAberto}
            className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-paete"
          >
            Preparo para o desfile
          </button>
          <CopiarHistorico atual={t} compacto />
        </div>
      </div>

      <ul aria-label="Patuás e profissionais" className={`mt-2 flex flex-wrap gap-2 ${soNoMais}`}>
        <li className="rounded-full border border-white/20 px-3 py-1 text-xs text-prata/90">
          Baralho: <strong>{t.baralho.length} cartas</strong>
        </li>
        {t.patuas.map((id) => {
          const p = patua(id);
          return (
            <li
              key={id}
              title={p.texto}
              className={`rounded-full border px-3 py-1 text-xs ${p.tipo === 'Escola' ? 'border-paete/60 text-paete' : 'border-white/20 text-prata/90'}`}
            >
              <strong>
                {p.nome}
                {p.cargo ? ` (${NOME_CARGO[p.cargo]}, ${p.nivel})` : ''}
              </strong>
              {patuasAbertos && <span className="text-prata/70"> {p.texto}</span>}
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={() => setPatuasAbertos((v) => !v)}
            aria-expanded={patuasAbertos}
            className="rounded-full border border-paete/50 px-3 py-1 text-xs font-bold text-paete hover:bg-paete/10"
          >
            {patuasAbertos ? 'Esconder efeitos' : 'Ver efeitos'}
          </button>
        </li>
      </ul>

      {preparoAberto && (
        <p className={`mt-3 border-t border-white/10 pt-3 text-sm text-prata/85 ${soNoMais}`}>
          Cada quesito com menos de {PREPARO_MINIMO_FINAL} de Preparo soma +{PROBLEMA_POR_QUESITO} de Problema na final. Hoje:{' '}
          <strong className="text-white">
            {quesitosDescobertos(t).length} quesito{quesitosDescobertos(t).length === 1 ? '' : 's'} (+
            {quesitosDescobertos(t).length * PROBLEMA_POR_QUESITO})
          </strong>
        </p>
      )}
      {preparoAberto && (
        <div className={`mt-3 grid grid-cols-1 gap-x-8 gap-y-1.5 border-t border-white/10 pt-3 sm:grid-cols-3 ${soNoMais}`}>
          {QUESITOS.map((q) => (
            <div key={q} className="flex items-center gap-3 text-sm">
              <span className="w-[150px] shrink-0 text-prata/80 sm:w-[190px]">{NOME_QUESITO[q]}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-paete" style={{ width: `${Math.min(100, t.preparo[q])}%` }} />
              </div>
              <span className="w-7 text-right font-display font-bold text-white">{t.preparo[q]}</span>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

// ---------------------------------------------------------------------------
// Mapa
// ---------------------------------------------------------------------------

function TelaMapa({ t, onEscolher }: { t: TemporadaState; onEscolher: (id: string) => void }) {
  const opcoes = proximosNos(t.mapa, t.posicao);
  const linhaAtual = t.posicao ? t.mapa.nos[t.posicao].linha : -1;
  const faltam = LINHAS - linhaAtual;
  const vemFinal = opcoes.some((n) => n.tipo === 'Chefe');
  return (
    <main className="flex flex-1 flex-col py-4">
      {t.aviso && <p className="mb-5 max-w-[70ch] rounded-2xl border border-folha/50 bg-folha/10 p-3 text-sm text-white">{t.aviso}</p>}
      <Trilha tipos={t.visitados.map((id) => t.mapa.nos[id].tipo)} />
      <h2 className="mt-4 font-display text-[clamp(26px,4.5vw,46px)] font-extrabold leading-[1.04] text-white sm:mt-5">
        {vemFinal ? 'Chegou a noite da final do samba' : 'O que aparece no caminho desta semana?'}
      </h2>
      <p className="mt-2 max-w-[66ch] text-prata/80">
        {vemFinal
          ? 'Não tem mais volta: a quadra está lotada e as parcerias rivais trouxeram torcida.'
          : `O carnaval é imprevisível: você só vê o que está logo à frente. Faltam ${faltam} semanas até a final. Toda semana entram ${dinheiro(receitaSemanal(t))} de receita.`}
      </p>
      <div className="mt-5 grid gap-3 sm:mt-7 sm:gap-4 md:grid-cols-3">
        {opcoes.map((n) => {
          const e = ESTILO_NO[n.tipo];
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => onEscolher(n.id)}
              className="flex flex-col rounded-3xl border bg-white/[0.04] p-4 text-left transition-colors hover:bg-white/[0.07] sm:p-5"
              style={{ borderColor: e.cor }}
            >
              <span className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-0">
                <span
                  className="grid h-9 w-fit min-w-9 shrink-0 place-items-center rounded-full px-2 font-display text-sm font-bold text-avenida sm:h-11 sm:min-w-11 sm:text-base"
                  style={{ background: e.cor }}
                  aria-hidden
                >
                  {e.sigla}
                </span>
                <span className="font-display text-xl font-bold text-white sm:mt-3 sm:text-2xl">{e.nome}</span>
              </span>
              <span className="mt-1 text-sm text-prata/80 sm:text-base">{e.descricao}</span>
              {n.desafioId && (
                <span className="mt-3 rounded-xl sm:mt-4 bg-paete/10 px-3 py-2 text-sm text-white">
                  Prepara para o desfile:{' '}
                  <strong>
                    {desafio(n.desafioId)
                      .quesitos.map((q) => NOME_QUESITO[q])
                      .join(' e ')}
                  </strong>{' '}
                  (+{PREPARO_VITORIA[desafio(n.desafioId).tipo]} cada, se vencer)
                </span>
              )}
            </button>
          );
        })}
      </div>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Evento
// ---------------------------------------------------------------------------

function TelaEvento({ t, onEscolher }: { t: TemporadaState; onEscolher: (i: number) => void }) {
  const ev = evento(t.evento!);
  return (
    <main className="flex flex-1 flex-col justify-center py-8">
      <p className="text-sm text-fam-canto">Evento</p>
      <h2 className="mt-1 font-display text-[clamp(30px,5vw,48px)] font-extrabold leading-[1.02] text-white">{ev.nome}</h2>
      <p className="mt-4 max-w-[62ch] text-lg text-prata/85">{ev.texto}</p>
      <div className="mt-8 grid max-w-[820px] gap-4 md:grid-cols-2">
        {ev.opcoes.map((op, i) => {
          const pode = podeEscolherOpcaoEvento(t, i);
          return (
            <button
              key={op.rotulo}
              type="button"
              onClick={() => onEscolher(i)}
              disabled={!pode}
              className="flex flex-col rounded-2xl border border-white/15 bg-white/[0.04] p-5 text-left hover:border-paete disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span className="font-display text-xl font-bold text-white">{op.rotulo}</span>
              <span className="mt-2 text-prata/85">{op.consequencia}</span>
              {!pode && <span className="mt-2 text-sm text-rubro">Caixa insuficiente.</span>}
            </button>
          );
        })}
      </div>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Folga
// ---------------------------------------------------------------------------

function TelaFolga({ t, onEscolher }: { t: TemporadaState; onEscolher: (e: EscolhaFolga) => void }) {
  const cura = Math.min(Math.round(t.comunidadeMax * FOLGA_CURA), t.comunidadeMax - t.comunidade);
  const [melhorando, setMelhorando] = useState(false);
  if (melhorando) {
    return (
      <main className="flex flex-1 flex-col py-6">
        <h2 className="font-display text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.04] text-white">
          Qual carta a escola vai aperfeiçoar?
        </h2>
        <p className="mt-2 text-prata/80">Passe o mouse para comparar. A carta melhorada fica com um + no nome até o fim da temporada.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          {t.baralho.map((id, i) =>
            podeMelhorar(id) ? (
              <CartaComMelhoria key={`${id}-${i}`} id={id} onClick={() => onEscolher({ melhorar: i })} />
            ) : null,
          )}
        </div>
        <button
          type="button"
          onClick={() => setMelhorando(false)}
          className="mt-6 self-start rounded-full border border-white/25 px-5 py-2.5 hover:border-paete"
        >
          Voltar
        </button>
      </main>
    );
  }
  return (
    <main className="flex flex-1 flex-col justify-center py-8">
      <p className="text-sm text-[#3fb6b0]">Folga</p>
      <h2 className="mt-1 font-display text-[clamp(30px,5vw,48px)] font-extrabold leading-[1.02] text-white">
        Domingo sem compromisso na quadra
      </h2>
      <div className="mt-8 grid max-w-[1000px] gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onEscolher('descansar')}
          className="flex flex-col rounded-2xl border border-folha/50 bg-folha/10 p-5 text-left hover:border-folha"
        >
          <span className="font-display text-xl font-bold text-white">Descansar</span>
          <span className="mt-2 text-prata/85">Recupera {cura} de Comunidade.</span>
        </button>
        <button
          type="button"
          onClick={() => setMelhorando(true)}
          className="flex flex-col rounded-2xl border border-paete/60 bg-paete/[0.07] p-5 text-left hover:border-paete"
        >
          <span className="font-display text-xl font-bold text-white">Melhorar uma carta</span>
          <span className="mt-2 text-prata/85">Um ensaio de aperfeiçoamento: escolha uma carta do baralho para virar a versão +.</span>
        </button>
        <button
          type="button"
          onClick={() => onEscolher('ensaiar')}
          className="flex flex-col rounded-2xl border border-white/15 bg-white/[0.04] p-5 text-left hover:border-paete"
        >
          <span className="font-display text-xl font-bold text-white">Ensaio geral</span>
          <span className="mt-2 text-prata/85">+{FOLGA_ENSAIO} de Preparo em todos os quesitos para o desfile.</span>
        </button>
      </div>
    </main>
  );
}

/** Mostra a carta e, no foco, a versão melhorada. */
function CartaComMelhoria({ id, onClick }: { id: string; onClick: () => void }) {
  const [foco, setFoco] = useState(false);
  return <Carta def={carta(foco ? `${id}+` : id)} onClick={onClick} onFoco={setFoco} />;
}

// ---------------------------------------------------------------------------
// Fornecedores (loja)
// ---------------------------------------------------------------------------

function TelaFornecedores({
  t,
  atualizar,
}: {
  t: TemporadaState;
  atualizar: (f: (s: TemporadaState) => TemporadaState) => void;
}) {
  const loja = t.loja!;
  return (
    <main className="flex flex-1 flex-col py-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-fam-barracao">Fornecedores</p>
          <h2 className="mt-1 font-display text-[clamp(30px,5vw,44px)] font-extrabold leading-[1.02] text-white">
            Ateliê, tecidos e aderecistas
          </h2>
          <p className="mt-2 text-prata/80">Você tem {dinheiro(t.caixa)} em caixa.</p>
        </div>
        <button
          type="button"
          onClick={() => atualizar(sairDosFornecedores)}
          className="rounded-full bg-paete px-6 py-3 font-display font-bold text-[#141a2e]"
        >
          Sair dos fornecedores
        </button>
      </div>

      <h3 className="mt-8 font-display text-xl font-bold text-white">Cartas</h3>
      <div className="mt-4 flex flex-wrap gap-5">
        {loja.cartas.map((item, i) => (
          <div key={`${item.id}-${i}`} className="flex flex-col items-center gap-2">
            <Carta
              def={carta(item.id)}
              desabilitada={item.vendido || item.preco > t.caixa}
              onClick={item.vendido ? undefined : () => atualizar((s) => comprarCarta(s, i))}
            />
            <span className={`font-display font-bold ${item.vendido ? 'text-prata/50' : item.preco > t.caixa ? 'text-rubro' : 'text-white'}`}>
              {item.vendido ? 'Comprada' : dinheiro(item.preco)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {loja.patua && (
          <section className="rounded-2xl border border-paete/50 bg-paete/[0.07] p-5">
            <h3 className="font-display text-xl font-bold text-white">Patuá: {patua(loja.patua.id).nome}</h3>
            <p className="mt-1 text-prata/85">{patua(loja.patua.id).texto}</p>
            <button
              type="button"
              disabled={loja.patua.vendido || loja.patua.preco > t.caixa}
              onClick={() => atualizar(comprarPatua)}
              className="mt-4 rounded-full border border-paete px-5 py-2 font-bold text-paete disabled:opacity-40"
            >
              {loja.patua.vendido ? 'Comprado' : `Comprar por ${dinheiro(loja.patua.preco)}`}
            </button>
          </section>
        )}
        <section className="rounded-2xl border border-white/15 p-5">
          <h3 className="font-display text-xl font-bold text-white">Dispensar uma carta</h3>
          <p className="mt-1 text-sm text-prata/80">
            {loja.dispensou
              ? 'Você já dispensou uma carta nesta visita.'
              : `Custa ${dinheiro(loja.precoDispensa)}. Baralho enxuto compra as cartas boas mais vezes. Cartas do staff só saem com o profissional.`}
          </p>
          {!loja.dispensou && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {[...new Set(t.baralho)].map((id) => {
                const idx = t.baralho.indexOf(id);
                const qtd = t.baralho.filter((x) => x === id).length;
                const pode = podeDispensar(t, idx);
                return (
                  <li key={id}>
                    <button
                      type="button"
                      disabled={!pode}
                      onClick={() => atualizar((s) => dispensarCarta(s, idx))}
                      className="rounded-full border border-white/20 px-3 py-1.5 text-sm hover:border-rubro disabled:opacity-35"
                    >
                      {carta(id).nome}
                      {qtd > 1 ? ` (${qtd})` : ''}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Semana (combate)
// ---------------------------------------------------------------------------

function TelaSemana({
  c,
  aviso,
  onJogar,
  onEncerrar,
}: {
  c: CombateState;
  aviso: string | null;
  onJogar: (uid: string) => void;
  onEncerrar: () => void;
}) {
  const d = desafio(c.desafioId);
  const intencao = intencaoAtual(c);
  const estrago = estragoPrevisto(c);
  const liquido = Math.max(0, estrago - c.protecao);
  const ultimoTurno = c.turno >= c.prazo;
  const [foco, setFoco] = useState<string | null>(null);
  const cartaFoco = c.mao.find((x) => x.uid === foco);
  const defFoco = cartaFoco ? carta(cartaFoco.defId) : null;
  const ativos = (
    [
      ['Proteção', c.protecao],
      ['Axé', c.axe],
      ['Cadência', c.cadencia],
      ['Material', c.material],
      ['Empolgação', c.empolgacao],
      ['Firmeza', c.firmeza],
    ] as const
  ).filter(([, v]) => v > 0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'e' || e.key === 'E' || e.key === 'Enter') {
        e.preventDefault();
        onEncerrar();
        return;
      }
      const n = Number(e.key);
      if (n >= 1 && n <= 9 && c.mao[n - 1] && podeJogar(c, c.mao[n - 1].uid).ok) onJogar(c.mao[n - 1].uid);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [c, onJogar, onEncerrar]);

  return (
    <main className="flex flex-1 flex-col gap-5 max-sm:pb-[250px] lg:flex-row">
      <div className="flex flex-1 flex-col">
        {/* Desafio */}
        <section
          aria-label="Desafio da semana"
          className={`rounded-2xl border p-3.5 sm:rounded-3xl sm:p-5 ${d.tipo === 'Crise' ? 'border-rubro/50 bg-rubro/[0.07]' : 'border-white/12 bg-avenida-2/70'}`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-extrabold leading-none text-white sm:text-3xl">{d.nome}</h2>
            <span
              className={`rounded-full border-2 px-3 py-1 font-display text-sm font-bold sm:px-4 sm:py-1.5 sm:text-lg ${
                ultimoTurno ? 'border-rubro bg-rubro text-white' : c.prazo - c.turno === 1 ? 'border-paete text-paete' : 'border-white/30 text-white'
              }`}
            >
              {ultimoTurno ? 'Último turno do prazo' : `Prazo: ${c.prazo - c.turno + 1} turnos (turno ${c.turno} de ${c.prazo})`}
            </span>
          </div>
          <p className="mt-2 max-w-[70ch] text-prata/75 max-sm:hidden">{d.descricao}</p>
          {aviso && c.turno === 1 && <p className="mt-2 font-bold text-fam-canto">{aviso}</p>}

          <div className="mt-3 sm:mt-5">
            <div className="flex justify-between text-sm">
              <span>Problema</span>
              <span className="font-display font-bold text-white">
                {c.problema} de {c.problemaMax}
              </span>
            </div>
            <div className="mt-1 h-4 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-rubro transition-[width] duration-300"
                style={{ width: `${(c.problema / c.problemaMax) * 100}%` }}
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4">
            <span className="text-sm text-prata/75">No fim do turno:</span>
            {intencao.map((a, i) => (
              <span key={i} className="rounded-full bg-rubro/20 px-3 py-1 text-sm font-bold text-[#ffb3b8]">
                {descreverAcao(a, c.pressao)}
              </span>
            ))}
            {estrago > 0 && (
              <span className="text-sm text-prata/75">
                {c.protecao > 0 ? `Sua Proteção segura ${Math.min(c.protecao, estrago)}, ` : ''}
                {liquido > 0 ? `você perde ${liquido} de Comunidade.` : 'você não perde Comunidade.'}
              </span>
            )}
          </div>
          {ultimoTurno && c.problema > 0 && (
            <p className="mt-2 text-sm text-rubro">
              Se o Problema não zerar neste turno, o que sobrar vira {Math.ceil(c.problema / 3)} de estrago a mais.
            </p>
          )}
          <details className="mt-3 text-sm text-prata/80 sm:mt-4">
            <summary className="cursor-pointer text-prata">Como {d.nome} age</summary>
            <p className="mt-2 sm:hidden">{d.descricao}</p>
            <p className="mt-2">Esse desafio sempre repete a mesma sequência:</p>
            <ol className="mt-1 space-y-1">
              {d.padrao.map((acoes, i) => {
                const agora = i === c.intencaoIdx % d.padrao.length;
                return (
                  <li key={i} className={agora ? 'font-bold text-white' : ''}>
                    {i + 1}. {acoes.map((a) => descreverAcao(a, 0)).join(' e ')}
                    {agora ? ' (agora)' : ''}
                  </li>
                );
              })}
            </ol>
            <p className="mt-1">Depois volta ao passo 1. A Pressão soma em todo estrago.</p>
          </details>
        </section>

        {/* Recursos */}
        <section aria-label="Seus recursos" className="mt-3 flex flex-wrap gap-2 sm:mt-4">
          <Recurso nome="Proteção" valor={c.protecao} cor="var(--color-folha)" dica={GLOSSARIO['Proteção']} />
          <Recurso nome="Axé" valor={c.axe} cor="var(--color-fam-axe)" dica={GLOSSARIO['Axé']} />
          <Recurso nome="Cadência" valor={c.cadencia} cor="var(--color-fam-bateria)" dica={GLOSSARIO['Cadência']} />
          <Recurso nome="Material" valor={c.material} cor="var(--color-fam-barracao)" dica={GLOSSARIO['Material']} />
          <Recurso nome="Empolgação" valor={c.empolgacao} cor="var(--color-fam-canto)" dica={GLOSSARIO['Empolgação']} />
          {c.firmeza > 0 && <Recurso nome="Firmeza" valor={c.firmeza} cor="var(--color-folha)" dica={GLOSSARIO['Firmeza']} />}
          {c.manterProtecao && <Recurso nome="Proteção não zera" valor={1} cor="var(--color-folha)" />}
          {c.voceVulneravel > 0 && (
            <Recurso nome="Você Vulnerável" valor={c.voceVulneravel} cor="var(--color-rubro)" dica={GLOSSARIO['Vulnerável']} />
          )}
          {c.voceFraco > 0 && <Recurso nome="Você Fraco" valor={c.voceFraco} cor="var(--color-rubro)" dica={GLOSSARIO.Fraco} />}
          {c.desafioVulneravel > 0 && (
            <Recurso nome="Desafio Vulnerável" valor={c.desafioVulneravel} cor="var(--color-paete)" dica={GLOSSARIO['Vulnerável']} />
          )}
          {c.desafioFraco > 0 && <Recurso nome="Desafio Fraco" valor={c.desafioFraco} cor="var(--color-paete)" dica={GLOSSARIO.Fraco} />}
          {c.pressao > 0 && <Recurso nome="Pressão do desafio" valor={c.pressao} cor="var(--color-rubro)" />}
        </section>

        {/* O que a carta em foco faz */}
        <section aria-live="polite" className="mt-3 max-w-[70ch] text-[13px] leading-snug text-prata/85 sm:mt-4 sm:min-h-[96px] sm:text-[14px]">
          {defFoco ? (
            <dl className="space-y-1">
              {palavrasChave(defFoco).map((k) => (
                <div key={k}>
                  <dt className="inline font-bold text-white">{k}: </dt>
                  <dd className="inline">{GLOSSARIO[k]}</dd>
                </div>
              ))}
            </dl>
          ) : ativos.length > 0 ? (
            <dl className="space-y-1">
              {ativos.map(([k, v]) => (
                <div key={k}>
                  <dt className="inline font-bold text-white">
                    {k} {v}:{' '}
                  </dt>
                  <dd className="inline">{GLOSSARIO[k]}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-prata/60 max-sm:hidden">Passe o mouse numa carta para ver o que as palavras dela fazem.</p>
          )}
        </section>

        {/* Mão */}
        {/* No celular a mão fica presa embaixo da tela: energia e "Encerrar turno" em cima, cartas roláveis embaixo. */}
        <section
          aria-label="Sua mão"
          className="mt-auto flex items-end gap-4 pt-2 max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-20 max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-1 max-sm:border-t max-sm:border-white/10 max-sm:bg-avenida/95 max-sm:px-3 max-sm:pb-2 max-sm:backdrop-blur"
        >
          <div className="flex shrink-0 flex-col items-center gap-2 pb-3 max-sm:flex-row max-sm:pb-0">
            <span
              className="grid h-16 w-16 place-items-center rounded-full border-4 border-paete bg-avenida-2 font-display text-2xl font-extrabold text-white max-sm:h-11 max-sm:w-11 max-sm:border-[3px] max-sm:text-base"
              aria-label={`Energia ${c.energia} de ${c.energiaMax}`}
            >
              {c.energia}/{c.energiaMax}
            </span>
            <span className="text-center font-display text-xs leading-tight text-prata/70 max-sm:text-left">
              Compra {c.compra.length}
              <br />
              Descarte {c.descarte.length}
            </span>
          </div>
          <div className="flex min-w-0 flex-1 snap-x gap-3 overflow-x-auto pb-2 pt-4 max-sm:order-last max-sm:basis-full max-sm:gap-2 max-sm:pb-1 max-sm:pt-1">
            {c.mao.map((inst, i) => {
              const jog = podeJogar(c, inst.uid);
              return (
                <Carta
                  key={inst.uid}
                  def={carta(inst.defId)}
                  atalho={i < 9 ? i + 1 : undefined}
                  desabilitada={!jog.ok}
                  motivo={jog.motivo}
                  custoAtual={custoEfetivo(c, carta(inst.defId))}
                  resolveAgora={previaResolucao(c, carta(inst.defId))}
                  protegeAgora={previaProtecao(c, carta(inst.defId))}
                  onFoco={(f) => setFoco(f ? inst.uid : null)}
                  onClick={() => onJogar(inst.uid)}
                />
              );
            })}
            {c.mao.length === 0 && <p className="py-10 text-prata/60">Sem cartas na mão. Encerre o turno.</p>}
          </div>
          <button
            type="button"
            onClick={onEncerrar}
            className="mb-3 shrink-0 rounded-full bg-paete px-6 py-3 font-display text-lg font-bold text-[#141a2e] hover:brightness-110 max-sm:mb-0 max-sm:ml-auto max-sm:px-5 max-sm:py-2.5 max-sm:text-base"
          >
            Encerrar turno <kbd className="ml-1 text-sm opacity-60 max-sm:hidden">E</kbd>
          </button>
        </section>
      </div>

      {/* Registro */}
      <aside aria-label="Registro da semana" className="shrink-0 lg:w-[260px]">
        <h3 className="font-display text-sm font-bold text-prata/70">O que aconteceu</h3>
        <ol className="mt-2 flex max-h-[240px] flex-col gap-1 overflow-y-auto text-sm text-prata/80 lg:max-h-[calc(100dvh-160px)]">
          {c.log
            .map((linha, i) => ({ linha, i }))
            .reverse()
            .slice(0, 40)
            .map(({ linha, i }, pos) => (
              <li key={i} className={pos === 0 ? 'text-white' : ''}>
                {linha}
              </li>
            ))}
        </ol>
      </aside>
    </main>
  );
}

function Recurso({ nome, valor, cor, dica }: { nome: string; valor: number; cor: string; dica?: string }) {
  return (
    <span
      title={dica}
      className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm sm:py-1.5 ${valor > 0 ? 'border-white/25 text-white' : 'border-white/10 text-prata/50 max-sm:hidden'}`}
    >
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: cor, opacity: valor > 0 ? 1 : 0.35 }} />
      {nome} <strong className="font-display">{valor}</strong>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Recompensa
// ---------------------------------------------------------------------------

function TelaRecompensa({ t, onEscolher }: { t: TemporadaState; onEscolher: (id: string | null) => void }) {
  const r = t.recompensa!;
  const ultimo = t.historico.at(-1)!;
  const d = desafio(ultimo.desafioId);
  return (
    <main className="flex flex-1 flex-col justify-center py-4">
      <p className="text-folha">Problema resolvido em {ultimo.turnos} turnos</p>
      <h2 className="mt-1 font-display text-3xl font-bold text-white">{d.nome}: semana vencida</h2>
      <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-prata/85">
        <li>
          Preparo:{' '}
          {Object.entries(r.preparo)
            .map(([q, v]) => `+${v} em ${NOME_QUESITO[q as keyof typeof NOME_QUESITO]}`)
            .join(', ')}
          {ultimo.comunidadePerdida === 0 ? ' (bônus por não perder Comunidade)' : ''}
        </li>
        <li>
          Prêmio: +{dinheiro(r.caixa)}. Na próxima semana entram mais {dinheiro(receitaSemanal(t))} de receita.
        </li>
        <li>Comunidade perdida na semana: {ultimo.comunidadePerdida}</li>
      </ul>

      {r.patua && (
        <p className="mt-3 max-w-[90ch] rounded-xl border border-paete/60 bg-paete/10 px-4 py-2 text-prata/90">
          <span className="text-paete">Novo patuá até o fim da temporada: </span>
          <strong className="text-white">{patua(r.patua).nome}</strong>. {patua(r.patua).texto}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-end gap-8">
        <div>
          <h3 className="font-display text-xl font-bold text-white">Escolha uma carta para o baralho</h3>
          <p className="text-sm text-prata/70">
            Seu baralho tem {t.baralho.length} cartas. Carta fraca dilui o baralho, então pular também é uma boa escolha.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onEscolher(null)}
          className="rounded-full border border-white/25 px-5 py-2.5 hover:border-paete"
        >
          Pular a carta
        </button>
      </div>
      <div className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 max-sm:snap-x max-sm:scroll-px-4 sm:mx-0 sm:flex-wrap sm:gap-5 sm:overflow-visible sm:px-0">
        {r.cartas.map((id) => {
          const def = carta(id);
          return (
            <div key={id} className="flex w-[162px] shrink-0 snap-start flex-col gap-2 sm:w-[188px]">
              <Carta def={def} tamanho="grande" onClick={() => onEscolher(id)} />
              <dl className="max-h-[150px] space-y-1.5 overflow-y-auto text-[12.5px] leading-snug text-prata/80">
                {palavrasChave(def).map((k) => (
                  <div key={k}>
                    <dt className="inline font-bold text-white">{k}: </dt>
                    <dd className="inline">{GLOSSARIO[k]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Histórico das partidas (para comparar com o simulador)
// ---------------------------------------------------------------------------

/**
 * Copia a partida atual (se houver) e as partidas guardadas neste navegador, em JSON, para colar no chat.
 * Funciona mesmo quando o navegador bloqueia o armazenamento: a partida atual vem direto da memória.
 */
function CopiarHistorico({
  atual,
  compacto = false,
  className = 'mt-8 max-w-[640px]',
}: {
  atual?: TemporadaState;
  compacto?: boolean;
  className?: string;
}) {
  // Lê o histórico do navegador sem quebrar a renderização no servidor (lá ele é sempre 0).
  const salvas = useSyncExternalStore(
    () => () => {},
    () => lerPartidas().length,
    () => 0,
  );
  const [apagadas, setApagadas] = useState(false);
  const n = apagadas ? 0 : salvas;
  const [texto, setTexto] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  // Quem jogou e anotações: só na tela de fim de partida (não compacta), guardadas pela semente.
  const [jogador, setJogador] = useState(() => (atual ? (lerNotas(atual.semente).jogador ?? ultimoJogador()) : ''));
  const [anotacoes, setAnotacoes] = useState(() => (atual ? (lerNotas(atual.semente).anotacoes ?? '') : ''));
  if (n === 0 && !atual) return null;

  const mudarNotas = (j: string, a: string) => {
    setJogador(j);
    setAnotacoes(a);
    if (atual) salvarNotas(atual.semente, { jogador: j, anotacoes: a });
  };
  const montar = () => {
    const guardadas = apagadas ? [] : lerPartidas();
    if (!atual) return guardadas;
    const base = resumir(atual);
    const daVez = compacto ? base : { ...base, jogador: jogador.trim() || undefined, anotacoes: anotacoes.trim() || undefined };
    return [...guardadas.filter((p) => p.semente !== daVez.semente), daVez];
  };
  const copiar = async () => {
    const partidas = montar();
    const json = JSON.stringify(partidas, null, 1);
    try {
      await navigator.clipboard.writeText(json);
      setAviso(`${partidas.length} partida${partidas.length > 1 ? 's' : ''} copiada${partidas.length > 1 ? 's' : ''}. Cole no chat.`);
      setTexto(null);
    } catch {
      setTexto(json);
      setAviso('Não deu para copiar automaticamente. Selecione o texto abaixo e copie.');
    }
  };
  const caixaTexto = texto && (
    <textarea
      readOnly
      value={texto}
      onFocus={(e) => e.currentTarget.select()}
      className="mt-2 h-40 w-full rounded-lg bg-black/40 p-2 font-mono text-xs text-prata"
    />
  );

  if (compacto) {
    return (
      <div className="relative">
        <button type="button" onClick={copiar} className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-paete">
          Copiar partida
        </button>
        {aviso && (
          <div className="absolute right-0 top-12 z-20 w-[min(420px,85vw)] rounded-2xl border border-white/15 bg-avenida p-3 text-sm shadow-xl">
            <p className="text-folha">{aviso}</p>
            {caixaTexto}
            <button type="button" onClick={() => { setAviso(null); setTexto(null); }} className="mt-2 text-prata/70 underline">
              Fechar
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`${className} rounded-2xl border border-white/15 p-4 text-sm`}>
      <p className="text-prata/85">
        {atual ? 'Copie esta partida' : 'Copie as partidas guardadas'}
        {n > 0 ? ` (com ${n} guardada${n > 1 ? 's' : ''} neste navegador)` : ''} para colar no chat e comparar com o simulador.
      </p>
      {atual && (
        <div className="mt-3 grid gap-2">
          <label className="grid gap-1">
            <span className="text-prata/85">Quem jogou</span>
            <input
              value={jogador}
              onChange={(e) => mudarNotas(e.target.value, anotacoes)}
              placeholder="Rafael, esposa..."
              className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-prata/85">Anotações (onde hesitou, o que não entendeu, o que achou difícil ou fácil)</span>
            <textarea
              value={anotacoes}
              onChange={(e) => mudarNotas(jogador, e.target.value)}
              rows={3}
              className="rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-white"
            />
          </label>
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={copiar} className="rounded-full border border-paete px-4 py-2 font-bold text-paete">
          {atual ? 'Copiar partida' : 'Copiar histórico das partidas'}
        </button>
        {n > 0 && (
          <button
            type="button"
            onClick={() => {
              apagarPartidas();
              setApagadas(true);
            }}
            className="rounded-full border border-white/20 px-4 py-2 text-prata/80"
          >
            Apagar histórico
          </button>
        )}
      </div>
      {aviso && <p className="mt-2 text-folha">{aviso}</p>}
      {caixaTexto}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fim do ato
// ---------------------------------------------------------------------------

function TelaFimDeAto({ t, onRecomecar }: { t: TemporadaState; onRecomecar: () => void }) {
  const ultimo = t.historico.at(-1);
  const venceu = ultimo?.resultado === 'vitoria';
  const vitorias = t.historico.filter((h) => h.resultado === 'vitoria').length;
  return (
    <main className="flex flex-1 flex-col justify-center gap-8 py-10 xl:grid xl:grid-cols-[minmax(0,1fr)_460px] xl:items-center">
      <div className="flex flex-col">
      <p className={venceu ? 'text-folha' : 'text-rubro'}>{venceu ? 'Final vencida' : 'A final não saiu como a escola queria'}</p>
      <h2 className="mt-1 font-display text-[clamp(40px,7vw,72px)] font-extrabold leading-[0.95] text-white">
        {venceu ? 'O samba da Portela está escolhido' : 'O samba saiu, mas a quadra não comprou'}
      </h2>
      <p className="mt-5 max-w-[62ch] text-lg text-prata/85">
        Fim do Ato 1. Foram {t.historico.length} semanas de desafio e {vitorias} vitórias. A escola chega ao barracão com{' '}
        {t.comunidade} de Comunidade, {dinheiro(t.caixa)} em caixa e {t.baralho.length} cartas. O Ato 2, no barracão,
        chega na próxima fase.
      </p>
      <div className="mt-6 grid max-w-[760px] grid-cols-1 gap-x-8 gap-y-1.5 sm:grid-cols-2">
        {QUESITOS.map((q) => (
          <div key={q} className="flex items-center gap-3 text-sm">
            <span className="w-[190px] shrink-0 text-prata/80">{NOME_QUESITO[q]}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-paete" style={{ width: `${Math.min(100, t.preparo[q])}%` }} />
            </div>
            <span className="w-7 text-right font-display font-bold text-white">{t.preparo[q]}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onRecomecar}
        className="mt-8 self-start rounded-full bg-paete px-7 py-3.5 font-display text-lg font-bold text-[#141a2e]"
      >
        Começar outra temporada
      </button>
      </div>
      <CopiarHistorico atual={t} className="max-w-[640px]" />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Demissão
// ---------------------------------------------------------------------------

function TelaDemitido({ t, onRecomecar }: { t: TemporadaState; onRecomecar: () => void }) {
  const vitorias = t.historico.filter((h) => h.resultado === 'vitoria').length;
  const ultimo = t.historico.at(-1);
  return (
    <main className="flex flex-1 flex-col justify-center gap-8 py-10 xl:grid xl:grid-cols-[minmax(0,1fr)_460px] xl:items-center">
      <div className="flex flex-col">
      <p className="text-rubro">A Comunidade chegou a zero</p>
      <h2 className="mt-1 font-display text-[clamp(40px,7vw,72px)] font-extrabold leading-[0.95] text-white">
        A diretoria tirou você do cargo
      </h2>
      <p className="mt-5 max-w-[60ch] text-lg text-prata/85">
        Você ficou {t.historico.length} semanas à frente da {t.escola.nome} e venceu {vitorias}.
        {ultimo ? ` A última foi ${desafio(ultimo.desafioId).nome}.` : ''} No jogo completo, aqui você poderá assumir
        outra escola no mesmo mundo ou começar um mundo novo.
      </p>
      <button
        type="button"
        onClick={onRecomecar}
        className="mt-8 self-start rounded-full bg-paete px-7 py-3.5 font-display text-lg font-bold text-[#141a2e]"
      >
        Começar outra temporada
      </button>
      </div>
      <CopiarHistorico atual={t} className="max-w-[640px]" />
    </main>
  );
}
