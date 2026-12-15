import type { Component } from 'svelte';
import {
	BarrasRankingChart,
	BolhasComparadasChart,
	BolhasMatrizChart,
	FaixasParticipacaoChart,
	FitasRanqueadasChart,
	LinhaParticipacaoChart,
	LinhasAntesDepoisChart,
	LinhasComparadasChart,
	LinhasDiferencaChart,
	LinhasPaineisChart,
	MapaHexagonalCategoricoChart,
	MapaHexagonalChart,
	MapaHexagonalClassesChart,
	MapaUfChart,
	PontosCoberturaChart,
	TabelaBarrasChart,
	getCategoricalColor,
	BARRAS_RANKING_STEPS,
	BOLHAS_COMPARADAS_STEPS,
	BOLHAS_MATRIZ_STEPS,
	FAIXAS_PARTICIPACAO_STEPS,
	FITAS_RANQUEADAS_STEPS,
	LINHA_PARTICIPACAO_STEPS,
	LINHAS_ANTES_DEPOIS_STEPS,
	LINHAS_COMPARADAS_STEPS,
	LINHAS_DIFERENCA_STEPS,
	LINHAS_PAINEIS_STEPS,
	MAPA_CLASSES_STEPS,
	MAPA_HEXAGONAL_STEPS,
	PONTOS_COBERTURA_STEPS,
	mapaHexagonalCategoricoSteps,
	tabelaBarrasSteps,
	type ChartStep,
	type MapaHexagonalCategoria,
	type TabelaBarrasColuna
} from 'sniic-design-system';
import LegendaMapaHexagonal from '#lib/components/LegendaMapaHexagonal.svelte';
import { EIXO_PADRAO, paletaDoEixo, temaDoEixo } from '#lib/tema.ts';
import {
	antesDepois,
	barrasPorCategoria,
	colunasPorSerie,
	linhasPorGrupo,
	matrizDeBolhas,
	paineisDeLinhas,
	participacoesComparadas,
	pontosPorRecorte,
	tabelaDeBarras,
	ufComDoisValores,
	ufComValor,
	ufPorCategoria,
	valorEParticipacao,
	type Adaptador
} from './tabelas.ts';

/**
 * Os gráficos interativos do design system que a narrativa usa. Para usar
 * outro, acrescente-o aqui com suas etapas.
 */
export type Definicao = {
	// As declarações do pacote tipam os componentes como `SvelteComponent`
	// genérico, sem props; o contrato de cada um está em `data.d.ts`.
	componente: Component<Record<string, unknown>>;
	/** Etapas do gráfico, a partir das props já mescladas. */
	etapas: (props: Record<string, unknown>) => ChartStep[];
	/**
	 * Legenda que o gráfico não desenha, como componente à parte; recebe as
	 * mesmas props dele. A seção a põe ao lado do gráfico ou abaixo dele.
	 */
	legenda?: Component<Record<string, unknown>>;
	/**
	 * O que o leitor pode realçar ao explorar o gráfico livremente, depois do
	 * último passo: cada `id` é um valor da prop `highlight`. Sem a função, ou
	 * com uma lista vazia, a exploração fica só no tooltip.
	 */
	destaques?: (props: Record<string, unknown>) => Opcao[];
	/**
	 * Os dados como tabela, para o painel de dados, com filtros e ordenação
	 * (veja `tabelas.ts`). Todo gráfico precisa de um.
	 */
	tabela: Adaptador;
	/**
	 * A cor de cada série ou grupo no gráfico, pelo id da série ou pelo valor
	 * do grupo: os chips do painel usam a mesma cor.
	 */
	cores?: (props: Record<string, unknown>) => Record<string, string>;
	/**
	 * Junta às props de dados o que é apresentação e fica na configuração,
	 * como a cor de cada linha: o JSON traz só os dados. Roda logo depois da
	 * mescla da configuração com o JSON.
	 */
	preparar?: (props: Record<string, unknown>) => Record<string, unknown>;
};

/** As props do gráfico já preparadas, ou as mesmas quando ele não prepara nada. */
export const prepararProps = (definicao: Definicao, props: Record<string, unknown>) =>
	definicao.preparar?.(props) ?? props;

/** Uma série, categoria ou linha que a exploração livre deixa realçar. */
export type Opcao = { id: string; label: string };

const fixas = (steps: ChartStep[]) => () => steps;

const as = (c: unknown) => c as Component<Record<string, unknown>>;

const lista = (props: Record<string, unknown>, nome: string) => (props[nome] as Record<string, unknown>[] | undefined) ?? [];
const unicos = (ids: unknown[]): Opcao[] => [...new Set(ids.map(String))].map((id) => ({ id, label: id }));

/** As séries de `keys`, com o nome de `labels`. */
const porChaves = (props: Record<string, unknown>): Opcao[] => {
	const labels = (props.labels as Record<string, string> | undefined) ?? {};
	return ((props.keys as string[] | undefined) ?? []).map((id) => ({ id, label: labels[id] ?? id }));
};
/** Os mapas realçam por região. */
const regioes = (): Opcao[] => unicos(['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul']);
/** Um valor de cada linha de `nome` (`data`, `rows`…), sem repetir. */
const porCampo = (nome: string, campo: string) => (props: Record<string, unknown>) =>
	unicos(lista(props, nome).map((d) => d[campo]));

/**
 * Séries de `keys`: a cor de `colors` ou, sem ela, a da paleta categórica do
 * tema pela posição, a mesma regra dos gráficos (`seriesColors` no pacote).
 */
const coresPorChave = (props: Record<string, unknown>) => {
	const keys = (props.keys as string[] | undefined) ?? [];
	const colors = props.colors as string[] | undefined;
	const tema = temaDoEixo(Number(props.pillarId ?? EIXO_PADRAO));
	return Object.fromEntries(
		keys.map((k, i) => [k, colors?.length ? colors[i % colors.length] : getCategoricalColor(i, tema)])
	);
};
/** Linhas comparadas: o grupo em destaque na secundária do eixo, os demais na principal. */
const coresPorDestaque = (props: Record<string, unknown>) => {
	const paleta = paletaDoEixo(Number(props.pillarId ?? EIXO_PADRAO));
	const grupos = lista(props, 'data').map((d) => String(d.group));
	const destaque = (props.featured as string | undefined) ?? grupos[0];
	return Object.fromEntries(grupos.map((g) => [g, g === destaque ? paleta.secondary : paleta.primary]));
};

/** Mapa por categoria: a cor que cada categoria traz em `categories`, quando traz. */
const coresPorCategoria = (props: Record<string, unknown>) =>
	Object.fromEntries(
		((props.categories as MapaHexagonalCategoria[] | undefined) ?? []).flatMap((c) => (c.color ? [[c.label, c.color]] : []))
	);

/**
 * Pinta cada linha com a cor que a configuração dá ao seu `label` em
 * `coresDasLinhas`: as cores ficam na configuração, e não no JSON de dados.
 */
const coresDasLinhas = (props: Record<string, unknown>) => {
	const cores = props.coresDasLinhas as Record<string, string> | undefined;
	if (!cores) return props;
	const rows = (props.rows as { label: string; color?: string }[] | undefined) ?? [];
	return { ...props, rows: rows.map((r) => (cores[r.label] ? { ...r, color: cores[r.label] } : r)) };
};

/** A cor de cada linha que traz a sua, como as fontes da matriz de bolhas. */
const coresPorLinha = (props: Record<string, unknown>) =>
	Object.fromEntries(
		((props.rows as { label: string; color?: string }[] | undefined) ?? []).flatMap((r) =>
			r.color ? [[r.label, r.color]] : []
		)
	);

export const GRAFICOS = {
	LinhaParticipacao: {
		componente: as(LinhaParticipacaoChart),
		etapas: fixas(LINHA_PARTICIPACAO_STEPS),
		tabela: valorEParticipacao
	},
	LinhasComparadas: {
		componente: as(LinhasComparadasChart),
		etapas: fixas(LINHAS_COMPARADAS_STEPS),
		destaques: porCampo('data', 'group'),
		tabela: linhasPorGrupo,
		cores: coresPorDestaque
	},
	LinhasDiferenca: {
		componente: as(LinhasDiferencaChart),
		etapas: fixas(LINHAS_DIFERENCA_STEPS),
		destaques: porCampo('data', 'group'),
		tabela: linhasPorGrupo
	},
	LinhasAntesDepois: {
		componente: as(LinhasAntesDepoisChart),
		etapas: fixas(LINHAS_ANTES_DEPOIS_STEPS),
		destaques: porCampo('data', 'label'),
		tabela: antesDepois
	},
	LinhasPaineis: {
		componente: as(LinhasPaineisChart),
		etapas: fixas(LINHAS_PAINEIS_STEPS),
		destaques: porCampo('panels', 'label'),
		tabela: paineisDeLinhas
	},
	BarrasRanking: {
		componente: as(BarrasRankingChart),
		etapas: fixas(BARRAS_RANKING_STEPS),
		destaques: porCampo('data', 'label'),
		tabela: barrasPorCategoria
	},
	BolhasComparadas: {
		componente: as(BolhasComparadasChart),
		etapas: fixas(BOLHAS_COMPARADAS_STEPS),
		tabela: participacoesComparadas
	},
	BolhasMatriz: {
		componente: as(BolhasMatrizChart),
		etapas: fixas(BOLHAS_MATRIZ_STEPS),
		destaques: porCampo('rows', 'label'),
		tabela: matrizDeBolhas,
		cores: coresPorLinha,
		preparar: coresDasLinhas
	},
	FaixasParticipacao: {
		componente: as(FaixasParticipacaoChart),
		etapas: fixas(FAIXAS_PARTICIPACAO_STEPS),
		destaques: porChaves,
		tabela: colunasPorSerie,
		cores: coresPorChave
	},
	FitasRanqueadas: {
		componente: as(FitasRanqueadasChart),
		etapas: fixas(FITAS_RANQUEADAS_STEPS),
		destaques: porChaves,
		tabela: colunasPorSerie,
		cores: coresPorChave
	},
	PontosCobertura: {
		componente: as(PontosCoberturaChart),
		etapas: fixas(PONTOS_COBERTURA_STEPS),
		destaques: porCampo('data', 'label'),
		tabela: pontosPorRecorte
	},
	MapaUf: { componente: as(MapaUfChart), etapas: fixas(MAPA_CLASSES_STEPS), tabela: ufComValor },
	MapaHexagonal: {
		componente: as(MapaHexagonalChart),
		etapas: fixas(MAPA_HEXAGONAL_STEPS),
		legenda: as(LegendaMapaHexagonal),
		destaques: regioes,
		tabela: ufComDoisValores
	},
	MapaHexagonalClasses: {
		componente: as(MapaHexagonalClassesChart),
		etapas: fixas(MAPA_CLASSES_STEPS),
		destaques: regioes,
		tabela: ufComValor
	},
	MapaHexagonalCategorico: {
		componente: as(MapaHexagonalCategoricoChart),
		etapas: (props) => mapaHexagonalCategoricoSteps((props.categories as MapaHexagonalCategoria[] | undefined) ?? []),
		destaques: regioes,
		tabela: ufPorCategoria,
		cores: coresPorCategoria
	},
	TabelaBarras: {
		componente: as(TabelaBarrasChart),
		etapas: (props) =>
			tabelaBarrasSteps((props.columns as TabelaBarrasColuna[] | undefined) ?? [], {
				total: props.total !== undefined
			}),
		destaques: porCampo('rows', 'label'),
		tabela: tabelaDeBarras
	}
} satisfies Record<string, Definicao>;

export type TipoGrafico = keyof typeof GRAFICOS;
