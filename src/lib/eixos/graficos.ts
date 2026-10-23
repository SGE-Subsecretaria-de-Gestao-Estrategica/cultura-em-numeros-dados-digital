import type { Component } from 'svelte';
import {
	BarrasRankingChart,
	BolhasComparadasChart,
	FaixasParticipacaoChart,
	FitasRanqueadasChart,
	LinhaParticipacaoChart,
	LinhasAntesDepoisChart,
	LinhasComparadasChart,
	LinhasDiferencaChart,
	MapaHexagonalCategoricoChart,
	MapaHexagonalChart,
	MapaUfChart,
	TabelaBarrasChart,
	BARRAS_RANKING_STEPS,
	BOLHAS_COMPARADAS_STEPS,
	FAIXAS_PARTICIPACAO_STEPS,
	FITAS_RANQUEADAS_STEPS,
	LINHA_PARTICIPACAO_STEPS,
	LINHAS_ANTES_DEPOIS_STEPS,
	LINHAS_COMPARADAS_STEPS,
	LINHAS_DIFERENCA_STEPS,
	MAPA_CLASSES_STEPS,
	MAPA_HEXAGONAL_STEPS,
	mapaHexagonalCategoricoSteps,
	tabelaBarrasSteps,
	type ChartStep,
	type MapaHexagonalCategoria,
	type TabelaBarrasColuna
} from 'sniic-design-system';
import LegendaMapaHexagonal from '#lib/components/LegendaMapaHexagonal.svelte';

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
};

const fixas = (steps: ChartStep[]) => () => steps;

const as = (c: unknown) => c as Component<Record<string, unknown>>;

export const GRAFICOS = {
	LinhaParticipacao: { componente: as(LinhaParticipacaoChart), etapas: fixas(LINHA_PARTICIPACAO_STEPS) },
	LinhasComparadas: { componente: as(LinhasComparadasChart), etapas: fixas(LINHAS_COMPARADAS_STEPS) },
	LinhasDiferenca: { componente: as(LinhasDiferencaChart), etapas: fixas(LINHAS_DIFERENCA_STEPS) },
	LinhasAntesDepois: { componente: as(LinhasAntesDepoisChart), etapas: fixas(LINHAS_ANTES_DEPOIS_STEPS) },
	BarrasRanking: { componente: as(BarrasRankingChart), etapas: fixas(BARRAS_RANKING_STEPS) },
	BolhasComparadas: { componente: as(BolhasComparadasChart), etapas: fixas(BOLHAS_COMPARADAS_STEPS) },
	FaixasParticipacao: { componente: as(FaixasParticipacaoChart), etapas: fixas(FAIXAS_PARTICIPACAO_STEPS) },
	FitasRanqueadas: { componente: as(FitasRanqueadasChart), etapas: fixas(FITAS_RANQUEADAS_STEPS) },
	MapaUf: { componente: as(MapaUfChart), etapas: fixas(MAPA_CLASSES_STEPS) },
	MapaHexagonal: {
		componente: as(MapaHexagonalChart),
		etapas: fixas(MAPA_HEXAGONAL_STEPS),
		legenda: as(LegendaMapaHexagonal)
	},
	MapaHexagonalCategorico: {
		componente: as(MapaHexagonalCategoricoChart),
		etapas: (props) => mapaHexagonalCategoricoSteps((props.categories as MapaHexagonalCategoria[] | undefined) ?? [])
	},
	TabelaBarras: {
		componente: as(TabelaBarrasChart),
		etapas: (props) =>
			tabelaBarrasSteps((props.columns as TabelaBarrasColuna[] | undefined) ?? [], {
				total: props.total !== undefined
			})
	}
} satisfies Record<string, Definicao>;

export type TipoGrafico = keyof typeof GRAFICOS;
