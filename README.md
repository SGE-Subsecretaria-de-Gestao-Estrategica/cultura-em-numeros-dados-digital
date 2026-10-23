# cultura-em-numeros-dados-digital

Publicação digital do **Cultura em Números** com data storytelling, construída em
SvelteKit + TypeScript + Vite sobre o
[`sniic-design-system`](https://www.npmjs.com/package/sniic-design-system).

## Do que se trata

O **Cultura em Números 2026** é a publicação do SNIIC (Sistema Nacional de
Informações e Indicadores Culturais) que reúne indicadores sobre a cultura
brasileira, organizados nos **8 eixos do Plano Nacional de Cultura**. A versão
impressa sai em PDF; este repositório é a versão **digital**: cada eixo vira uma
narrativa curta em scroll (*scrollytelling*), em que o texto avança e o gráfico
ao lado revela as suas etapas.

- **Página inicial (`/`):** índice com os 8 eixos. Os que ainda não têm
  narrativa aparecem como "Em preparação".
- **Página do eixo (`/eixo/<n>`):** abertura, principais achados, capítulos com
  texto e gráficos, e fechamento.

Dois eixos estão prontos, cada um com seis gráficos (veja [Dados](#dados)):

- **Eixo 1** (Gestão e Participação Social): o financiamento federal e
  municipal da cultura, a adesão ao Sistema Nacional de Cultura, a implementação
  dos componentes e os conselhos de cultura (fontes: SIOP, SALIC, Ancine,
  MSC/SICONFI e Plataforma do SNC).
- **Eixo 6** (Economia Criativa, Economia Solidária, Trabalho, Emprego, Renda e
  Proteção Social): o peso da economia criativa, a informalidade, a renda e o
  porte das empresas (fontes: PNAD Contínua, SIIC/IBGE e RAIS).

Os dados são tratados nos repositórios de cada eixo (ex.:
`cultura-em-numeros-eixo-6`); aqui entram só os JSON finais que alimentam os
gráficos.

## Rodando localmente

### Pré-requisitos

- **Node.js 22.17 ou mais recente** (exigência do SvelteKit 3). O `.npmrc` tem
  `engine-strict=true`, então o `npm install` falha com versões mais antigas.
  Confira com `node -v`.
- npm (vem com o Node).

### Comandos

```bash
npm install        # instala as dependências
npm run dev        # servidor de desenvolvimento em http://localhost:5173
npm run check      # svelte-check / TypeScript
npm run build      # build de produção
npm run preview    # serve o build localmente para conferir
```

Depois do `npm run dev`, abra <http://localhost:5173> e entre no Eixo 6
(<http://localhost:5173/eixo/6>).

## Estrutura

```
src/
  lib/
    eixos/
      types.ts              formato de um eixo: capítulos, seções, passos
      graficos.ts           gráficos do design system disponíveis e suas etapas
      index.ts              lista dos 8 eixos e carregamento dos dados
      eixo-1/index.ts       narrativa do Eixo 1
      eixo-6/index.ts       narrativa do Eixo 6
    components/
      Scrolly.svelte        gráfico fixo + passos de texto
      SecaoGrafico.svelte   liga configuração, dados e etapas; mostra "dados pendentes"
    format.ts               formatadores pt-BR
  routes/
    +page.svelte            índice dos eixos
    eixo/[numero]/          página de cada eixo
static/data/eixo-<n>/*.json dados de cada gráfico
```

## Como funciona uma narrativa

Cada eixo é um objeto `EixoConfig` (veja `src/lib/eixos/eixo-6/index.ts`):
abertura, principais achados, capítulos e fechamento. Um capítulo tem seções de
**texto** ou de **gráfico**. Numa seção de gráfico:

- `grafico` escolhe o componente (`LinhasDiferenca`, `MapaHexagonal`…, ver `graficos.ts`);
- `props` traz o texto e a formatação (título, rótulos, `formatValue`);
- `passos` são os parágrafos do scroll. Cada um mostra uma `etapa` do gráfico
  (as `*_STEPS` do design system). Sem `etapa`, vale a posição; dá para pular
  etapas ou usar `-1` para o gráfico completo. Em modo dev, o console avisa
  se uma etapa não existir. `largo` dá mais largura ao gráfico no desktop.
  `destaque` realça uma série, categoria ou região
  naquele parágrafo (a prop `highlight` do gráfico).

## Dados

Cada gráfico lê `static/data/eixo-<n>/<id>.json`:

```json
{ "status": "oficial", "nota": "…", "props": { "data": [ … ] } }
```

`props` contém as props de **dados** do componente (`data`, `values`,
`reference`, `rows`…), mescladas por cima das props de texto. Se o arquivo não
existe, a seção aparece como **Dados pendentes**, com o formato esperado e a
etapa de cada passo, para revisar a narrativa antes dos números chegarem.
`status: "transcrito-pdf"` mostra um aviso de dados provisórios sob o gráfico.

### Eixo 1: de onde vêm os dados

Os dois gráficos de orçamento são gerados do repositório
`cultura-em-numeros-eixo-1`. Com os dois repositórios lado a lado:

```bash
npm run dados:eixo-1                                  # lê ../cultura-em-numeros-eixo-1
npm run dados:eixo-1 -- /caminho/para/o/repositorio   # ou outro lugar
```

| Gráfico | Arquivo | Origem | Status |
|---|---|---|---|
| Investimento federal por fonte (`FitasRanqueadas`) | `federal-fontes.json` | `data-vis/src/data/federal-por-fonte.json` (nominal) | oficial |
| Municípios por faixa de RCL (`FaixasParticipacao`, horizontal) | `municipios-rcl.json` | `eixo1/orcamento/data/processed/municipal/Indicador_3_…csv` | oficial |
| Adesões municipais ao SNC (`LinhasComparadas`) | `adesoes-municipios.json` | PDF | transcrito |
| Adesão por porte (`BarrasRanking`) | `adesao-porte.json` | PDF | transcrito |
| Adesão dos estados (`MapaHexagonalCategorico`) | `adesao-uf.json` | PDF | transcrito |
| Paridade dos conselhos (`FaixasParticipacao`, horizontal) | `conselhos-paridade.json` | PDF | transcrito |

Os gráficos usam só formas que o PDF diagramado usa; as tabelas do PDF
(componentes por região, perfil dos conselhos) entram como texto. Os quatro
gráficos do SNC e dos conselhos não têm tabela no repositório de dados e foram
transcritos do PDF; aparecem com o aviso de dados provisórios. Na tabela de
componentes por região do PDF, as colunas de % de Plano e de Fundo estão
trocadas em relação às contagens: o texto usa os percentuais das contagens.

### Eixo 6: de onde vêm os dados

Os JSON do Eixo 6 são gerados das tabelas finais do repositório
[`cultura-em-numeros-eixo-6`](https://github.com/SGE-Subsecretaria-de-Gestao-Estrategica/cultura-em-numeros-eixo-6)
(`analytics/outputs/tables/`). Com os dois repositórios lado a lado:

```bash
npm run dados:eixo-6                          # lê ../cultura-em-numeros-eixo-6
npm run dados:eixo-6 -- /caminho/para/tables  # ou outra pasta
```

| Gráfico | Arquivo | Tabelas |
|---|---|---|
| Trabalhadores e participação (`LinhaParticipacao`) | `trabalhadores.json` | 6.5 e 6.6 |
| Informalidade EC × Brasil (`LinhasDiferenca`) | `informalidade.json` | 6.8 |
| Informalidade por UF e capital (`MapaHexagonal`) | `informalidade-uf.json` | 6.9.1, 6.9.2 e 6.8 (média) |
| Salário por setor (`LinhasComparadas`) | `salario-setores.json` | 6.17 |
| Salário de mulheres e homens por domínio (`LinhasAntesDepois`) | `salario-sexo-dominio.json` | 6.20 |
| Porte das empresas (`TabelaBarras`) | `porte-empresas.json` | 6.27 e 6.28_6.29 |

Ao atualizar os dados, confira os números citados nos textos de
`src/lib/eixos/eixo-6/index.ts`: eles não são recalculados.

## Novo eixo

1. Crie `src/lib/eixos/eixo-<n>/index.ts` exportando um `EixoConfig`.
2. Registre-o em `EIXOS`, em `src/lib/eixos/index.ts`.
3. Coloque os JSON em `static/data/eixo-<n>/`.

O design system só tem paletas para os eixos 1 e 6 (`pillarId`); os demais
usam a do 6 até ganharem a sua.

## Observações

- **SSR desligado.** O `sniic-design-system` é distribuído já compilado para o
  cliente, então os gráficos não renderizam no servidor; a aplicação roda como
  SPA (`export const ssr = false` em `src/routes/+layout.ts`).
- **Fontes.** As mesmas do PDF impresso, carregadas em `src/routes/+layout.svelte`
  e usadas pelos tokens `--font-*` de `src/lib/styles/global.css`: Rawline
  (texto; CDN do gov.br), General Sans (títulos e gráficos; vem no pacote),
  Luckiest Guy (números grandes; Google Fonts) e Author (valores em destaque;
  Fontshare).
- **Adapter.** Ainda é o `adapter-auto`; troque pelo adapter do ambiente de
  publicação (ex.: `@sveltejs/adapter-static` com `fallback: 'index.html'`).

## Pendências

- [ ] **Design system 4.1.0.** Os dois gráficos de faixas do Eixo 1 usam
  `orientation: 'horizontal'`, que chega no `sniic-design-system` 4.1.0. Até
  ela ser publicada (e a dependência ir para `^4.1.0`), a 4.0.0 ignora a prop e
  desenha as faixas na vertical.
- [ ] **Dados oficiais do SNC no Eixo 1.** Trocar os quatro JSON transcritos do
  PDF por tabelas da Plataforma do SNC e da MUNIC, geradas pelo `dados:eixo-1`.
- [ ] **Investimento federal no celular.** Com 23 anos (2003–2025), os totais
  e os anos tendem a se sobrepor em telas estreitas; no desktop a seção usa
  `largo`. O `FitasRanqueadasChart` não tem como espaçar os rótulos.
- [ ] **Ordem das fitas.** O `FitasRanqueadasChart` sempre ranqueia as fitas
  (a maior em cima); o gráfico do PDF mantém uma ordem fixa. O layout do core
  já aceita `ranked: false`: falta expor a prop no componente do design system.

- [ ] **Fontes servidas por terceiros.** Rawline (CDN do gov.br), Luckiest Guy
  (Google Fonts) e Author (Fontshare) são carregadas de serviços externos em
  `src/routes/+layout.svelte`; se algum sair do ar, o texto cai na fonte reserva.
  Resolver de um destes jeitos:
  - **Preferível:** incluir as fontes no `sniic-design-system`, como já acontece
    com a General Sans (`dist/typefaces/`), e importá-las de lá — assim todas as
    publicações do SNIIC usam os mesmos arquivos;
  - ou baixar os arquivos para `static/fonts/` e declarar os `@font-face` em
    `src/lib/styles/global.css`.

  Em ambos os casos, conferir a licença de cada fonte (a da Author, no
  Fontshare, em especial) e os pesos usados: Rawline 400–800, Luckiest Guy 400,
  Author 500–700.
