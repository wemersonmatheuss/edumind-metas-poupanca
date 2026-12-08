// Tipos dos dados de entrada. Os nomes dos campos seguem exatamente o arquivo metas_poupanca.json.

/** Valores aceitos internamente. A leitura do JSON converte variações como "Depósito" para estes valores. */
export type TipoMovimentacao = "deposito" | "retirada";

export interface Meta {
  estudanteId: string;
  descricao: string;
  valorMeta: number;
}

export interface Movimentacao {
  id: string;
  estudanteId: string;
  /** Data no formato ano-mês-dia (AAAA-MM-DD). */
  data: string;
  tipo: TipoMovimentacao;
  categoria: string;
  valor: number;
}

/** Formato completo do arquivo de entrada, depois de validado. */
export interface DadosEntrada {
  metas: Meta[];
  movimentacoes: Movimentacao[];
}
