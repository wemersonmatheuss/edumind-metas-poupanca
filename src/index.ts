import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { carregarDados } from "./dados/carregarDados.js";
import { gerarRelatorio } from "./relatorio/gerarRelatorio.js";

const ARQUIVO_ENTRADA_PADRAO = "data/metas_poupanca.json";
const ARQUIVO_SAIDA = "saida/resultado.json";

/**
 * Ponto de entrada do programa (npm start).
 * Lê o arquivo de entrada, gera o resultado de cada estudante,
 * imprime o JSON no terminal e salva em saida/resultado.json.
 * Outro arquivo de entrada pode ser informado: npm start -- caminho/do/arquivo.json
 */
async function executar(): Promise<void> {
  const arquivoEntrada = process.argv[2] ?? ARQUIVO_ENTRADA_PADRAO;

  const { dados, avisos } = await carregarDados(arquivoEntrada);
  const saida = {
    avisosDaEntrada: avisos,
    estudantes: gerarRelatorio(dados),
  };

  const json = JSON.stringify(saida, null, 2);
  console.log(json);

  await mkdir(dirname(ARQUIVO_SAIDA), { recursive: true });
  await writeFile(ARQUIVO_SAIDA, json + "\n", "utf-8");
  console.log(`\nResultado salvo em ${ARQUIVO_SAIDA}`);
}

executar().catch((erro: unknown) => {
  const mensagem = erro instanceof Error ? erro.message : String(erro);
  console.error(`Erro: ${mensagem}`);
  process.exitCode = 1;
});
