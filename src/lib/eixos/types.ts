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
	/**
	 * Colunas (o `label` delas nos dados) cujo total aparece neste parágrafo
	 * no celular, quando a seção tem `valoresSoNoDestaque`.
	 */
	valores?: string[];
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
	/** Props que valem só no celular (largura < 900px), por cima de `props`. */
	propsCelular?: Record<string, unknown>;
	/**
	 * No celular, soma as colunas de `data` de N em N (a partir da última),
	 * para uma série longa caber na tela. Os `valores` dos passos que citam
	 * uma coluna somada passam a apontar para o grupo dela.
	 */
	agruparNoCelular?: number;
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
	/**
	 * No celular, esconde os totais das colunas e só mostra os das colunas
	 * que o passo cita em `valores`. Para séries longas demais para rotular
	 * cada coluna numa tela estreita. Por ora, só as `FitasRanqueadas`.
	 */
	valoresSoNoDestaque?: boolean;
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
	/** Sem a forma decorativa (o sol do SNIIC) atrás do texto. */
	semForma?: boolean;
};

export type Secao = SecaoGrafico | SecaoTexto;

/**
 * Um gráfico que só aparece no painel de dados, sem narrativa: complementa os
 * do capítulo com outro recorte dos mesmos temas.
 */
export type GraficoPainel = Omit<SecaoGrafico, 'tipo' | 'passos' | 'fundo' | 'valoresSoNoDestaque' | 'caberNaTela' | 'largo'>;

export type Capitulo = {
	numero: number;
	/** A pergunta norteadora do capítulo. */
	pergunta: string;
	resumo: string;
	secoes: Secao[];
	/** Gráficos a mais do capítulo, só no painel de dados, depois dos da narrativa. */
	painel?: GraficoPainel[];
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

/** Um verbete do glossário do eixo. A página os põe em ordem alfabética. */
export type TermoGlossario = {
	termo: string;
	/** Sigla pela qual o termo aparece no texto e nos gráficos, como `RCL`. */
	sigla?: string;
	definicao: string;
};

/** Uma forma da arte da capa: um caminho SVG, preenchido ou só contornado. */
export type FormaCapa = { d: string; fill?: string; stroke?: string; strokeWidth?: number };

/**
 * A arte da capa de um eixo, como na abertura do impresso: formas atrás do
 * número, "Eixo" no canto, na tinta do eixo, e o número grande em branco sobre a cor do
 * eixo. Coordenadas da página diagramada; `largura` e `altura` são a área
 * mostrada, e as formas podem sair dela pelas bordas.
 */
export type ArteCapa = {
	largura: number;
	altura: number;
	/** "Eixo", em General Sans Bold: início da linha de base e tamanho. */
	rotulo: { x: number; y: number; tamanho: number };
	/** O número, em Helvetica: início da linha de base e tamanho. */
	numero: { x: number; y: number; tamanho: number };
	formas: FormaCapa[];
};

export type EixoConfig = {
	numero: number;
	titulo: string;
	/** Paleta do design system. Hoje só existem as dos eixos 1 e 6. */
	pillarId: number;
	abertura: string[];
	/**
	 * A arte da capa, quando o impresso tem uma própria (Eixos 1, 3, 4 e 6). Sem ela, a
	 * capa mostra o número na Luckiest Guy.
	 */
	capa?: ArteCapa;
	achados: GrupoAchados[];
	/** Sem as formas decorativas (o sol do SNIIC) atrás dos principais achados. */
	achadosSemForma?: boolean;
	capitulos: Capitulo[];
	/**
	 * O gráfico que representa o eixo na página inicial, completo, com um
	 * parágrafo que resume o que ele mostra (os trechos entre `**` em destaque).
	 * Pode ser um gráfico da narrativa ou do painel; `titulo` e `subtitulo`
	 * trocam os dele só na página inicial.
	 */
	destaque: { grafico: string; texto: string; titulo?: string; subtitulo?: string };
	fechamento: { titulo: string; paragrafos: string[] };
	/** Os termos, siglas e fontes que aparecem no eixo, explicados. */
	glossario: TermoGlossario[];
	fontes: string;
	/** A publicação impressa do eixo, em PDF (link do Google Drive). */
	pdf?: string;
};

/** Eixos ainda sem narrativa: só aparecem no índice. */
export type EixoResumo = {
	numero: number;
	titulo: string;
	disponivel: boolean;
	/** A publicação impressa do eixo, em PDF, quando já existe. */
	pdf?: string;
};

/** O JSON de dados de um gráfico. */
export type ArquivoDados = {
	/** Procedência dos números: `oficial` ou `transcrito-pdf` (provisório). */
	status: 'oficial' | 'transcrito-pdf';
	nota?: string;
	/** Props de dados do componente (`data`, `values`, `rows`, `reference`…). */
	props: Record<string, unknown>;
};
