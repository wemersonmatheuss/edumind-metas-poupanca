import { describe, expect, it } from "vitest";
import { conquistouConstancia } from "../../src/conquistas/conquistouConstancia.js";
import { criarMovimentacao } from "../helpers/criarMovimentacao.js";

describe("conquista Constância", () => {
  it("é obtida com depósitos em 3 semanas seguidas", () => {
    const movimentacoes = [
      criarMovimentacao({ data: "2026-11-02" }), // semana de 02/11 a 08/11
      criarMovimentacao({ data: "2026-11-10" }), // semana de 09/11 a 15/11
      criarMovimentacao({ data: "2026-11-17" }), // semana de 16/11 a 22/11
    ];
    expect(conquistouConstancia(movimentacoes)).toBe(true);
  });

  it("caso de borda: semanas não seguidas não contam", () => {
    const movimentacoes = [
      criarMovimentacao({ data: "2026-11-03" }), // semana de 02/11 a 08/11
      // nenhum depósito na semana de 09/11 a 15/11
      criarMovimentacao({ data: "2026-11-18" }), // semana de 16/11 a 22/11
      criarMovimentacao({ data: "2026-11-26" }), // semana de 23/11 a 29/11
    ];
    expect(conquistouConstancia(movimentacoes)).toBe(false);
  });
});
