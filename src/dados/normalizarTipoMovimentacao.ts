import type { TipoMovimentacao } from "../types/entrada.js";
import { normalizarTexto } from "../utils/texto.js";

const TIPOS_VALIDOS: readonly TipoMovimentacao[] = ["deposito", "retirada"];

/**
 * Converte o tipo vindo do arquivo para um dos valores internos.
 * Aceita variações de acento, maiúsculas e espaços: "Depósito", "RETIRADA", " deposito ".
 * Retorna null quando o valor não é um tipo conhecido.
 */
export function normalizarTipoMovimentacao(valor: unknown): TipoMovimentacao | null {
  if (typeof valor !== "string") return null;

  const normalizado = normalizarTexto(valor);
  return TIPOS_VALIDOS.find((tipo) => tipo === normalizado) ?? null;
}
