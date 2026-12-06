/**
 * Simulador sem interface. Uso: npm run sim [-- --semanas 300 --temporadas 500 --impacto 400]
 *
 * A. Cada desafio jogado várias vezes com o baralho inicial e Comunidade cheia.
 * B. Temporadas de treino com o bot escolhendo caminhos e recompensas (desgaste acumulado).
 * C. Impacto de cada carta: baralho inicial + a carta, contra o baralho inicial puro,
 *    nas mesmas sementes. Mesma régua da análise do StS2 (delta de dano e de turnos por luta).
 * Gera sim/relatorio.md. Os números são evidência para o design, não conclusão.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { carta, POOL_RECOMPENSA } from '../src/content/cartas';
import { CRISES, DESAFIOS, DESAFIOS_COMUNS } from '../src/content/desafios';
import { PORTELA } from '../src/content/escolas';
import { iniciarCombate } from '../src/engine/combate';
import { semente } from '../src/engine/rng';
import { proximosNos } from '../src/engine/mapa';
import { REGRAS } from '../src/engine/regras';
import { baralhoInicial, novaTemporada } from '../src/engine/temporada';
import { staff } from '../src/content/staff';
import type { CombateState } from '../src/engine/tipos';
import { criarBot, jogarCombate as jogarCombateP, medirNotas, PADRAO, type Params } from './politica';

const args = process.argv.slice(2);
const arg = (nome: string, padrao: number) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? Number(args[i + 1]) : padrao;
};
const SEMANAS_POR_DESAFIO = arg('semanas', 300);
const TEMPORADAS = arg('temporadas', 500);
const IMPACTO = arg('impacto', 400);
const SINERGIA = arg('sinergia', 200);
/** --variante A: Empolgação não cai; --variante semB: sem as cartas que disparam a Empolgação. */
const VARIANTE = (() => {
  const i = args.indexOf('--variante');
  return i >= 0 ? args[i + 1] : 'padrão';
})();
if (VARIANTE === 'A') REGRAS.empolgacaoCai = false;
if (VARIANTE === 'semB') for (const id of ['coro-da-comunidade', 'virada-do-refrao']) REGRAS.cartasFora.add(id);
const PARTES = (() => {
  const i = args.indexOf('--partes');
  return i >= 0 ? args[i + 1] : 'ABCD';
})();
const BARALHO = baralhoInicial(PORTELA, [...PORTELA.staffFixo, 'carnavalesco-afro']);
/** Bot treinado (sim/treinar.ts) quando existir; senão, o bot feito à mão. */
const PARAMS: Params = existsSync('sim/pesos-treinados.json') ? { ...PADRAO, ...JSON.parse(readFileSync('sim/pesos-treinados.json', 'utf8')).params } : PADRAO;
const NOME_BOT = existsSync('sim/pesos-treinados.json') ? 'bot treinado' : 'bot feito à mão';

function semanaIsolada(desafioId: string, baralho: readonly string[], chave: string): CombateState {
  return jogarCombateP(
    iniciarCombate({
      rng: semente(chave),
      desafioId,
      baralho,
      comunidade: PORTELA.comunidadeMax,
      comunidadeMax: PORTELA.comunidadeMax,
      caixa: PORTELA.caixaInicial,
      energiaMax: PORTELA.energiaMax,
      patuas: [PORTELA.patuaInicial],
    }),
    PARAMS,
  );
}

const pct = (n: number, d: number) => (d === 0 ? '–' : `${((100 * n) / d).toFixed(0)}%`);
const media = (xs: number[]) => (xs.length === 0 ? 0 : xs.reduce((a, b) => a + b, 0) / xs.length);
const sinal = (x: number, casas = 1) => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(casas)}`;
const t0 = Date.now();
let totalSemanas = 0;

// ---------------------------------------------------------------------------
// A. Semanas isoladas
// ---------------------------------------------------------------------------
const linhasA: string[] = [];
for (const d of PARTES.includes('A') ? Object.values(DESAFIOS) : []) {
  let vit = 0;
  let porPrazo = 0;
  const turnos: number[] = [];
  const perda: number[] = [];
  for (let i = 0; i < SEMANAS_POR_DESAFIO; i++) {
    const fim = semanaIsolada(d.id, BARALHO, `${d.id}-${i}`);
    totalSemanas++;
    if (fim.status === 'vitoria') vit++;
    if (fim.status === 'derrota') porPrazo++;
    turnos.push(fim.turno);
    perda.push(fim.comunidadeInicial - fim.comunidade);
  }
  linhasA.push(
    `| ${d.nome} | ${d.tipo} | ${d.problema} | ${d.prazo} | ${pct(vit, SEMANAS_POR_DESAFIO)} | ${pct(porPrazo, SEMANAS_POR_DESAFIO)} | ${media(turnos).toFixed(1)} | ${media(perda).toFixed(1)} (${pct(media(perda), PORTELA.comunidadeMax)}) |`,
  );
}

// ---------------------------------------------------------------------------
// B. Ato 1 inteiro, com mapa, para cada carnavalesco
// ---------------------------------------------------------------------------

const ofertasPorRaridade: Record<string, number> = {};

/** Quanto cada carta resolveu de fato quando o bot a jogou no ato. */
const usoCartas: Record<string, { jogadas: number; resolvido: number; energia: number }> = {};

interface ResumoAto {
  chegouNoChefe: number;
  venceuChefe: number;
  demitido: number;
  comunidadeAntesDoChefe: number[];
  perdaPorSemana: number[];
  preparoTotal: number[];
  caixaFinal: number[];
  baralhoFinal: number[];
}
const resumos: Record<string, ResumoAto> = {};
const NOTAS: Record<string, number> = !PARTES.includes('B')
  ? {}
  : existsSync('sim/notas-cartas.json')
    ? JSON.parse(readFileSync('sim/notas-cartas.json', 'utf8'))
    : medirNotas(POOL_RECOMPENSA);
for (const carnavalesco of PARTES.includes('B') ? PORTELA.carnavalescos : []) {
  const r: ResumoAto = { chegouNoChefe: 0, venceuChefe: 0, demitido: 0, comunidadeAntesDoChefe: [], perdaPorSemana: [], preparoTotal: [], caixaFinal: [], baralhoFinal: [] };
  for (let i = 0; i < TEMPORADAS; i++) {
    const bot = criarBot(PARAMS, NOTAS, `bot-${carnavalesco}-${i}`);
    bot.aoOfertar = (cartas) => {
      for (const id of cartas) ofertasPorRaridade[carta(id).raridade] = (ofertasPorRaridade[carta(id).raridade] ?? 0) + 1;
    };
    bot.aoJogar = (id, antes, depois) => {
      const reg = (usoCartas[id] ??= { jogadas: 0, resolvido: 0, energia: 0 });
      reg.jogadas++;
      reg.energia += antes.energia - (depois?.energia ?? antes.energia);
      reg.resolvido += antes.problema - (depois?.problema ?? 0);
    };
    let t = novaTemporada(PORTELA, `ato-${i}`, carnavalesco);
    let passos = 0;
    while (t.status !== 'fimDeAto' && t.status !== 'demitido') {
      if (passos++ > 20000) throw new Error('Ato travado');
      const antes = t.status;
      if (t.status === 'mapa' && proximosNos(t.mapa, t.posicao).some((n) => n.tipo === 'Chefe')) {
        r.chegouNoChefe++;
        r.comunidadeAntesDoChefe.push(t.comunidade / t.comunidadeMax);
      }
      t = bot.passo(t);
      if (antes === 'semana' && t.status !== 'semana') {
        totalSemanas++;
        r.perdaPorSemana.push(t.historico.at(-1)!.comunidadePerdida);
      }
    }
    if (t.status === 'demitido') r.demitido++;
    const ultimo = t.historico.at(-1);
    if (t.status === 'fimDeAto' && ultimo?.resultado === 'vitoria') r.venceuChefe++;
    r.preparoTotal.push(Object.values(t.preparo).reduce((a, b2) => a + b2, 0));
    r.caixaFinal.push(t.caixa);
    r.baralhoFinal.push(t.baralho.length);
  }
  resumos[carnavalesco] = r;
}
const linhasB = Object.entries(resumos).map(
  ([id, r]) =>
    `| ${staff(id).nome} | ${pct(r.chegouNoChefe, TEMPORADAS)} | ${pct(r.venceuChefe, r.chegouNoChefe)} | ${pct(r.demitido, TEMPORADAS)} | ${pct(100 * media(r.comunidadeAntesDoChefe), 100)} | ${media(r.perdaPorSemana).toFixed(1)} | ${media(r.preparoTotal).toFixed(0)} | R$ ${(media(r.caixaFinal) / 1000).toFixed(0)} mil | ${media(r.baralhoFinal).toFixed(1)} |`,
);

const linhasUso = Object.entries(usoCartas)
  .filter(([, u]) => u.jogadas >= 300 && u.resolvido > 0)
  .map(([id, u]) => ({ id, ...u, porJogada: u.resolvido / u.jogadas, porEnergia: u.energia > 0 ? u.resolvido / u.energia : Infinity }))
  .sort((a, b) => b.porJogada - a.porJogada)
  .slice(0, 18)
  .map(
    (u) =>
      `| ${carta(u.id).nome} | ${u.jogadas} | ${u.porJogada.toFixed(1)} | ${(u.energia / u.jogadas).toFixed(2)} | ${Number.isFinite(u.porEnergia) ? u.porEnergia.toFixed(1) : 'custo 0'} |`,
  );

// ---------------------------------------------------------------------------
// C. Impacto de cada carta (baralho inicial + carta vs. baralho inicial)
// ---------------------------------------------------------------------------
function medir(baralho: readonly string[]) {
  const perda: number[] = [];
  const turnos: number[] = [];
  let vit = 0;
  for (let i = 0; i < IMPACTO; i++) {
    const d = DESAFIOS_COMUNS[i % DESAFIOS_COMUNS.length];
    const fim = semanaIsolada(d.id, baralho, `impacto-${i}`);
    totalSemanas++;
    perda.push(fim.comunidadeInicial - fim.comunidade);
    turnos.push(fim.turno);
    if (fim.status === 'vitoria') vit++;
  }
  return { perda: media(perda), turnos: media(turnos), vitoria: vit / IMPACTO };
}
const base = PARTES.includes('C') ? medir(BARALHO) : { perda: 0, turnos: 0, vitoria: 0 };
const impactos = (PARTES.includes('C') ? POOL_RECOMPENSA : []).map((c) => {
  const m = medir([...BARALHO, c.id]);
  return { c, dPerda: m.perda - base.perda, dTurnos: m.turnos - base.turnos, dVit: m.vitoria - base.vitoria };
}).sort((a, b) => a.dPerda - b.dPerda);

const RARIDADES = ['Comum', 'Incomum', 'Rara'] as const;
const porRaridade = RARIDADES.map((r) => {
  const xs = impactos.filter((x) => x.c.raridade === r);
  return { r, n: xs.length, perda: media(xs.map((x) => x.dPerda)), turnos: media(xs.map((x) => x.dTurnos)) };
});
const totalOfertas = Object.values(ofertasPorRaridade).reduce((a, b) => a + b, 0);
const linhasRaridade = porRaridade.map(
  (p) => `| ${p.r} | ${p.n} | ${pct(ofertasPorRaridade[p.r] ?? 0, totalOfertas)} | ${sinal(p.perda, 2)} | ${sinal(p.turnos, 2)} |`,
);
const degrau1 = porRaridade[1].perda - porRaridade[0].perda;
const degrau2 = porRaridade[2].perda - porRaridade[1].perda;

const classificar = (d: number) =>
  Math.abs(d) > 6 ? 'quebrada?' : Math.abs(d) < 0.2 ? 'enchimento?' : d < 0 ? 'ajuda' : 'atrapalha';

const linhasC = impactos.map(
  (x) =>
    `| ${x.c.nome} | ${x.c.raridade} | ${sinal(x.dPerda)} | ${sinal(x.dTurnos, 2)} | ${sinal(100 * x.dVit, 0)} pp | ${classificar(x.dPerda)} |`,
);

// ---------------------------------------------------------------------------
// D. As sinergias conversam? (interação entre cartas)
// ---------------------------------------------------------------------------
// Base pequena (só a identidade da escola) para cada carta pesar mais.
// Efeito de um conjunto = Comunidade perdida com ele menos a da base, nas mesmas sementes.
// Interação de um par = efeito(A+B) − efeito(A) − efeito(B). Negativo = as duas juntas
// fazem mais do que a soma de cada uma sozinha (sinergia). Positivo = atrapalham uma à outra.
const BASE_SINERGIA = [...PORTELA.baralhoIdentidade];
const desafiosSinergia = [...DESAFIOS_COMUNS, ...CRISES];
function perdaMedia(extra: readonly string[]): number {
  const perdas: number[] = [];
  for (let i = 0; i < SINERGIA; i++) {
    const d = desafiosSinergia[i % desafiosSinergia.length];
    const fim = semanaIsolada(d.id, [...BASE_SINERGIA, ...extra], `sinergia-${i}`);
    totalSemanas++;
    perdas.push(fim.comunidadeInicial - fim.comunidade);
  }
  return media(perdas);
}
const FAMILIAS = ['Bateria', 'Canto', 'Axe', 'Barracao'] as const;
const NOME_FAM: Record<(typeof FAMILIAS)[number], string> = { Bateria: 'Bateria (Cadência)', Canto: 'Canto (Empolgação)', Axe: 'Axé', Barracao: 'Barracão (Material)' };
const cartasDaFamilia = (f: string) =>
  POOL_RECOMPENSA.filter((c) => c.tags[0] === f && !c.custoVerba && !REGRAS.cartasFora.has(c.id)).map((c) => c.id);
const FAZ_D = PARTES.includes('D');
const perdaBase = FAZ_D ? perdaMedia([]) : 0;
const efeitoSozinha = new Map<string, number>();
for (const f of FAZ_D ? FAMILIAS : []) for (const id of cartasDaFamilia(f)) efeitoSozinha.set(id, perdaMedia([id]) - perdaBase);

// Pares
const pares: Array<{ a: string; b: string; fa: string; fb: string; inter: number }> = [];
const todas = (FAZ_D ? FAMILIAS : []).flatMap((f) => cartasDaFamilia(f).map((id) => ({ id, f })));
for (let i = 0; i < todas.length; i++)
  for (let j = i + 1; j < todas.length; j++) {
    const A = todas[i];
    const B = todas[j];
    const junto = perdaMedia([A.id, B.id]) - perdaBase;
    pares.push({ a: A.id, b: B.id, fa: A.f, fb: B.f, inter: junto - efeitoSozinha.get(A.id)! - efeitoSozinha.get(B.id)! });
  }
const matriz = FAMILIAS.map((fa) =>
  FAMILIAS.map((fb) => {
    const xs = pares.filter((p) => (p.fa === fa && p.fb === fb) || (p.fa === fb && p.fb === fa)).map((p) => p.inter);
    return media(xs);
  }),
);
const linhasMatriz = FAMILIAS.map((fa, i) => `| ${NOME_FAM[fa]} | ${matriz[i].map((v) => sinal(-v, 2)).join(' | ')} |`);
const ordenados = [...pares].sort((x, y) => x.inter - y.inter);
const linhaPar = (p: (typeof pares)[number]) => `| ${carta(p.a).nome} + ${carta(p.b).nome} | ${sinal(-p.inter, 2)} |`;

// Família inteira junta contra a soma das cartas sozinhas
const linhasFamilia = (FAZ_D ? FAMILIAS : []).map((f) => {
  const ids = cartasDaFamilia(f);
  const conjunto = perdaMedia(ids) - perdaBase;
  const soma = ids.reduce((t2, id) => t2 + efeitoSozinha.get(id)!, 0);
  return `| ${NOME_FAM[f]} | ${ids.length} | ${sinal(conjunto)} | ${sinal(soma)} | ${sinal(-(conjunto - soma))} |`;
});

const relatorio = `# Relatório do simulador

Gerado por \`npm run sim\` em ${new Date().toISOString().slice(0, 10)}. Bot que planeja o turno inteiro (sim/politica.ts), com o patuá da Portela.
Total de semanas simuladas: ${totalSemanas}. Tempo: ${((Date.now() - t0) / 1000).toFixed(1)} s. Comunidade máxima: ${PORTELA.comunidadeMax}.

## A. Cada desafio com o baralho inicial e Comunidade cheia (${SEMANAS_POR_DESAFIO} semanas cada)

| Desafio | Tipo | Problema | Prazo | Vitórias | Derrota por prazo | Turnos | Comunidade perdida (% do máximo) |
| --- | --- | --- | --- | --- | --- | --- | --- |
${linhasA.join('\n')}

## B. Ato 1 inteiro com mapa (${TEMPORADAS} atos por carnavalesco)

Jogado pelo ${NOME_BOT} (sim/politica.ts; pesos em sim/pesos-treinados.json quando existem).

| Carnavalesco | Chegou à final | Venceu a final (de quem chegou) | Demitido no caminho | Comunidade antes da final | Comunidade perdida por semana | Preparo total | Caixa no fim | Cartas no baralho |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${linhasB.join('\n')}

### Quanto cada carta resolve quando é jogada (dentro do ato, com Axé, Cadência e Material)

Cartas jogadas pelo menos 300 vezes, ordenadas por Resolução média por jogada. Versão das regras: ${VARIANTE}.

| Carta | Jogadas | Resolve por jogada | Energia por jogada | Resolve por energia |
| --- | --- | --- | --- | --- |
${linhasUso.join('\n')}

## C. Impacto de cada carta no baralho inicial

Cada carta somada ao baralho inicial, ${IMPACTO} semanas comuns, mesmas sementes da linha de base
(linha de base: ${base.perda.toFixed(1)} de Comunidade perdida e ${base.turnos.toFixed(2)} turnos por semana, ${pct(base.vitoria * 100, 100)} de vitórias).
Régua da análise do StS2: entre os 10% piores e os 10% melhores, de −1,1 a +0,7 de HP por luta; uma rara forte mexe de 1 a 3.
Negativo em Comunidade é bom (perde menos).

### Por raridade

| Raridade | Cartas | Parcela das ofertas no ato | Δ Comunidade perdida (média) | Δ Turnos (média) |
| --- | --- | --- | --- | --- |
${linhasRaridade.join('\n')}

Régua do StS2: ofertas perto de 50/35/15, ordem comum < incomum ≪ rara, e o degrau incomum→rara perto do dobro do degrau comum→incomum.
Aqui: degrau comum→incomum ${sinal(-degrau1, 2)}, degrau incomum→rara ${sinal(-degrau2, 2)} de Comunidade poupada por semana.

### Carta a carta

| Carta | Raridade | Δ Comunidade perdida | Δ Turnos | Δ Vitórias | Leitura |
| --- | --- | --- | --- | --- | --- |
${linhasC.join('\n')}

## D. As sinergias conversam?

Base: só as ${BASE_SINERGIA.length} cartas de identidade da Portela, ${SINERGIA} semanas (comuns e crises) por medida, mesmas sementes.
Sinergia = quanto de Comunidade a combinação poupa **além** da soma do que cada carta poupa sozinha.
Positivo = as cartas se ajudam. Perto de zero = só somam. Negativo = atrapalham uma à outra.
O bot joga uma carta de cada vez sem planejar o turno inteiro, então ele subestima combos que pedem preparo (como juntar Material antes do Riscado).

### Sinergia média entre famílias (Comunidade poupada por semana)

| | ${FAMILIAS.map((f) => NOME_FAM[f]).join(' | ')} |
| --- | ${FAMILIAS.map(() => '---').join(' | ')} |
${linhasMatriz.join('\n')}

A diagonal mede se a família conversa com ela mesma. Fora da diagonal, se as famílias se misturam bem.

### A família inteira junta contra a soma das cartas sozinhas

| Família | Cartas | Efeito do conjunto | Soma das cartas sozinhas | Sinergia |
| --- | --- | --- | --- | --- |
${linhasFamilia.join('\n')}

Os efeitos são em Comunidade perdida (negativo = perde menos). Sinergia positiva = o conjunto faz mais do que a soma.

### Os 8 pares que mais se ajudam

| Par | Sinergia |
| --- | --- |
${ordenados.slice(0, 8).map(linhaPar).join('\n')}

### Os 5 pares que mais se atrapalham

| Par | Sinergia |
| --- | --- |
${ordenados.slice(-5).reverse().map(linhaPar).join('\n')}
`;

if (PARTES === 'ABCD') writeFileSync(new URL('./relatorio.md', import.meta.url), relatorio);
console.log(relatorio);
