// Os cálculos com dinheiro são feitos em centavos (números inteiros).
// Somar valores decimais em ponto flutuante gera erros: 0.1 + 0.2 === 0.30000000000000004.
// Com centavos, 10 + 20 === 30, sempre exato.

/** Converte reais para centavos. Ex.: 12.5 -> 1250. */
export function paraCentavos(reais: number): number {
  return Math.round(reais * 100);
}

/** Converte centavos para reais. Ex.: 1250 -> 12.5. */
export function paraReais(centavos: number): number {
  return centavos / 100;
}
