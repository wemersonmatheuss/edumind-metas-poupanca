// Tipos do resultado gerado pelo módulo (JSON de saída).

export type Conquista = "Primeiro passo" | "Constância" | "Meio caminho";

/** Resultado calculado para um estudante (um item do JSON de saída). */
export interface ResultadoEstudante {
  estudanteId: string;
  /** null quando o estudante tem movimentações, mas nenhuma meta cadastrada. */
  meta: { descricao: string; valorMeta: number } | null;
  /** Depósitos menos retiradas, em reais. Pode ser negativo. */
  saldo: number;
  /** Soma dos depósitos de cada categoria, em reais. */
  depositosPorCategoria: Record<string, number>;
  /** Percentual da meta atingido (ex.: 57.5 = 57,5%). null quando não há meta. */
  percentualMeta: number | null;
  conquistas: Conquista[];
  /** Situações fora do esperado encontradas nos dados deste estudante. */
  avisos: string[];
}
