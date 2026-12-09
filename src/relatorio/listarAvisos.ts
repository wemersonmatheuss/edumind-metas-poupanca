import type { DadosDoEstudante } from "./agruparPorEstudante.js";

/**
 * Aponta situações do estudante que merecem atenção de quem lê o relatório.
 * Os avisos não mudam nenhum cálculo: só explicam resultados que poderiam parecer estranhos.
 */
export function listarAvisos(estudante: DadosDoEstudante, saldo: number): string[] {
  const avisos: string[] = [];

  if (estudante.meta === null) {
    avisos.push("Estudante sem meta cadastrada: percentual e conquista Meio caminho não se aplicam.");
  }
  if (estudante.movimentacoes.length === 0) {
    avisos.push("Estudante sem movimentações.");
  }
  if (saldo < 0) {
    avisos.push("Saldo negativo: as retiradas superam os depósitos.");
  }

  return avisos;
}
