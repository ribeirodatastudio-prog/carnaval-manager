import type { ArquetipoCarta, CartaDef, Efeito, Raridade, Tag, TipoCarta } from '../engine/tipos';
import { textoCarta } from './texto';

/**
 * Cartas novas por arquétipo. Cada uma parte de uma carta do StS2 (campo `ref`), ajustada para:
 * - Comunidade 50–55 em vez de ~80 de PV: perder Comunidade custa ~0,7 do PV equivalente;
 * - prazo de 4 a 7 turnos: escala lenta (Poderes caros) vale menos, efeito imediato vale mais.
 */
interface Nova {
  id: string;
  nome: string;
  ref: string;
  tipo: TipoCarta;
  raridade: Raridade;
  custo: number;
  tags: Tag[];
  efeitos: Efeito[];
  /** Efeitos da versão +; custo+ se a melhoria baixa o custo. */
  mais?: Efeito[];
  custoMais?: number;
  exaure?: boolean;
  custoVerba?: number;
  custoX?: boolean;
}

function montar(arquetipo: ArquetipoCarta, n: Nova): CartaDef {
  const poder = n.tipo === 'Poder';
  return {
    id: n.id,
    nome: n.nome,
    tipo: n.tipo,
    raridade: n.raridade,
    custo: n.custo,
    custoVerba: n.custoVerba,
    tags: n.tags,
    efeitos: n.efeitos,
    arquetipo,
    exaure: n.exaure,
    custoX: n.custoX,
    origem: `Recompensa (ref. StS2: ${n.ref})`,
    texto: (n.custoX ? 'X vezes: ' : '') + textoCarta(n.efeitos, { exaure: n.exaure, custoVerba: n.custoVerba, poder }),
    melhoria:
      n.mais || n.custoMais !== undefined || n.custoX
        ? {
            custo: n.custoMais,
            efeitos: n.mais,
            xBonus: n.custoX && !n.mais ? 1 : undefined,
            texto:
              (n.custoX ? (n.mais ? 'X vezes: ' : 'X+1 vezes: ') : '') +
              textoCarta(n.mais ?? n.efeitos, { exaure: n.exaure, custoVerba: n.custoVerba, poder }),
          }
        : undefined,
  };
}

// ---------------------------------------------------------------------------
// Raiz (Ironclad): Axé como Força, Comunidade como PV para pagar, Exaurir, Proteção pesada.
// ---------------------------------------------------------------------------
const RAIZ: Nova[] = [
  // Comuns
  { id: 'batuque-dobrado', nome: 'Batuque Dobrado', ref: 'Twin Strike', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 4, vezes: 2 }], mais: [{ k: 'resolver', valor: 6, vezes: 2 }] },
  { id: 'corpo-fechado', nome: 'Corpo Fechado', ref: 'Shrug It Off', tipo: 'Habilidade', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'protecao', valor: 7 }, { k: 'comprar', n: 1 }], mais: [{ k: 'protecao', valor: 10 }, { k: 'comprar', n: 1 }] },
  { id: 'pisada-firme', nome: 'Pisada Firme', ref: 'Body Slam', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'resolverPorProtecao', fator: 1 }], custoMais: 0 },
  { id: 'firma-o-pe', nome: 'Firma o Pé', ref: 'True Grit', tipo: 'Habilidade', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'protecao', valor: 7 }, { k: 'exaurirAleatoria', n: 1 }], mais: [{ k: 'protecao', valor: 10 }, { k: 'exaurirAleatoria', n: 1 }] },
  { id: 'sangue-na-avenida', nome: 'Sangue na Avenida', ref: 'Bloodletting', tipo: 'Habilidade', raridade: 'Comum', custo: 0, tags: ['Axe'],
    efeitos: [{ k: 'comunidade', n: -2 }, { k: 'energia', n: 2 }], mais: [{ k: 'comunidade', n: -2 }, { k: 'energia', n: 3 }] },
  { id: 'pancada-no-couro', nome: 'Pancada no Couro', ref: 'Pommel Strike', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 7 }, { k: 'comprar', n: 1 }], mais: [{ k: 'resolver', valor: 9 }, { k: 'comprar', n: 2 }] },
  { id: 'chuva-de-petalas', nome: 'Chuva de Pétalas', ref: 'Sword Boomerang', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 2, vezes: 3 }], mais: [{ k: 'resolver', valor: 2, vezes: 4 }] },
  { id: 'grito-do-morro', nome: 'Grito do Morro', ref: 'Headbutt', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 9 }], mais: [{ k: 'resolver', valor: 12 }] },

  { id: 'ponto-de-ogum', nome: 'Ponto de Ogum', ref: 'Setup Strike', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 7 }, { k: 'axeTurno', n: 2 }], mais: [{ k: 'resolver', valor: 9 }, { k: 'axeTurno', n: 3 }] },
  { id: 'encontrao', nome: 'Encontrão', ref: 'Clothesline', tipo: 'Acao', raridade: 'Comum', custo: 2, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 12 }, { k: 'fraqueza', n: 2 }], mais: [{ k: 'resolver', valor: 14 }, { k: 'fraqueza', n: 3 }] },
  { id: 'trovao-do-surdo', nome: 'Trovão do Surdo', ref: 'Thunderclap', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 4 }, { k: 'vulneravel', n: 1 }], mais: [{ k: 'resolver', valor: 7 }, { k: 'vulneravel', n: 1 }] },

  // Incomuns
  { id: 'rasteira', nome: 'Rasteira', ref: 'Uppercut', tipo: 'Acao', raridade: 'Incomum', custo: 2, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 13 }, { k: 'fraqueza', n: 1 }, { k: 'vulneravel', n: 1 }],
    mais: [{ k: 'resolver', valor: 13 }, { k: 'fraqueza', n: 2 }, { k: 'vulneravel', n: 2 }] },
  { id: 'couro-grosso', nome: 'Couro Grosso', ref: 'Feel No Pain', tipo: 'Poder', raridade: 'Incomum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'aoExaurir', protecao: 3 }], mais: [{ k: 'aoExaurir', protecao: 4 }] },
  { id: 'roda-de-saida', nome: 'Roda de Saída', ref: 'Dark Embrace', tipo: 'Poder', raridade: 'Incomum', custo: 2, tags: ['Axe'],
    efeitos: [{ k: 'aoExaurir', compra: 1 }], custoMais: 1 },
  { id: 'dor-que-vira-forca', nome: 'Dor que Vira Força', ref: 'Rupture', tipo: 'Poder', raridade: 'Incomum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'aoPerderComunidade', axe: 1 }], mais: [{ k: 'aoPerderComunidade', axe: 2 }] },
  { id: 'despacho', nome: 'Despacho', ref: 'Burning Pact', tipo: 'Habilidade', raridade: 'Incomum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'exaurirAleatoria', n: 1 }, { k: 'comprar', n: 2 }], mais: [{ k: 'exaurirAleatoria', n: 1 }, { k: 'comprar', n: 3 }] },
  { id: 'muralha-da-velha-guarda', nome: 'Muralha da Velha Guarda', ref: 'Entrench', tipo: 'Habilidade', raridade: 'Incomum', custo: 2, tags: ['Axe'],
    efeitos: [{ k: 'multiplicarProtecao', fator: 2 }], custoMais: 1 },
  { id: 'sangue-bom', nome: 'Sangue Bom', ref: 'Hemokinesis', tipo: 'Acao', raridade: 'Incomum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'comunidade', n: -2 }, { k: 'resolver', valor: 13 }], mais: [{ k: 'comunidade', n: -2 }, { k: 'resolver', valor: 18 }] },
  { id: 'redemoinho-de-saia', nome: 'Redemoinho de Saia', ref: 'Whirlwind', tipo: 'Acao', raridade: 'Incomum', custo: 0, custoX: true, tags: ['Axe'],
    efeitos: [{ k: 'resolver', valor: 5 }] },
  { id: 'atabaque-de-terreiro', nome: 'Atabaque de Terreiro', ref: 'Inflame', tipo: 'Poder', raridade: 'Incomum', custo: 1, tags: ['Axe'],
    efeitos: [{ k: 'axe', n: 2 }], mais: [{ k: 'axe', n: 3 }] },

  // Raras
  { id: 'barricada-da-comunidade', nome: 'Barricada da Comunidade', ref: 'Barricade', tipo: 'Poder', raridade: 'Rara', custo: 3, tags: ['Axe'],
    efeitos: [{ k: 'manterProtecao' }], custoMais: 2 },
  { id: 'gira-de-axe', nome: 'Gira de Axé', ref: 'Limit Break', tipo: 'Habilidade', raridade: 'Rara', custo: 1, tags: ['Axe'], exaure: true,
    efeitos: [{ k: 'multiplicarAxe', fator: 2 }], mais: [{ k: 'multiplicarAxe', fator: 2 }, { k: 'axe', n: 1 }] },
  { id: 'fecha-o-corpo', nome: 'Fecha o Corpo', ref: 'Impervious', tipo: 'Habilidade', raridade: 'Rara', custo: 2, tags: ['Axe'], exaure: true,
    efeitos: [{ k: 'protecao', valor: 26 }], mais: [{ k: 'protecao', valor: 34 }] },
];

// ---------------------------------------------------------------------------
// Luxo (Regent): Material é a Forja e alimenta o Riscado (a Espada Soberana); Verba faz o papel das Estrelas.
// ---------------------------------------------------------------------------
const LUXO: Nova[] = [
  // Comuns
  { id: 'pedraria', nome: 'Pedraria', ref: 'Refine Blade', tipo: 'Habilidade', raridade: 'Comum', custo: 1, tags: ['Barracao'],
    efeitos: [{ k: 'material', n: 6 }], mais: [{ k: 'material', n: 9 }] },
  { id: 'brilho-do-carro', nome: 'Brilho do Carro', ref: 'Forge Strike (Regent)', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Barracao'],
    efeitos: [{ k: 'resolver', valor: 5 }, { k: 'material', n: 3 }], mais: [{ k: 'resolver', valor: 7 }, { k: 'material', n: 4 }] },
  { id: 'camarote-patrocinado', nome: 'Camarote Patrocinado', ref: 'Venerate', tipo: 'Habilidade', raridade: 'Comum', custo: 1, tags: ['Verba'],
    efeitos: [{ k: 'caixa', reais: 30000 }, { k: 'comprar', n: 1 }], mais: [{ k: 'caixa', reais: 45000 }, { k: 'comprar', n: 1 }] },
  { id: 'ostentacao', nome: 'Ostentação', ref: 'Falling Star', tipo: 'Acao', raridade: 'Comum', custo: 1, tags: ['Verba'],
    efeitos: [{ k: 'resolver', valor: 7 }, { k: 'se', cond: { k: 'caixaMinimo', reais: 250000 }, entao: [{ k: 'resolver', valor: 6 }] }],
    mais: [{ k: 'resolver', valor: 9 }, { k: 'se', cond: { k: 'caixaMinimo', reais: 250000 }, entao: [{ k: 'resolver', valor: 8 }] }] },

  // Incomuns
  { id: 'ensaio-tecnico', nome: 'Ensaio Técnico', ref: 'Spoils of Battle', tipo: 'Habilidade', raridade: 'Incomum', custo: 1, tags: ['Barracao'],
    efeitos: [{ k: 'material', n: 5 }, { k: 'comprar', n: 2 }], mais: [{ k: 'material', n: 7 }, { k: 'comprar', n: 2 }] },
  { id: 'carro-alegorico', nome: 'Carro Alegórico', ref: 'Bulwark', tipo: 'Habilidade', raridade: 'Incomum', custo: 2, tags: ['Barracao'],
    efeitos: [{ k: 'protecao', valor: 12 }, { k: 'material', n: 8 }], mais: [{ k: 'protecao', valor: 15 }, { k: 'material', n: 10 }] },
  { id: 'comissao-contratada', nome: 'Comissão Contratada', ref: 'Gamma Blast', tipo: 'Acao', raridade: 'Incomum', custo: 0, custoVerba: 50000, tags: ['Verba'],
    efeitos: [{ k: 'resolver', valor: 7, vezes: 2 }], mais: [{ k: 'resolver', valor: 9, vezes: 2 }] },
  { id: 'verba-da-prefeitura', nome: 'Verba da Prefeitura', ref: 'Alignment', tipo: 'Habilidade', raridade: 'Incomum', custo: 0, custoVerba: 60000, tags: ['Verba'],
    efeitos: [{ k: 'energia', n: 2 }, { k: 'comprar', n: 2 }], mais: [{ k: 'energia', n: 3 }, { k: 'comprar', n: 2 }] },

  { id: 'leilao-de-fantasias', nome: 'Leilão de Fantasias', ref: 'custo X do StS (Malaise, Skewer)', tipo: 'Habilidade', raridade: 'Incomum', custo: 0, custoX: true, tags: ['Barracao'],
    efeitos: [{ k: 'material', n: 5 }] },

  // Raras
  { id: 'investidor-anjo', nome: 'Investidor Anjo', ref: 'Royalties', tipo: 'Poder', raridade: 'Rara', custo: 1, tags: ['Verba'],
    efeitos: [{ k: 'porTurno', recurso: 'caixa', n: 15000 }, { k: 'caixa', reais: 15000 }], custoMais: 0 },
  { id: 'joia-da-coroa', nome: 'Joia da Coroa', ref: 'Conqueror', tipo: 'Habilidade', raridade: 'Rara', custo: 1, tags: ['Barracao'], exaure: true,
    efeitos: [{ k: 'multiplicarMaterial', fator: 2 }], custoMais: 0 },
  { id: 'desfile-milionario', nome: 'Desfile Milionário', ref: 'Bombardment', tipo: 'Acao', raridade: 'Rara', custo: 0, custoVerba: 100000, tags: ['Verba'], exaure: true,
    efeitos: [{ k: 'resolver', valor: 30 }], mais: [{ k: 'resolver', valor: 40 }] },
];

// ---------------------------------------------------------------------------
// Neutras (incolores do StS): só nos Fornecedores.
// ---------------------------------------------------------------------------
const NEUTRAS: Nova[] = [
  { id: 'preparo-fisico', nome: 'Preparo Físico', ref: 'Footwork', tipo: 'Poder', raridade: 'Incomum', custo: 1, tags: ['Harmonia'],
    efeitos: [{ k: 'firmeza', n: 2 }], mais: [{ k: 'firmeza', n: 3 }] },
];

export const CARTAS_ARQUETIPOS: CartaDef[] = [
  ...RAIZ.map((c) => montar('Raiz', c)),
  ...LUXO.map((c) => montar('Luxo', c)),
  ...NEUTRAS.map((c) => montar('Neutra', c)),
];
