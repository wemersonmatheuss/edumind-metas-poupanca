import type { Movimentacao } from "../types/entrada.js";
import { paraCentavos, paraReais } from "../utils/dinheiro.js";

/**
 * Saldo poupado: soma dos depósitos menos soma das retiradas, em reais.
 * Pode ser negativo quando as retiradas superam os depósitos.
 * Recebe somente as movimentações de um estudante.
 */
export function calcularSaldo(movimentacoes: Movimentacao[]): number {
  const saldoEmCentavos = movimentacoes.reduce((total, movimentacao) => {
    const valor = paraCentavos(movimentacao.valor);
    return movimentacao.tipo === "deposito" ? total + valor : total - valor;
  }, 0);

  return paraReais(saldoEmCentavos);
}
