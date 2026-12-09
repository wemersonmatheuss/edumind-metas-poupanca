import { calcularDepositosPorCategoria } from "../calculos/calcularDepositosPorCategoria.js";
import { calcularPercentualMeta } from "../calculos/calcularPercentualMeta.js";
import { calcularSaldo } from "../calculos/calcularSaldo.js";
import { listarConquistas } from "../conquistas/listarConquistas.js";
import type { ResultadoEstudante } from "../types/resultado.js";
import type { DadosDoEstudante } from "./agruparPorEstudante.js";
import { listarAvisos } from "./listarAvisos.js";

/** Aplica os cálculos e as conquistas aos dados de um estudante e monta o item do relatório. */
export function montarResultadoEstudante(estudante: DadosDoEstudante): ResultadoEstudante {
  const { estudanteId, meta, movimentacoes } = estudante;
  const valorMeta = meta?.valorMeta ?? null;
  const saldo = calcularSaldo(movimentacoes);

  return {
    estudanteId,
    meta: meta ? { descricao: meta.descricao, valorMeta: meta.valorMeta } : null,
    saldo,
    depositosPorCategoria: calcularDepositosPorCategoria(movimentacoes),
    percentualMeta: valorMeta === null ? null : calcularPercentualMeta(saldo, valorMeta),
    conquistas: listarConquistas(movimentacoes, saldo, valorMeta),
    avisos: listarAvisos(estudante, saldo),
  };
}
