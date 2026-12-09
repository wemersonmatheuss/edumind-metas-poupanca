import { paraCentavos } from "../utils/dinheiro.js";

/**
 * Percentual da meta atingido pelo saldo, com até 2 casas decimais.
 * Ex.: saldo 115 e meta 200 -> 57.5 (57,5%).
 * - As casas extras são cortadas, não arredondadas: 49,995% vira 49,99%, e não 50%.
 *   Assim o percentual nunca mostra mais progresso do que o real e bate com a conquista "Meio caminho".
 * - Saldo negativo resulta em 0: não existe "progresso negativo" em direção à meta.
 * - Saldo acima da meta resulta em mais de 100 (ex.: 150), mostrando que a meta foi superada.
 */
export function calcularPercentualMeta(saldo: number, valorMeta: number): number {
  const saldoEmCentavos = paraCentavos(saldo);
  const metaEmCentavos = paraCentavos(valorMeta);

  if (saldoEmCentavos <= 0) return 0;

  // Multiplica por 10000 (100% x 100 para guardar 2 casas), corta o resto e divide por 100.
  return Math.floor((saldoEmCentavos * 10000) / metaEmCentavos) / 100;
}
