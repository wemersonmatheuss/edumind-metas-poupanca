import { describe, expect, it } from "vitest";
import { conquistouPrimeiroPasso } from "../../src/conquistas/conquistouPrimeiroPasso.js";
import { criarMovimentacao } from "../helpers/criarMovimentacao.js";

describe("conquista Primeiro passo", () => {
  it("é obtida com pelo menos 1 depósito", () => {
    expect(conquistouPrimeiroPasso([criarMovimentacao({ tipo: "deposito" })])).toBe(true);
  });

  it("caso de borda: estudante sem movimentações não obtém", () => {
    expect(conquistouPrimeiroPasso([])).toBe(false);
  });
});
