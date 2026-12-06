/**
 * Chaves de regra para experimentos de design (o simulador troca antes de rodar).
 * O jogo publicado usa sempre os valores padrão.
 */
export const REGRAS = {
  /** Empolgação cai 1 depois de resolver no fim do turno (como o veneno). */
  empolgacaoCai: true,
  /** Cartas fora das recompensas e da loja nesta versão das regras (vazio = todas valem). */
  cartasFora: new Set<string>(),
};
