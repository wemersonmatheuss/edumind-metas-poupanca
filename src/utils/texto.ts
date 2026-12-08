/**
 * Deixa um texto pronto para comparação: tira espaços das pontas, passa para minúsculas
 * e remove acentos. Ex.: "  Depósito " -> "deposito".
 */
export function normalizarTexto(texto: string): string {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD") // separa a letra do acento: "ó" vira "o" + "◌́"
    .replace(/\p{Diacritic}/gu, ""); // remove os acentos que sobraram separados
}
