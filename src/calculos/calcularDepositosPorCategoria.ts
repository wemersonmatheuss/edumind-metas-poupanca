import type { Movimentacao } from "../types/entrada.js";
import { paraCentavos, paraReais } from "../utils/dinheiro.js";

/**
 * Soma os depósitos de cada categoria, em reais. Retiradas não entram.
 * Ex.: { mesada: 50, trabalho: 25 }.
 * Recebe somente as movimentações de um estudante.
 */
export function calcularDepositosPorCategoria(movimentacoes: Movimentacao[]): Record<string, number> {
  const centavosPorCategoria = new Map<string, number>();

  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo !== "deposito") continue;

    const acumulado = centavosPorCategoria.get(movimentacao.categoria) ?? 0;
    centavosPorCategoria.set(movimentacao.categoria, acumulado + paraCentavos(movimentacao.valor));
  }

  const resultado: Record<string, number> = {};
  for (const [categoria, centavos] of centavosPorCategoria) {
    resultado[categoria] = paraReais(centavos);
  }
  return resultado;
}
