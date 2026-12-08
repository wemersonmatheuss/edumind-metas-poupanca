import { readFile } from "node:fs/promises";
import { validarDados, type ResultadoValidacao } from "./validarDados.js";

/** Lê o arquivo JSON do disco e devolve os dados já validados. */
export async function carregarDados(caminhoArquivo: string): Promise<ResultadoValidacao> {
  let conteudo: string;
  try {
    conteudo = await readFile(caminhoArquivo, "utf-8");
  } catch {
    throw new Error(`Não foi possível ler o arquivo "${caminhoArquivo}".`);
  }

  let bruto: unknown;
  try {
    bruto = JSON.parse(conteudo);
  } catch {
    throw new Error(`O arquivo "${caminhoArquivo}" não contém um JSON válido.`);
  }

  return validarDados(bruto);
}
