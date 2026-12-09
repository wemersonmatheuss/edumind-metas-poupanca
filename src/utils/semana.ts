const MILISSEGUNDOS_POR_DIA = 24 * 60 * 60 * 1000;

// 01/01/1970 (o "dia zero" do JavaScript) foi uma quinta-feira.
// Somando 3 dias, a contagem passa a virar de semana na segunda-feira.
const AJUSTE_PARA_SEGUNDA = 3;

/**
 * Devolve o número da semana (de segunda a domingo) em que a data cai.
 * Semanas seguidas têm números seguidos: se uma data está na semana 2966,
 * qualquer data da semana seguinte está na 2967, mesmo na virada do ano.
 *
 * Recebe uma data válida no formato AAAA-MM-DD.
 */
export function numeroDaSemana(data: string): number {
  // Date.parse lê "AAAA-MM-DD" como meia-noite em UTC, então o fuso do computador não interfere.
  // (Já getDay() usaria o fuso local: no Brasil, domingo 08/11 viraria sábado 07/11.)
  const diasDesde1970 = Math.floor(Date.parse(data) / MILISSEGUNDOS_POR_DIA);

  return Math.floor((diasDesde1970 + AJUSTE_PARA_SEGUNDA) / 7);
}
