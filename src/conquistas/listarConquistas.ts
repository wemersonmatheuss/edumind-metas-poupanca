import type { Movimentacao } from "../types/entrada.js";
import type { Conquista } from "../types/resultado.js";
import { conquistouConstancia } from "./conquistouConstancia.js";
import { conquistouMeioCaminho } from "./conquistouMeioCaminho.js";
import { conquistouPrimeiroPasso } from "./conquistouPrimeiroPasso.js";

/**
 * Aplica as três regras e devolve a lista de conquistas obtidas pelo estudante,
 * sempre na mesma ordem: Primeiro passo, Constância, Meio caminho.
 */
export function listarConquistas(
  movimentacoes: Movimentacao[],
  saldo: number,
  valorMeta: number | null,
): Conquista[] {
  const conquistas: Conquista[] = [];

  if (conquistouPrimeiroPasso(movimentacoes)) conquistas.push("Primeiro passo");
  if (conquistouConstancia(movimentacoes)) conquistas.push("Constância");
  if (conquistouMeioCaminho(saldo, valorMeta)) conquistas.push("Meio caminho");

  return conquistas;
}
