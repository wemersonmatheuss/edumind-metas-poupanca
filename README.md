# EduMind$ — Módulo de metas de poupança

Desafio técnico **TT-1** do Edital nº 01/2026 de seleção de bolsistas de Treinamento Técnico (FAPESP) para o projeto EduMind$.

O módulo lê um arquivo JSON com as **metas** e as **movimentações** (depósitos e retiradas) de estudantes e calcula, para cada um:

- o **saldo poupado** (depósitos menos retiradas);
- o **total de depósitos por categoria**;
- o **percentual atingido da meta**;
- as **conquistas** obtidas: *Primeiro passo*, *Constância* e *Meio caminho*.

O resultado é impresso no terminal e salvo em `saida/resultado.json`.

---

## Sumário

1. [Como instalar e rodar](#1-como-instalar-e-rodar)
2. [Estrutura do projeto](#2-estrutura-do-projeto)
3. [Formato da saída](#3-formato-da-saída)
4. [Decisões tomadas](#4-decisões-tomadas)
5. [Modelo de dados no Firestore](#5-modelo-de-dados-no-firestore)
6. [Proteção dos dados dos estudantes](#6-proteção-dos-dados-dos-estudantes)
7. [Bônus: limite diário de perguntas ao tutor de IA](#7-bônus-limite-diário-de-perguntas-ao-tutor-de-ia)
8. [Como desenvolvi este projeto](#8-como-desenvolvi-este-projeto)
9. [Declaração de uso de inteligência artificial](#declaração-de-uso-de-inteligência-artificial)

---

## 1. Como instalar e rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) **20 ou superior** (desenvolvido e testado com o Node 24)
- npm (já vem com o Node)

### Instalação

```bash
git clone https://github.com/wemersonmatheuss/edumind-metas-poupanca.git
cd edumind-metas-poupanca
npm install
```

### Rodar o módulo

```bash
npm start
```

Lê `data/metas_poupanca.json`, imprime o resultado em JSON no terminal e salva em `saida/resultado.json`.

Para processar outro arquivo de entrada:

```bash
npm start -- caminho/do/arquivo.json
```

### Rodar os testes

```bash
npm test
```

Outros comandos úteis:

| Comando | O que faz |
|---|---|
| `npm run test:watch` | Roda os testes de novo a cada arquivo salvo |
| `npx vitest run (caminho do arquivo)` | Roda os testes que estão dentro do arquivo selecionado |
| `npx vitest run --reporter=verbose` | Mostra o nome de cada teste |
| `npx vitest run -t "caso de borda"` | Roda só os testes cujo nome contém o texto |
| `npm run typecheck` | Verifica os tipos do TypeScript sem executar nada |

> Os comandos devem ser executados **na pasta raiz do projeto**, porque o arquivo de entrada padrão é procurado a partir dela.

### Tecnologias

| Ferramenta | Uso |
|---|---|
| TypeScript (modo `strict`) | Linguagem exigida pelo desafio |
| [tsx](https://github.com/privatenumber/tsx) | Executa TypeScript diretamente, sem etapa de compilação |
| [Vitest](https://vitest.dev/) | Testes unitários |

Não há dependências de produção: só ferramentas de desenvolvimento.

---

## 2. Estrutura do projeto

Cada pasta tem uma responsabilidade, e cada arquivo faz uma coisa só (princípio da responsabilidade única, o "S" do SOLID).

```
edumind-metas-poupanca/
├── data/
│   └── metas_poupanca.json          → arquivo de entrada enviado no desafio (sem alterações)
├── saida/
│   └── resultado.json               → resultado gerado pelo npm start
├── src/
│   ├── index.ts                     → ponto de entrada: lê, gera, imprime e salva
│   ├── types/
│   │   ├── entrada.ts               → Meta, Movimentacao, DadosEntrada
│   │   └── resultado.ts             → Conquista, ResultadoEstudante
│   ├── dados/
│   │   ├── carregarDados.ts         → lê o arquivo e faz o JSON.parse
│   │   ├── validarDados.ts          → confere cada item e descarta os inválidos com aviso
│   │   └── normalizarTipoMovimentacao.ts → aceita "Depósito", "RETIRADA" etc.
│   ├── calculos/
│   │   ├── calcularSaldo.ts
│   │   ├── calcularDepositosPorCategoria.ts
│   │   └── calcularPercentualMeta.ts
│   ├── conquistas/
│   │   ├── conquistouPrimeiroPasso.ts
│   │   ├── conquistouConstancia.ts
│   │   ├── conquistouMeioCaminho.ts
│   │   └── listarConquistas.ts      → aplica as três regras e devolve a lista
│   ├── relatorio/
│   │   ├── agruparPorEstudante.ts   → separa metas e movimentações por estudante
│   │   ├── montarResultadoEstudante.ts → aplica cálculos e conquistas a um estudante
│   │   ├── listarAvisos.ts          → avisos do estudante (sem meta, saldo negativo...)
│   │   └── gerarRelatorio.ts        → gera o resultado de todos os estudantes
│   └── utils/
│       ├── dinheiro.ts              → conversão entre reais e centavos
│       ├── semana.ts                → número da semana (segunda a domingo)
│       ├── data.ts                  → valida datas AAAA-MM-DD
│       └── texto.ts                 → remove acentos, espaços e maiúsculas
└── tests/
    ├── helpers/criarMovimentacao.ts → cria movimentações de teste
    └── conquistas/                  → testes das três regras de conquista
```

Fluxo dos dados:

```
data/metas_poupanca.json
   │  carregarDados + validarDados
   ▼
dados confiáveis e tipados
   │  agruparPorEstudante
   ▼
um grupo por estudante (meta + movimentações)
   │  montarResultadoEstudante → cálculos, conquistas e avisos
   ▼
saida/resultado.json
```

---

## 3. Formato da saída

```json
{
  "avisosDaEntrada": [],
  "estudantes": [
    {
      "estudanteId": "E01",
      "meta": { "descricao": "Fone de ouvido", "valorMeta": 200 },
      "saldo": 115,
      "depositosPorCategoria": { "mesada": 50, "trabalho": 25, "presente": 50 },
      "percentualMeta": 57.5,
      "conquistas": ["Primeiro passo", "Constância", "Meio caminho"],
      "avisos": []
    }
  ]
}
```

| Campo | Descrição |
|---|---|
| `avisosDaEntrada` | Itens do arquivo descartados na validação, com o motivo. Vazio para o arquivo do desafio |
| `estudanteId` | Identificador do estudante |
| `meta` | Descrição e valor da meta, ou `null` se o estudante não tem meta |
| `saldo` | Depósitos menos retiradas, em reais. Pode ser negativo |
| `depositosPorCategoria` | Soma dos depósitos de cada categoria, em reais |
| `percentualMeta` | Percentual da meta atingido (`57.5` = 57,5%), ou `null` sem meta |
| `conquistas` | Conquistas obtidas, sempre na ordem Primeiro passo, Constância, Meio caminho |
| `avisos` | Situações que explicam resultados incomuns do estudante |

### Resultado para os dados do desafio

| Estudante | Saldo (R$) | % da meta | Primeiro passo | Constância | Meio caminho | Situação |
|---|---:|---:|:---:|:---:|:---:|---|
| E01 | 115,00 | 57,5 | ✅ | ✅ | ✅ | 4 semanas seguidas com depósito |
| E02 | 100,00 | 33,33 | ✅ | ❌ | ❌ | Depósitos nas semanas 1, 3 e 4 (não seguidas) |
| E03 | 0,00 | 0 | ❌ | ❌ | ❌ | Sem movimentações |
| E04 | −17,50 | 0 | ✅ | ❌ | ❌ | Retiradas maiores que os depósitos |
| E05 | 60,00 | 50 | ✅ | ❌ | ✅ | Exatamente 50%; depósitos num domingo e na segunda seguinte (2 semanas) |
| E06 | 150,00 | 150 | ✅ | ✅ | ✅ | Datas fora de ordem; meta superada |
| E07 | −23,00 | 0 | ❌ | ❌ | ❌ | Só retiradas |
| E08 | 45,00 | 50 | ✅ | ❌ | ✅ | Valores decimais somando exatamente 50%; 3 depósitos na mesma semana |
| E09 | 100,00 | — | ✅ | ❌ | ❌ | Tem movimentações, mas não tem meta |

---

## 4. Decisões tomadas

### Regras de conquista

**Primeiro passo** — pelo menos 1 depósito.
- Retiradas não contam. Um estudante só com retiradas (E07) não obtém.
- Obtém mesmo que o saldo final seja negativo (E04): o depósito aconteceu.

**Constância** — depósitos em 3 semanas seguidas, de segunda a domingo.
- Vale **pelo menos** 3 semanas seguidas: 4 seguidas também contam (E01, E06).
- Vários depósitos na mesma semana contam como **uma** semana (E08).
- Só depósitos contam; uma semana só com retirada é um "buraco" na sequência.
- As semanas com depósito são ordenadas antes da análise, então a ordem das movimentações no arquivo não importa (E06).
- Cada data vira um número de semana (`utils/semana.ts`), de forma que semanas seguidas tenham números seguidos, inclusive na virada do ano.
- **O cálculo usa UTC.** Com o fuso do Brasil, `new Date("2026-11-08").getDay()` devolve sábado, embora 08/11/2026 seja domingo. Usar UTC deixa o resultado igual em qualquer computador.

**Meio caminho** — saldo de pelo menos 50% da meta.
- Exatamente 50% **conta** ("pelo menos"): E05 e E08.
- Considera o **saldo final**, depois de todas as movimentações. O enunciado diz "o saldo chegou a", o que também poderia significar "em algum momento". Nos dados do desafio, as duas leituras dão o mesmo resultado.
- Saldo negativo nunca conta.
- Estudante sem meta não obtém: não existe metade de uma meta que não existe (E09).

### Cálculos

- **Dinheiro em centavos inteiros.** Em JavaScript, `0.1 + 0.2` resulta em `0.30000000000000004`. Todas as contas convertem os valores para centavos (`1010` em vez de `10.1`), somam com números inteiros e só voltam para reais no final. É isso que faz o E08 (10,10 + 20,20 + 14,70) dar exatamente 50%.
- **Percentual com 2 casas, cortadas e não arredondadas.** 49,995% vira 49,99%, e não 50%. Assim o percentual nunca mostra mais progresso do que o real e sempre concorda com a conquista Meio caminho.
- **Saldo negativo** aparece como está (E04, E07) e gera um aviso. O **percentual** nesse caso é **0%**: não existe progresso negativo em direção a uma meta.
- **Percentual acima de 100%** é mantido (E06: 150%), mostrando que a meta foi superada.
- **Depósitos por categoria** somam apenas depósitos; retiradas não entram.

### Casos não previstos no enunciado

| Situação | Decisão |
|---|---|
| Estudante com meta e sem movimentações (E03) | Aparece no relatório com saldo 0, percentual 0, sem conquistas e com aviso |
| Estudante com movimentações e sem meta (E09) | Aparece no relatório com `meta` e `percentualMeta` iguais a `null`, sem Meio caminho e com aviso |
| `tipo` com acento, maiúsculas ou espaços (`"Depósito"`, `"RETIRADA"`) | É aceito e convertido para `deposito` ou `retirada` |
| `tipo` desconhecido (ex.: `"transferencia"`) | A movimentação é descartada e entra em `avisosDaEntrada` |
| Data inexistente (ex.: `2026-02-30`) ou fora do formato AAAA-MM-DD | Movimentação descartada com aviso |
| Valor zero, negativo ou menor que R$ 0,01 | Descartado com aviso. O sinal vem do `tipo`; um depósito de R$ 0 daria Primeiro passo sem o estudante guardar nada, e uma meta de R$ 0 causaria divisão por zero |
| `id` de movimentação repetido | A repetição é descartada com aviso |
| Mais de uma meta para o mesmo estudante | Vale a primeira; as outras são descartadas com aviso |
| Categoria com maiúsculas ou espaços | Padronizada em minúsculas (`"Mesada"` e `"mesada"` são a mesma categoria). Categoria vazia vira `"sem categoria"` |
| Arquivo sem as listas `metas` e `movimentacoes`, JSON inválido ou arquivo inexistente | O programa para com uma mensagem de erro clara |

Itens inválidos são **descartados com aviso**, sem interromper o processamento: um erro em uma linha não impede o relatório dos outros estudantes.

### Testes

O enunciado pede testes unitários para as três regras de conquista, com pelo menos um caso de borda por regra. Cada regra tem um **caso normal** (a regra diz "sim" quando deve) e um **caso de borda** (a regra diz "não" na situação traiçoeira). Os casos de borda são os exemplos do próprio enunciado:

| Regra | Caso normal | Caso de borda |
|---|---|---|
| Primeiro passo | 1 depósito → obtém | Estudante sem movimentações → não obtém |
| Constância | 3 semanas seguidas → obtém | Semanas não seguidas → não obtém |
| Meio caminho | 57,5% da meta → obtém | Retiradas maiores que os depósitos → não obtém |

### Outras decisões

- **Nomes em português**, iguais aos do arquivo JSON e do enunciado (`estudanteId`, `valorMeta`, `movimentacoes`), para o código ficar alinhado com os dados. As funções que respondem sim ou não são escritas como frase, sem prefixo: `dataValida`, `textoPreenchido`, `conquistouConstancia`.
- **Mensagens de commit em inglês**, no padrão [Conventional Commits](https://www.conventionalcommits.org/) (`feat`, `fix`, `test`, `docs`, `chore`), com um commit por etapa.
- **`saida/resultado.json` versionado** para que o resultado possa ser visto no GitHub sem rodar o projeto.

---

## 5. Modelo de dados no Firestore

```
estudantes/{estudanteId}                 → apelido, escola, responsavelId, criadoEm
  ├─ metas/{metaId}                       → descricao, valorMetaCentavos, ativa, criadaEm
  ├─ movimentacoes/{movimentacaoId}       → data, tipo, categoria, valorCentavos, metaId
  └─ resumo/atual                         → saldoCentavos, depositosPorCategoria,
                                            percentualMeta, conquistas[], atualizadoEm
```

- **Subcoleções dentro de cada estudante:** todos os dados de um estudante ficam no mesmo caminho, o que simplifica as regras de segurança ("só o próprio estudante lê `estudantes/{id}/...`").
- **Valores em centavos (inteiros)**, pelo mesmo motivo do módulo: evitar erros de ponto flutuante.
- **`resumo/atual`** guarda os resultados já calculados. Uma Cloud Function o atualiza a cada movimentação gravada, e o app lê um único documento em vez de recalcular tudo.
- Índice em `movimentacoes` por `data`, para buscar as semanas da Constância.

---

## 6. Proteção dos dados dos estudantes

**Medida: acesso restrito por identidade, com Firebase Authentication e Security Rules.**

Os estudantes são menores de idade, e a LGPD (art. 14) exige tratar seus dados no seu melhor interesse e com consentimento de um responsável. Com o modelo acima:

- cada estudante só pode ler e escrever os documentos de `estudantes/{seuId}` (`request.auth.uid == estudanteId`);
- o responsável vinculado (`responsavelId`) tem apenas leitura;
- `resumo/atual` e as conquistas só podem ser escritos pela Cloud Function, nunca pelo app;
- nenhum outro estudante, nem consultas abertas, consegue listar dados de terceiros.

Complementa a medida guardar só o necessário: apelido em vez de nome completo, sem CPF, endereço ou telefone.

---

## 7. Bônus: limite diário de perguntas ao tutor de IA

1. O app **nunca chama a IA diretamente**: toda pergunta passa por uma Cloud Function, que é o único lugar com a chave da IA.
2. A função usa um contador por estudante e por dia: `limitesTutor/{estudanteId}_{AAAA-MM-DD}` → `{ perguntas: n }`.
3. Numa **transação** do Firestore, ela lê o contador: se `n` já atingiu o limite (ex.: 20), recusa com a mensagem "Você atingiu o limite de hoje; volte amanhã". Senão, soma 1 e só então chama a IA.
4. A transação impede que duas perguntas simultâneas passem do limite.
5. O dia é calculado no fuso de Brasília, então o limite "zera" à meia-noite local sem precisar de nenhum processo de limpeza: no dia seguinte, o documento é outro.
6. As Security Rules bloqueiam a escrita do contador pelo app; uma política de TTL apaga os contadores antigos.

---

## 8. Como desenvolvi este projeto

1. **Entendi o desafio.** Li o edital, o enunciado do TT-1 e o arquivo de dados, e identifiquei as situações que exigiam atenção (saldo negativo, estudante sem meta, semanas não seguidas, valores decimais).
2. **Entendi a tecnologia.** Defini a stack: TypeScript, tsx para executar e Vitest para os testes, sem framework, para manter o código simples e fácil de explicar.
3. **Usei a IA para estabelecer o fluxo de trabalho:** dividir o desafio em etapas pequenas, cada uma com um commit próprio.
4. **Usei a IA para gerar o código, sempre com o direcionamento definido por mim** sobre organização e distribuição das responsabilidades. Por exemplo:
   - pedi a organização em pastas por responsabilidade, seguindo o "S" do SOLID;
   - pedi que o `tipo` aceitasse acento, maiúsculas e minúsculas;
   - defini o padrão de nomes em português, sem prefixos como `is` ou `eh`;
   - pedi que os testes se limitassem ao que o enunciado exige.
5. **Revisei cada código antes de cada commit.** Fiz perguntas sobre cada arquivo, pedi explicações de cada parte (o objetivo de cada função e o motivo de cada decisão) e só segui quando entendi o porquê. Também rodei os testes e alterei dados de propósito para ver os testes falharem e entender o que cada um verifica.
6. **Fiz eu mesmo cada commit e cada push**, em etapas, com mensagens no padrão Conventional Commits.

---

## Declaração de uso de inteligência artificial

Usei IA neste desafio? (X) Sim ( ) Não

| Parte do desafio | Ferramenta de IA (nome e versão) | Para que usei | O que mudei ou conferi depois |
|---|---|---|---|
| Cálculos | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Gerar código; explicar um conceito; revisar ou melhorar o código | Revisei arquivo por arquivo e pedi a explicação de cada parte. Conferi os resultados de todos os estudantes com os dados reais. Na revisão, foram corrigidos dois problemas: valores menores que 1 centavo passavam na validação, e o percentual arredondado podia mostrar 50% sem a conquista Meio caminho |
| Regras de conquistas | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Gerar código; explicar um conceito; revisar ou melhorar o código | Revisei cada regra e o cálculo da semana em UTC. Conferi os resultados de E01 a E09 com a tabela da seção 3 |
| Testes unitários | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Gerar código; gerar dados de teste; explicar um conceito | Decidi manter só os testes exigidos pelo enunciado. Rodei os testes individualmente e alterei os dados de propósito para ver o teste falhar e entender a mensagem de erro |
| Modelo de dados | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Escrever texto ou documentação; explicar um conceito | Revisei a proposta de coleções e subcoleções |
| Proteção de dados | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Escrever texto ou documentação; explicar um conceito | Revisei a medida proposta |
| README | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Escrever texto ou documentação | Defini o conteúdo da seção "Como desenvolvi este projeto" e revisei o texto final |
| Bônus | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Escrever texto ou documentação; explicar um conceito | Revisei a proposta |
| Outra: organização do projeto e fluxo de trabalho | Claude Opus 5.5 (Anthropic), no Claude Code (app Claude Desktop) | Explicar um conceito; revisar ou melhorar o código | Defini a organização em pastas por responsabilidade e o padrão de nomes (pedi a troca dos nomes que não seguiam esse padrão), a divisão dos commits e as mensagens; fiz todos os commits e pushes |

Prompts principais (opcional): o trabalho foi feito numa conversa contínua com a IA, em etapas. Os pedidos principais foram: analisar o desafio e propor um plano; criar cada etapa do código; reorganizar as pastas por responsabilidade; aceitar acento e maiúsculas no tipo; revisar se o código seguia o padrão e o enunciado antes de cada commit; explicar o objetivo e cada parte de cada arquivo; e reduzir os testes ao que o enunciado pede.
