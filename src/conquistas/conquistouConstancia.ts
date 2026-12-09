import type { Movimentacao } from "../types/entrada.js";
import { numeroDaSemana } from "../utils/semana.js";

const SEMANAS_SEGUIDAS_EXIGIDAS = 3;

/**
 * Conquista "Constância": o estudante fez depósitos em 3 semanas seguidas
 * (semanas de segunda a domingo). Recebe somente as movimentações de um estudante.
 * - Vários depósitos na mesma semana contam como 1 semana.
 * - Retiradas não contam.
 * - A ordem das movimentações no arquivo não importa.
 */
export function conquistouConstancia(movimentacoes: Movimentacao[]): boolean {
  // 1. Descobre em quais semanas houve depósito. O Set elimina semanas repetidas.
  const semanasComDeposito = new Set<number>();
  for (const movimentacao of movimentacoes) {
    if (movimentacao.tipo === "deposito") {
      semanasComDeposito.add(numeroDaSemana(movimentacao.data));
    }
  }

  // 2. Coloca as semanas em ordem crescente.
  const semanasOrdenadas = [...semanasComDeposito].sort((a, b) => a - b);

  // 3. Percorre contando quantas semanas seguidas aparecem.
  let sequenciaAtual = 0;
  let semanaAnterior: number | null = null;

  for (const semana of semanasOrdenadas) {
    const continuaSequencia = semanaAnterior !== null && semana === semanaAnterior + 1;

    if (continuaSequencia) {
      sequenciaAtual += 1; // continua a sequência
    } else {
      sequenciaAtual = 1; // houve um buraco (ou é a primeira semana): recomeça a contagem
    }

    if (sequenciaAtual >= SEMANAS_SEGUIDAS_EXIGIDAS) return true;
    semanaAnterior = semana;
  }

  return false;
}
