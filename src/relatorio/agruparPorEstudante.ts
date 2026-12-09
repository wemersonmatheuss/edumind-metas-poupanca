import type { DadosEntrada, Meta, Movimentacao } from "../types/entrada.js";

/** Tudo o que pertence a um estudante: a meta (se houver) e as movimentações dele. */
export interface DadosDoEstudante {
  estudanteId: string;
  meta: Meta | null;
  movimentacoes: Movimentacao[];
}

/**
 * Separa os dados por estudante.
 * Inclui quem só tem meta (sem movimentações) e quem só tem movimentações (sem meta),
 * para que nenhum estudante do arquivo fique de fora do relatório.
 * A lista sai ordenada pelo estudanteId (E01, E02, ...).
 */
export function agruparPorEstudante(dados: DadosEntrada): DadosDoEstudante[] {
  const grupos = new Map<string, DadosDoEstudante>();

  // Devolve o grupo do estudante, criando um vazio na primeira vez que ele aparece.
  function grupoDo(estudanteId: string): DadosDoEstudante {
    let grupo = grupos.get(estudanteId);
    if (!grupo) {
      grupo = { estudanteId, meta: null, movimentacoes: [] };
      grupos.set(estudanteId, grupo);
    }
    return grupo;
  }

  for (const meta of dados.metas) {
    grupoDo(meta.estudanteId).meta = meta;
  }
  for (const movimentacao of dados.movimentacoes) {
    grupoDo(movimentacao.estudanteId).movimentacoes.push(movimentacao);
  }

  return [...grupos.values()].sort((a, b) => a.estudanteId.localeCompare(b.estudanteId));
}
