import type { Movimentacao } from "../../src/types/entrada.js";

let contador = 0;

/** Cria uma movimentação de teste. Só é preciso informar os campos que importam para o teste. */
export function criarMovimentacao(campos: Partial<Movimentacao> = {}): Movimentacao {
  contador += 1;
  return {
    id: `T${contador}`,
    estudanteId: "E01",
    data: "2026-11-02",
    tipo: "deposito",
    categoria: "mesada",
    valor: 10,
    ...campos,
  };
}
