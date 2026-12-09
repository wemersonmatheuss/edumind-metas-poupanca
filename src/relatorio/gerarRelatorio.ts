import type { DadosEntrada } from "../types/entrada.js";
import type { ResultadoEstudante } from "../types/resultado.js";
import { agruparPorEstudante } from "./agruparPorEstudante.js";
import { montarResultadoEstudante } from "./montarResultadoEstudante.js";

/** Gera o resultado de todos os estudantes, um item por estudante, ordenado pelo estudanteId. */
export function gerarRelatorio(dados: DadosEntrada): ResultadoEstudante[] {
  return agruparPorEstudante(dados).map(montarResultadoEstudante);
}
