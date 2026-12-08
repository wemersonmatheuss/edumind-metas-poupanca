import type { DadosEntrada, Meta, Movimentacao } from "../types/entrada.js";
import { dataValida } from "../utils/data.js";
import { paraCentavos } from "../utils/dinheiro.js";
import { normalizarTipoMovimentacao } from "./normalizarTipoMovimentacao.js";

export interface ResultadoValidacao {
  dados: DadosEntrada;
  /** Itens descartados ou ajustados durante a validação, com o motivo. */
  avisos: string[];
}

type ObjetoGenerico = Record<string, unknown>;

function objetoSimples(valor: unknown): valor is ObjetoGenerico {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

function textoPreenchido(valor: unknown): valor is string {
  return typeof valor === "string" && valor.trim() !== "";
}

/** Número de pelo menos 1 centavo. Valores como 0.001 viram 0 centavos e quebrariam os cálculos. */
function valorPositivo(valor: unknown): valor is number {
  return typeof valor === "number" && Number.isFinite(valor) && paraCentavos(valor) > 0;
}

/**
 * Confere o conteúdo bruto do arquivo e devolve só os itens válidos.
 * - Estrutura geral inválida (sem as listas "metas" e "movimentacoes"): lança erro.
 * - Item inválido: é descartado e gera um aviso, sem interromper o processamento.
 */
export function validarDados(bruto: unknown): ResultadoValidacao {
  if (!objetoSimples(bruto) || !Array.isArray(bruto.metas) || !Array.isArray(bruto.movimentacoes)) {
    throw new Error('Arquivo inválido: era esperado um objeto com as listas "metas" e "movimentacoes".');
  }

  const avisos: string[] = [];
  const metas = validarMetas(bruto.metas, avisos);
  const movimentacoes = validarMovimentacoes(bruto.movimentacoes, avisos);

  return { dados: { metas, movimentacoes }, avisos };
}

function validarMetas(itens: unknown[], avisos: string[]): Meta[] {
  const metas: Meta[] = [];
  const estudantesComMeta = new Set<string>();

  itens.forEach((item, posicao) => {
    const local = `metas[${posicao}]`;

    if (!objetoSimples(item) || !textoPreenchido(item.estudanteId)) {
      avisos.push(`${local} descartada: estudanteId ausente ou inválido.`);
      return;
    }
    const estudanteId = item.estudanteId.trim();

    if (!valorPositivo(item.valorMeta)) {
      avisos.push(`${local} (${estudanteId}) descartada: valorMeta deve ser um número de pelo menos R$ 0,01.`);
      return;
    }
    if (estudantesComMeta.has(estudanteId)) {
      avisos.push(`${local} (${estudanteId}) descartada: o estudante já tem uma meta; vale a primeira.`);
      return;
    }

    estudantesComMeta.add(estudanteId);
    metas.push({
      estudanteId,
      descricao: textoPreenchido(item.descricao) ? item.descricao.trim() : "Meta sem descrição",
      valorMeta: item.valorMeta,
    });
  });

  return metas;
}

function validarMovimentacoes(itens: unknown[], avisos: string[]): Movimentacao[] {
  const movimentacoes: Movimentacao[] = [];
  const idsVistos = new Set<string>();

  itens.forEach((item, posicao) => {
    const local = `movimentacoes[${posicao}]`;

    if (!objetoSimples(item) || !textoPreenchido(item.id) || !textoPreenchido(item.estudanteId)) {
      avisos.push(`${local} descartada: id ou estudanteId ausente ou inválido.`);
      return;
    }
    const id = item.id.trim();
    const descricao = `${local} (${id})`;

    if (idsVistos.has(id)) {
      avisos.push(`${descricao} descartada: id repetido.`);
      return;
    }

    const tipo = normalizarTipoMovimentacao(item.tipo);
    if (tipo === null) {
      avisos.push(`${descricao} descartada: tipo "${String(item.tipo)}" não é deposito nem retirada.`);
      return;
    }
    if (typeof item.data !== "string" || !dataValida(item.data)) {
      avisos.push(`${descricao} descartada: data "${String(item.data)}" não é uma data real no formato AAAA-MM-DD.`);
      return;
    }
    if (!valorPositivo(item.valor)) {
      avisos.push(`${descricao} descartada: valor deve ser um número de pelo menos R$ 0,01.`);
      return;
    }

    idsVistos.add(id);
    movimentacoes.push({
      id,
      estudanteId: item.estudanteId.trim(),
      data: item.data,
      tipo,
      categoria: textoPreenchido(item.categoria) ? item.categoria.trim().toLowerCase() : "sem categoria",
      valor: item.valor,
    });
  });

  return movimentacoes;
}
