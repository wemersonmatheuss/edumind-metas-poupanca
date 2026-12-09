import type { Movimentacao } from "../types/entrada.js";

/**
 * Conquista "Primeiro passo": o estudante fez pelo menos 1 depósito.
 * Retiradas não contam. Recebe somente as movimentações de um estudante.
 */
export function conquistouPrimeiroPasso(movimentacoes: Movimentacao[]): boolean {
  return movimentacoes.some((movimentacao) => movimentacao.tipo === "deposito");
}
