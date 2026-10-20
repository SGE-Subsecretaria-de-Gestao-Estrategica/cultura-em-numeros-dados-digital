# cultura-em-numeros-dados-digital

Publicação digital do **Cultura em Números** com data storytelling, construída em
SvelteKit + TypeScript + Vite sobre o
[`sniic-design-system`](https://www.npmjs.com/package/sniic-design-system).

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # svelte-check / TypeScript
npm run build    # build de produção
```

## Estrutura

```
src/
  lib/
    eixos/
      types.ts              formato de um eixo: capítulos, seções, passos
      graficos.ts           gráficos do design system disponíveis e suas etapas
      index.ts              lista dos 8 eixos e carregamento dos dados
      eixo-6/index.ts       narrativa do Eixo 6
    components/
      Scrolly.svelte        gráfico fixo + passos de texto
      SecaoGrafico.svelte   liga configuração, dados e etapas; mostra "dados pendentes"
    format.ts               formatadores pt-BR
  routes/
    +page.svelte            índice dos eixos
    eixo/[numero]/          página de cada eixo
static/data/eixo-6/*.json   dados de cada gráfico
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
  se uma etapa não existir.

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

### Eixo 6: situação dos dados

| Gráfico | Arquivo | Situação |
|---|---|---|
| Trabalhadores e participação (`LinhaParticipacao`) | `trabalhadores.json` | transcrito do PDF |
| Informalidade EC × Brasil (`LinhasDiferenca`) | `informalidade.json` | transcrito do PDF |
| Informalidade por UF e capital (`MapaHexagonal`) | `informalidade-uf.json` | transcrito do PDF |
| Salário por setor (`LinhasComparadas`) | `salario-setores.json` | **pendente** (o PDF só rotula alguns anos) |
| Salário de mulheres e homens por domínio (`LinhasAntesDepois`) | `salario-sexo-dominio.json` | transcrito do PDF |
| Porte das empresas (`TabelaBarras`) | `porte-empresas.json` | transcrito do PDF |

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
