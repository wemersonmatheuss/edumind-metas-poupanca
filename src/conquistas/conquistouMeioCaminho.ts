import { paraCentavos } from "../utils/dinheiro.js";

/**
 * Conquista "Meio caminho": o saldo poupado chegou a pelo menos 50% da meta.
 * - Usa o saldo final (depois de todas as movimentações).
 * - Exatamente 50% já conta ("pelo menos").
 * - Sem meta (valorMeta null), não há como atingir metade dela: retorna false.
 */
export function conquistouMeioCaminho(saldo: number, valorMeta: number | null): boolean {
  if (valorMeta === null) return false;

  // Em centavos e sem divisão: "saldo >= metade da meta" é o mesmo que "saldo x 2 >= meta".
  return paraCentavos(saldo) * 2 >= paraCentavos(valorMeta);
}
