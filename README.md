# cultura-em-numeros-dados-digital

Publicação digital do **Cultura em Números** com data storytelling, construída em
SvelteKit + TypeScript + Vite sobre o
[`sniic-design-system`](https://www.npmjs.com/package/sniic-design-system).

**No ar:** <https://sge-subsecretaria-de-gestao-estrategica.github.io/cultura-em-numeros-dados-digital/>
(ver [Publicação](#publicação)).

## Do que se trata

O **Cultura em Números 2026** é a publicação do SNIIC (Sistema Nacional de
Informações e Indicadores Culturais) que reúne indicadores sobre a cultura
brasileira, organizados nos **8 eixos do Plano Nacional de Cultura**. A versão
impressa sai em PDF; este repositório é a versão **digital**: cada eixo vira uma
narrativa curta em scroll (*scrollytelling*), em que o texto avança e o gráfico
ao lado revela as suas etapas.

- **Página inicial (`/`):** apresentação da publicação e do Plano Nacional de
  Cultura, como ler cada eixo, um gráfico de destaque de cada eixo pronto e o
  índice dos 8 eixos (os que ainda não têm narrativa aparecem como "Em
  preparação").
- **Página do eixo (`/eixo/<n>`):** capa, principais achados, capítulos com
  texto e gráficos, glossário e fechamento.
- **Painel de dados (`/eixo/<n>/painel`):** todos os gráficos do eixo, com
  filtros, tabela e download (veja [Painel de dados](#painel-de-dados)).
- **Bases de dados (`/bases`):** as bases usadas em cada eixo (veja
  [Bases de dados](#bases-de-dados)).

Quatro eixos estão prontos (veja [Dados](#dados)):

- **Eixo 1** (Gestão e Participação Social): o financiamento federal e
  municipal da cultura, a adesão ao Sistema Nacional de Cultura, a implementação
  dos componentes e os conselhos de cultura (fontes: SIOP, SALIC, Ancine,
  MSC/SICONFI e Plataforma do SNC).
- **Eixo 6** (Economia Criativa, Economia Solidária, Trabalho, Emprego, Renda e
  Proteção Social): o peso da economia criativa, a informalidade, a renda e o
  porte das empresas (fontes: PNAD Contínua, SIIC/IBGE e RAIS).
- **Eixo 3** (Patrimônio e Memória): mestres e mestras premiados, inventários,
  registros e tombamentos do Iphan, línguas inventariadas, museus, Pontos de
  Memória e Pontos de Cultura e povos e comunidades tradicionais.
- **Eixo 4** (Formação): Artes na educação básica, quem ensina Arte, acesso ao
  ensino superior em Arte e Cultura e quem conclui esses cursos.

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

## Publicação

O site é publicado no GitHub Pages, em
<https://sge-subsecretaria-de-gestao-estrategica.github.io/cultura-em-numeros-dados-digital/>,
pelo workflow `.github/workflows/deploy.yml` a cada push na `main`. O build usa
o `adapter-static`: cada rota vira uma página HTML, e o `404.html` atende os
caminhos não gerados.

Como o site fica num subcaminho, links internos passam por `resolve()` e
arquivos de `static/` por `asset()`, ambos de `$app/paths`; um `href="/..."`
literal quebra no Pages. Para conferir localmente com o subcaminho:

```sh
BASE_PATH=/cultura-em-numeros-dados-digital npm run build && BASE_PATH=/cultura-em-numeros-dados-digital npm run preview
```

## Estrutura

```
src/
  lib/
    eixos/
      types.ts              formato de um eixo: capítulos, seções, passos
      graficos.ts           gráficos do design system disponíveis e suas etapas
      tabelas.ts            cada forma de dados como tabela, para o painel
      agrupar.ts            soma de colunas no celular
      index.ts              lista dos 8 eixos e carregamento dos dados
      eixo-<n>/index.ts     narrativa do eixo (Eixos 1, 3, 4 e 6)
      eixo-<n>/capa.ts      arte da capa, com as formas exportadas do impresso
      eixo-<n>/glossario.ts termos do glossário do eixo
    components/
      Scrolly.svelte        gráfico fixo + passos de texto
      SecaoGrafico.svelte   liga configuração, dados e etapas; mostra "dados pendentes"
      Explorar.svelte       controles do passo final de exploração livre
      GraficoDestaque.svelte gráfico completo fora do scroll (destaque na página inicial)
      LegendaMapaHexagonal.svelte legenda do mapa hexagonal, à parte do gráfico
      PainelGrafico.svelte  filtros, gráfico e tabela de um conjunto no painel
      NavEixo.svelte        barra do topo: eixo, narrativa/painel e os oito eixos
      Achados.svelte        principais achados, no idioma do impresso
      Glossario.svelte      glossário com busca
      ArteCapa.svelte       capa do eixo com a arte de capa.ts
      Flor, FormaDecorativa, IconeSniic, PadraoPontos   elementos gráficos do impresso
    attachments/            comportamentos de elementos ({@attach}): revelar ao
                            entrar na tela, caber na altura do Scrolly, totais visíveis
    tema.ts                 cores e tema de gráfico de cada eixo
    destaques.ts            valores em **negrito** dos textos saem grandes, na cor do eixo
    format.ts               formatadores pt-BR
    styles/global.css       tokens de cor e de fonte
  lib/bases/
    bases.json              cópia da planilha de bases de dados por eixo
    index.ts                tipos e ligação de cada base aos gráficos do site
  routes/
    +page.svelte            página inicial e índice dos eixos
    bases/                  bases de dados de cada eixo (/bases?eixo=<n>)
    eixo/[numero]/          página de cada eixo (narrativa); +error.svelte é o "Em preparação"
    eixo/[numero]/painel/   painel de dados do eixo
static/
  data/eixo-<n>/*.json      dados de cada gráfico
  img/eixos/eixo-<n>.webp   imagem de cada eixo no índice da página inicial
  favicon.svg               a flor do SNIIC (e apple-touch-icon.png, com fundo branco)
scripts/dados-eixo-<n>.js   geram os JSON a partir dos repositórios de cada eixo
.github/workflows/deploy.yml  publicação no GitHub Pages
```

## Como funciona uma narrativa

Cada eixo é um objeto `EixoConfig` (veja `src/lib/eixos/eixo-6/index.ts`):
abertura, principais achados, capítulos, fechamento e o `destaque`, o gráfico
(pelo `id`) que representa o eixo na página inicial, com um parágrafo que resume
o que ele mostra. Um capítulo tem seções de
**texto** ou de **gráfico**. Numa seção de gráfico:

- `grafico` escolhe o componente (`LinhasDiferenca`, `MapaHexagonal`…, ver `graficos.ts`);
- `props` traz o texto e a formatação (título, rótulos, `formatValue`);
- `passos` são os parágrafos do scroll. Cada um mostra uma `etapa` do gráfico
  (as `*_STEPS` do design system). Sem `etapa`, vale a posição; dá para pular
  etapas ou usar `-1` para o gráfico completo. Em modo dev, o console avisa
  se uma etapa não existir. `largo` dá mais largura ao gráfico no desktop.
  `destaque` realça uma série, categoria ou região
  naquele parágrafo (a prop `highlight` do gráfico).
- `agruparNoCelular` soma as colunas de N em N no celular, para séries longas
  demais para a tela (os `valores` dos passos passam a apontar para o grupo);
  `propsCelular` ajusta o texto, como o subtítulo que avisa da soma.

### Regra: todo gráfico termina em exploração livre

Depois do último parágrafo, toda seção de gráfico ganha um passo **Explore o
gráfico**: o gráfico volta completo (`step = -1`), com tooltip ao passar o
mouse ou tocar, e o leitor escolhe o que realçar (a prop `highlight`). No
celular, os controles ficam presos no topo da tela, sobre o título, e deixam o
gráfico e o eixo livres. Isso vale para todos os eixos e vem de graça: o
`SecaoGrafico` acrescenta o passo sozinho, sem nada na configuração.

Ao registrar um gráfico novo em `graficos.ts`, ligue-o também a um adaptador
de tabela (`tabela`), para ele entrar no painel de dados, e diga em `destaques` o que ele
deixa realçar (as séries de `keys`, os grupos de `data`, as regiões de um
mapa…), na forma que a prop `highlight` dele espera. Sem `destaques`, a
exploração fica só no tooltip. Confira no navegador se cada opção realça o que
promete.

## Painel de dados

Cada eixo tem, além da narrativa, um painel em `/eixo/<n>/painel` (link na
barra do topo, depois dos achados e no fechamento). Ele reúne:

- **Indicadores gerais**: os principais achados do eixo, em cartões;
- **Explore os dados**: um conjunto de cada vez (a lista por capítulo; no
  celular, um seletor), com o conjunto escolhido na URL (`?dados=<id>`).

Para cada conjunto, o painel mostra filtros, o gráfico completo e a tabela:

- **filtros**: período (séries no tempo), séries (fitas e faixas), escolhas
  por categoria (região, grupo, situação…; clique duplo deixa só uma), busca
  por nome (quando há mais de 8 linhas) e realce no gráfico;
- **ordenação**: clique no cabeçalho de qualquer coluna (maior primeiro, depois
  o inverso, depois a ordem original). Nos gráficos de categorias, o gráfico
  segue a ordem da tabela;
- **Baixar CSV**: a tabela filtrada e ordenada, com `;` e vírgula decimal.

O gráfico acompanha os filtros: valores, totais, participações e as contagens
da legenda se recalculam com os dados que sobram. Nos mapas, as UFs filtradas
ficam vazias, e o contorno de destaque vai para as regiões escolhidas.

Nada disso se configura por eixo: o painel lê os mesmos JSON e a mesma
configuração da narrativa. O que cada forma de dados vira na tabela está nos
adaptadores de `src/lib/eixos/tabelas.ts`, e todo gráfico em `graficos.ts`
precisa do seu (`tabela`, obrigatório no tipo).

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

Os gráficos de orçamento são gerados do repositório
`cultura-em-numeros-eixo-1`. Com os dois repositórios lado a lado:

```bash
npm run dados:eixo-1                                  # lê ../cultura-em-numeros-eixo-1
npm run dados:eixo-1 -- /caminho/para/o/repositorio   # ou outro lugar
```

| Gráfico | Arquivo | Origem | Status |
|---|---|---|---|
| Investimento federal por fonte (`FitasRanqueadas`) | `federal-fontes.json` | `data-vis/src/data/federal-por-fonte.json` (nominal) | oficial |
| Participação da cultura na RCL dos estados (`BolhasMatriz`) | `estados-rcl.json` | `eixo1/orcamento/data/processed/estadual/estadual_final.csv` e `data/raw/estadual/RCL_<ano>_Estados.csv` | oficial |
| Municípios por faixa de RCL (`FaixasParticipacao`, horizontal) | `municipios-rcl.json` | `eixo1/orcamento/data/processed/municipal/Indicador_3_…csv` | oficial |
| Adesões municipais ao SNC (`LinhasComparadas`) | `adesoes-municipios.json` | PDF | transcrito |
| Adesão por porte (`BarrasRanking`) | `adesao-porte.json` | PDF | transcrito |
| Adesão dos estados (`MapaHexagonalCategorico`, painel) | `adesao-uf.json` | PDF | transcrito |
| Componentes do SNC por região (`TabelaBarras`) | `componentes-regiao.json` | PDF | transcrito |
| Componentes do SNC criados por ano (`LinhasPaineis`) | `componentes-ano.json` | PDF | transcrito |
| Paridade dos conselhos (`FaixasParticipacao`, horizontal) | `conselhos-paridade.json` | PDF | transcrito |

Os gráficos da narrativa seguem a seleção dos redatores de cada eixo
(documento "Seleção de gráficos para painel Cultura em Números"); os que
saíram da narrativa continuam no painel de dados. Os gráficos do SNC e dos
conselhos não têm tabela no repositório de dados e foram transcritos do PDF;
aparecem com o aviso de dados provisórios. Na tabela de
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
| Trabalhadores e participação (`LinhaParticipacao`, painel) | `trabalhadores.json` | 6.5 e 6.6 |
| Trabalhadores formais por setor (`LinhasComparadas`) | `trabalhadores-setores.json` | 6.7 |
| Informalidade EC × Brasil (`LinhasDiferenca`) | `informalidade.json` | 6.8 |
| Informalidade por UF e capital (`MapaHexagonal`) | `informalidade-uf.json` | 6.9.1, 6.9.2 e 6.8 (média) |
| Salário por setor (`LinhasComparadas`) | `salario-setores.json` | 6.17 |
| Remuneração por domínio (`BarrasRanking`) | `remuneracao-dominio.json` | 6.25_6.26 |
| Salário de mulheres e homens por domínio (`LinhasAntesDepois`, painel) | `salario-sexo-dominio.json` | 6.20 |
| Porte das empresas (`TabelaBarras`) | `porte-empresas.json` | 6.27 e 6.28_6.29 |

Ao atualizar os dados, confira os números citados nos textos de
`src/lib/eixos/eixo-6/index.ts`: eles não são recalculados.

### Eixos 3 e 4: de onde vêm os dados

Os JSON são gerados das tabelas dos repositórios de cada eixo. Com os
repositórios lado a lado:

```bash
npm run dados:eixo-3   # lê ../cultura-em-numeros-eixo-3/analytics/reports/capitulo-3/graficos
npm run dados:eixo-4   # lê ../cultura-em-numeros-eixo-4/analytics/outputs/csv
```

Os scripts só reescrevem os dados: as classes dos mapas (`breaks`) ficam como
estão no JSON. No Eixo 3, os gráficos de museus (`museus-*`) ainda não
têm tabela no repositório e seguem transcritos do arquivo diagramado
(`transcrito-pdf`).

Ao atualizar os dados, confira os números citados nos textos de
`src/lib/eixos/eixo-3/index.ts` e `eixo-4/index.ts`: eles não são recalculados.

## Bases de dados

A página `/bases` lista as bases usadas em cada eixo, com o órgão produtor, o
que foi extraído, onde aparece no caderno, a situação no DataCultura e os
gráficos do site que usam cada uma. O rodapé de cada eixo leva a ela já
filtrada (`/bases?eixo=<n>`).

Os dados são uma cópia de `src/lib/bases/bases.json` da planilha
[Bases_Cultura_em_Numeros_por_eixo](https://docs.google.com/spreadsheets/d/1tXLy-j3Q4BNbWpfztX6U7R8Hg1LeBKrYtJsHNquQ83s)
(aba "Bases por eixo"), feita em 9/12/2026. A planilha ainda não tem o Eixo 2.
Para atualizar, troque as linhas de `bases` no JSON e mantenha o campo
`termos` de cada base: são os nomes com que ela aparece na nota de fonte
(`source`) dos gráficos, e é por eles que a página liga a base aos gráficos do
mesmo eixo.

## Novo eixo

1. Crie `src/lib/eixos/eixo-<n>/index.ts` exportando um `EixoConfig`, com o
   gráfico de `destaque` para a página inicial e o `glossario`
   (em `eixo-<n>/glossario.ts`). Se o impresso tem arte de capa, exporte as
   formas em `eixo-<n>/capa.ts` e ligue-as em `capa`; sem ela, a capa mostra
   só o número.
2. Registre-o em `EIXOS`, em `src/lib/eixos/index.ts`.
3. Coloque os JSON em `static/data/eixo-<n>/`.
4. Troque `static/img/eixos/eixo-<n>.webp` pelo gráfico de destaque do eixo,
   sem textos (800 × 500).

O painel de dados (`/eixo/<n>/painel`), a exploração livre no fim de cada
gráfico e as páginas do eixo no build do Pages vêm junto, sem configuração.

Desde a 4.2.0, o design system tem paletas para os oito eixos (`pillarId`).

## Observações

- **SSR desligado.** O `sniic-design-system` é distribuído já compilado para o
  cliente, então os gráficos não renderizam no servidor; a aplicação roda como
  SPA (`export const ssr = false` em `src/routes/+layout.ts`).
- **Fontes.** Nos tokens `--font-*` de `src/lib/styles/global.css`: Rawline
  (texto corrido; CDN do gov.br), General Sans (títulos, números grandes, valores
  em destaque e gráficos; vem no `sniic-design-system`) e, só no número da capa
  de cada eixo, Luckiest Guy (Google Fonts). As duas externas são carregadas em
  `src/routes/+layout.svelte`.

## Pendências

- [ ] **Dados oficiais do SNC no Eixo 1.** Trocar os quatro JSON transcritos do
  PDF por tabelas da Plataforma do SNC e da MUNIC, geradas pelo `dados:eixo-1`.
- [ ] **Ordem das fitas.** O `FitasRanqueadasChart` sempre ranqueia as fitas
  (a maior em cima); o gráfico do PDF mantém uma ordem fixa. O layout do core
  já aceita `ranked: false`: falta expor a prop no componente do design system.
- [ ] **Fontes servidas por terceiros.** A Rawline vem da CDN do gov.br e a
  Luckiest Guy do Google Fonts, em `src/routes/+layout.svelte`; se algum sair do
  ar, o texto cai na fonte reserva.
  Resolver de um destes jeitos:
  - **Preferível:** incluir as fontes no `sniic-design-system`, como já acontece
    com a General Sans (`dist/typefaces/`), e importá-las de lá — assim todas as
    publicações do SNIIC usam os mesmos arquivos;
  - ou baixar os arquivos para `static/fonts/` e declarar os `@font-face` em
    `src/lib/styles/global.css`.

  Em ambos os casos, conferir a licença e os pesos usados: Rawline 400–800,
  Luckiest Guy 400.
