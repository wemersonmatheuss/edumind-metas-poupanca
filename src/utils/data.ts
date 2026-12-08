const FORMATO_DATA = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Verifica se o texto é uma data real no formato AAAA-MM-DD.
 * Rejeita formatos diferentes e datas inexistentes, como 2026-02-30.
 */
export function dataValida(texto: string): boolean {
  const partes = FORMATO_DATA.exec(texto);
  if (!partes) return false;

  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);

  // Date.UTC "corrige" datas inválidas (30/02 vira 02/03). Se a data mudar, ela não existia.
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  return (
    data.getUTCFullYear() === ano &&
    data.getUTCMonth() === mes - 1 &&
    data.getUTCDate() === dia
  );
}
