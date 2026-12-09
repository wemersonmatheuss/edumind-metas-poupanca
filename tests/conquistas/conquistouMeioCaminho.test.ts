import { describe, expect, it } from "vitest";
import { conquistouMeioCaminho } from "../../src/conquistas/conquistouMeioCaminho.js";

describe("conquista Meio caminho", () => {
  it("é obtida com saldo de pelo menos 50% da meta", () => {
    expect(conquistouMeioCaminho(115, 200)).toBe(true); // 57,5%
  });

  it("caso de borda: retiradas maiores que os depósitos (saldo negativo) não obtêm", () => {
    expect(conquistouMeioCaminho(-17.5, 180)).toBe(false);
  });
});
