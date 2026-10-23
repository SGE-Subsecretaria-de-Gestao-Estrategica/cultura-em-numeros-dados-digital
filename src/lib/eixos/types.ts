import type { TipoGrafico } from './graficos.ts';

/**
 * Um parágrafo da narrativa, ligado a uma etapa do gráfico.
 *
 * Os gráficos do sniic-design-system revelam suas etapas cumulativamente
 * (`LINHAS_DIFERENCA_STEPS`, `MAPA_HEXAGONAL_STEPS`…). `etapa` diz qual delas
 * este parágrafo mostra; sem ela, vale a posição do parágrafo na lista. Assim
 * a narrativa pode pular etapas (uma quebra de série que não existe, uma
 * região que não precisa de comentário) ou fechar com `-1`, o gráfico inteiro.
 */
export type Passo = {
	/** Os trechos entre `**` saem em destaque: `'chegou a **44,6%** em 2024'`. */
	texto: string;
	etapa?: number;
	/**
	 * Série, categoria ou região que o gráfico realça neste parágrafo (a prop
	 * `highlight` do design system); as demais esmaecem.
	 */
	destaque?: string;
};

/** Um gráfico com scrollytelling. */
export type SecaoGrafico = {
	tipo: 'grafico';
	/**
	 * Identificador do gráfico e nome do arquivo de dados:
	 * `static/data/eixo-<n>/<id>.json`. Sem o arquivo, a seção mostra um
	 * aviso de dados pendentes.
	 */
	id: string;
	grafico: TipoGrafico;
	/**
	 * Props de texto e formatação (título, rótulos, `formatValue`…). As props
	 * de dados (`data`, `values`, `rows`…) vêm do JSON e são mescladas por cima.
	 */
	props: Record<string, unknown>;
	/** Props que valem só no desktop (largura ≥ 900px), por cima de `props`. */
	propsDesktop?: Record<string, unknown>;
	/**
	 * No desktop, estreita o gráfico até ele caber na altura da tela. Para
	 * gráficos cuja altura cresce com a largura, como os mapas.
	 */
	caberNaTela?: boolean;
	/**
	 * No desktop, dá mais largura ao gráfico e estreita a coluna de texto. Para
	 * gráficos com muitas colunas, como uma série longa de anos.
	 */
	largo?: boolean;
	/** Fundo decorativo atrás do texto do scroll: o padrão de pontos do impresso. */
	fundo?: 'pontos';
	passos: Passo[];
	/** Formato esperado do JSON, para o aviso de dados pendentes. */
	formatoDados: string;
};

/** Texto corrido entre os gráficos. */
export type SecaoTexto = {
	tipo: 'texto';
	titulo?: string;
	paragrafos: string[];
	/** Um número em destaque ao lado do texto. */
	destaque?: { valor: string; legenda: string };
};

export type Secao = SecaoGrafico | SecaoTexto;

export type Capitulo = {
	numero: number;
	/** A pergunta norteadora do capítulo. */
	pergunta: string;
	resumo: string;
	secoes: Secao[];
};

/**
 * Um item dos principais achados.
 *
 * Em `destaque`, os trechos entre `**` saem grandes, na cor de destaque do
 * eixo: `'**3,1%** a **3,6%** do PIB'`. O resto da linha sai em negrito.
 */
export type ItemAchado = {
	destaque: string;
	/** Linha em negrito logo abaixo, como um valor em reais. */
	complemento?: string;
	/** Texto explicativo, com a fonte entre parênteses quando houver. */
	texto?: string;
};

/** Um grupo de achados sob uma afirmação, como na publicação impressa. */
export type GrupoAchados = {
	titulo: string;
	itens: ItemAchado[];
};

export type EixoConfig = {
	numero: number;
	titulo: string;
	/** Paleta do design system. Hoje só existem as dos eixos 1 e 6. */
	pillarId: number;
	abertura: string[];
	achados: GrupoAchados[];
	capitulos: Capitulo[];
	fechamento: { titulo: string; paragrafos: string[] };
	fontes: string;
};

/** Eixos ainda sem narrativa: só aparecem no índice. */
export type EixoResumo = {
	numero: number;
	titulo: string;
	disponivel: boolean;
};

/** O JSON de dados de um gráfico. */
export type ArquivoDados = {
	/** Procedência dos números: `oficial` ou `transcrito-pdf` (provisório). */
	status: 'oficial' | 'transcrito-pdf';
	nota?: string;
	/** Props de dados do componente (`data`, `values`, `rows`, `reference`…). */
	props: Record<string, unknown>;
};
