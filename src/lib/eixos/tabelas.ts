/**
 * Os dados de cada gráfico como tabela, para o painel de dados: colunas com
 * tipo e formato, uma linha por registro, e o caminho de volta, das linhas
 * que sobram depois dos filtros e da ordenação para as props do gráfico.
 *
 * Cada forma de dados do design system tem um adaptador; `graficos.ts` liga
 * cada gráfico ao seu.
 */

export type ColunaTabela = {
	id: string;
	label: string;
	tipo: 'texto' | 'numero';
	/** Como o valor aparece na tabela; sem ele, o número em pt-BR. */
	formato?: (v: number) => string;
};

/** Uma linha da tabela; `_i` é a posição do registro nos dados originais. */
export type LinhaTabela = Record<string, string | number | null> & { _i: number };

export type Tabela = {
	colunas: ColunaTabela[];
	linhas: LinhaTabela[];
	/** A coluna de tempo (anos), que vira o filtro de período. */
	tempo?: string;
	/** Colunas de texto que viram filtros de escolha (região, grupo…). */
	filtros: string[];
	/**
	 * Valores de um filtro que ficam sempre no gráfico, como a série em
	 * destaque e a de referência das linhas: tirá-las desmontaria o gráfico.
	 */
	fixos?: Record<string, string[]>;
	/**
	 * Se a ordem da tabela vale para o gráfico. Nas séries no tempo, não: o
	 * gráfico segue a ordem dos anos, qualquer que seja a da tabela.
	 */
	ordenaGrafico: boolean;
	/**
	 * Se o gráfico acompanha os filtros. Nos mapas, as UFs filtradas ficam
	 * vazias, e a legenda reconta as que sobram.
	 */
	filtraGrafico: boolean;
	/**
	 * Colunas que são séries do gráfico (as fitas, as faixas): o leitor pode
	 * tirá-las do gráfico e da tabela. A coluna `_total` soma só as que ficam.
	 */
	series?: string[];
};

export type Adaptador = {
	tabela: (props: Record<string, unknown>) => Tabela;
	/**
	 * As props do gráfico só com as linhas mantidas, na ordem delas, e só com
	 * as `series` visíveis, quando a tabela tem séries.
	 */
	recompor: (props: Record<string, unknown>, linhas: LinhaTabela[], series?: string[]) => Record<string, unknown>;
};

type Registro = Record<string, unknown>;

const lista = (props: Registro, nome: string) => (props[nome] as Registro[] | undefined) ?? [];
const texto = (props: Registro, nome: string, padrao: string) => (props[nome] as string | undefined) ?? padrao;
const formato = (props: Registro, nome = 'formatValue') => props[nome] as ((v: number) => string) | undefined;
const pct = (v: number) => `${(v * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`;

/** Os registros originais das linhas mantidas, na ordem delas. */
const registros = (props: Registro, nome: string, linhas: LinhaTabela[]) => {
	const todos = lista(props, nome);
	return linhas.map((l) => todos[l._i]);
};

const REGIOES: Record<string, string> = {
	AC: 'Norte', AM: 'Norte', AP: 'Norte', PA: 'Norte', RO: 'Norte', RR: 'Norte', TO: 'Norte',
	AL: 'Nordeste', BA: 'Nordeste', CE: 'Nordeste', MA: 'Nordeste', PB: 'Nordeste', PE: 'Nordeste',
	PI: 'Nordeste', RN: 'Nordeste', SE: 'Nordeste',
	DF: 'Centro-Oeste', GO: 'Centro-Oeste', MS: 'Centro-Oeste', MT: 'Centro-Oeste',
	ES: 'Sudeste', MG: 'Sudeste', RJ: 'Sudeste', SP: 'Sudeste',
	PR: 'Sul', RS: 'Sul', SC: 'Sul'
};

/** `data: { label, values }[]` — colunas de séries empilhadas (fitas, faixas). */
export const colunasPorSerie: Adaptador = {
	tabela(props) {
		const keys = (props.keys as string[] | undefined) ?? [];
		const labels = (props.labels as Record<string, string> | undefined) ?? {};
		const fmt = formato(props);
		const data = lista(props, 'data') as { label: string; values: Record<string, number> }[];
		return {
			colunas: [
				{ id: 'label', label: 'Ano', tipo: 'texto' },
				...keys.map((k) => ({ id: k, label: labels[k] ?? k, tipo: 'numero' as const, formato: fmt })),
				{ id: '_total', label: 'Total', tipo: 'numero', formato: fmt }
			],
			linhas: data.map((d, _i) => ({
				_i,
				label: d.label,
				...Object.fromEntries(keys.map((k) => [k, d.values[k] ?? 0])),
				_total: keys.reduce((s, k) => s + (d.values[k] ?? 0), 0)
			})),
			tempo: 'label',
			filtros: [],
			ordenaGrafico: false,
			filtraGrafico: true,
			series: keys
		};
	},
	recompor(props, linhas, series) {
		const keys = (props.keys as string[] | undefined) ?? [];
		const colors = props.colors as string[] | undefined;
		const visiveis = series ?? keys;
		return {
			...props,
			keys: keys.filter((k) => visiveis.includes(k)),
			// Cada série leva a sua cor, e não a da posição que passou a ocupar.
			...(colors && { colors: colors.filter((_, i) => visiveis.includes(keys[i])) }),
			data: registros(props, 'data', [...linhas].sort((a, b) => a._i - b._i))
		};
	}
};

/** `data: { group, year, value }[]` — uma linha por grupo ao longo dos anos. */
export const linhasPorGrupo: Adaptador = {
	tabela(props) {
		const data = lista(props, 'data') as { group: string; year: number; value: number }[];
		const fixos = [props.featured, props.baseline].filter((g): g is string => typeof g === 'string');
		return {
			colunas: [
				{ id: 'group', label: 'Grupo', tipo: 'texto' },
				{ id: 'year', label: 'Ano', tipo: 'texto' },
				{
					id: 'value',
					label: texto(props, 'valueLabel', texto(props, 'measureLabel', 'Valor')),
					tipo: 'numero',
					// Sem formato próprio, os valores entre 0 e 1 são taxas.
					formato: formato(props) ?? (data.every((d) => d.value <= 1) ? pct : undefined)
				}
			],
			linhas: data.map((d, _i) => ({ _i, group: d.group, year: String(d.year), value: d.value })),
			tempo: 'year',
			filtros: ['group'],
			fixos: { group: fixos },
			ordenaGrafico: false,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({
		...props,
		data: registros(props, 'data', [...linhas].sort((a, b) => a._i - b._i))
	})
};

/** `panels: { label, values[] }[]` com `years` — um painel de linha por grupo. */
export const paineisDeLinhas: Adaptador = {
	tabela(props) {
		const years = (props.years as number[] | undefined) ?? [];
		const panels = lista(props, 'panels') as { label: string; values: (number | null)[] }[];
		return {
			colunas: [
				{ id: 'label', label: texto(props, 'panelLabel', 'Grupo'), tipo: 'texto' },
				{ id: 'year', label: 'Ano', tipo: 'texto' },
				{ id: 'value', label: texto(props, 'valueLabel', 'Valor'), tipo: 'numero', formato: formato(props) }
			],
			// `_i` aponta para o painel; o ano diz qual valor dele.
			linhas: panels.flatMap((p, _i) => years.map((y, j) => ({ _i, label: p.label, year: String(y), value: p.values[j] ?? null }))),
			tempo: 'year',
			filtros: ['label'],
			ordenaGrafico: false,
			filtraGrafico: true
		};
	},
	recompor(props, linhas) {
		const years = (props.years as number[] | undefined) ?? [];
		const panels = lista(props, 'panels') as { label: string; values: (number | null)[] }[];
		const anos = years.filter((y) => linhas.some((l) => l.year === String(y)));
		const paineis = [...new Set(linhas.map((l) => l._i))].sort((a, b) => a - b);
		return {
			...props,
			years: anos,
			panels: paineis.map((i) => ({ ...panels[i], values: anos.map((y) => panels[i].values[years.indexOf(y)] ?? null) }))
		};
	}
};

/** `rows: { label, values[] }[]` com `columns` — uma bolha por linha e coluna. */
export const matrizDeBolhas: Adaptador = {
	tabela(props) {
		const rows = lista(props, 'rows') as { label: string; values: number[] }[];
		const colunas = (props.columns as string[] | undefined) ?? [];
		return {
			colunas: [
				{ id: 'label', label: texto(props, 'rowLabel', 'Categoria'), tipo: 'texto' },
				...colunas.map((c, j) => ({ id: `c${j}`, label: c, tipo: 'numero' as const, formato: formato(props) }))
			],
			linhas: rows.map((r, _i) => ({
				_i,
				label: r.label,
				...Object.fromEntries(colunas.map((_, j) => [`c${j}`, r.values[j] ?? null]))
			})),
			filtros: [],
			ordenaGrafico: true,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({ ...props, rows: registros(props, 'rows', linhas) })
};

/** `data: { year, value, share }[]` — um valor e sua participação no total. */
export const valorEParticipacao: Adaptador = {
	tabela(props) {
		const data = lista(props, 'data') as { year: number; value: number; share: number }[];
		return {
			colunas: [
				{ id: 'year', label: 'Ano', tipo: 'texto' },
				{ id: 'value', label: texto(props, 'valueLabel', 'Valor'), tipo: 'numero' },
				{ id: 'share', label: texto(props, 'shareLabel', 'Participação'), tipo: 'numero', formato: pct }
			],
			linhas: data.map((d, _i) => ({ _i, year: String(d.year), value: d.value, share: d.share })),
			tempo: 'year',
			filtros: [],
			ordenaGrafico: false,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({
		...props,
		data: registros(props, 'data', [...linhas].sort((a, b) => a._i - b._i))
	})
};

/** `data: { label, value }[]` — uma barra por categoria. */
export const barrasPorCategoria: Adaptador = {
	tabela(props) {
		const data = lista(props, 'data') as { label: string; value: number }[];
		return {
			colunas: [
				{ id: 'label', label: texto(props, 'categoryLabel', 'Categoria'), tipo: 'texto' },
				{ id: 'value', label: texto(props, 'valueLabel', 'Valor'), tipo: 'numero', formato: formato(props) }
			],
			linhas: data.map((d, _i) => ({ _i, label: d.label, value: d.value })),
			filtros: [],
			ordenaGrafico: true,
			filtraGrafico: true
		};
	},
	// `sort: 'none'`: o gráfico segue a ordem da tabela.
	recompor: (props, linhas) => ({ ...props, sort: 'none', data: registros(props, 'data', linhas) })
};

/** `data: { label, value, group? }[]` — categorias em blocos (rede, etapa, localização…). */
export const pontosPorRecorte: Adaptador = {
	tabela(props) {
		const data = lista(props, 'data') as { label: string; value: number; group?: string }[];
		return {
			colunas: [
				{ id: 'group', label: texto(props, 'groupLabel', 'Recorte'), tipo: 'texto' },
				{ id: 'label', label: texto(props, 'categoryLabel', 'Categoria'), tipo: 'texto' },
				{ id: 'value', label: texto(props, 'valueLabel', 'Valor'), tipo: 'numero', formato: formato(props) }
			],
			linhas: data.map((d, _i) => ({ _i, group: d.group ?? '', label: d.label, value: d.value })),
			filtros: ['group'],
			ordenaGrafico: true,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({ ...props, sort: 'none', data: registros(props, 'data', linhas) })
};

/** `data: { label, before, after }[]` — a mesma medida em dois momentos ou grupos. */
export const antesDepois: Adaptador = {
	tabela(props) {
		const data = lista(props, 'data') as { label: string; before: number; after: number }[];
		const fmt = formato(props);
		return {
			colunas: [
				{ id: 'label', label: texto(props, 'categoryLabel', 'Categoria'), tipo: 'texto' },
				{ id: 'before', label: texto(props, 'beforeLabel', 'Antes'), tipo: 'numero', formato: fmt },
				{ id: 'after', label: texto(props, 'afterLabel', 'Depois'), tipo: 'numero', formato: fmt },
				{ id: 'diff', label: 'Diferença', tipo: 'numero', formato: formato(props, 'formatChange') ?? fmt }
			],
			linhas: data.map((d, _i) => ({ _i, label: d.label, before: d.before, after: d.after, diff: d.after - d.before })),
			filtros: [],
			ordenaGrafico: true,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({ ...props, sort: 'none', data: registros(props, 'data', linhas) })
};

/** `rows: { label, note, values[] }[]` com `columns` — uma tabela de barras. */
export const tabelaDeBarras: Adaptador = {
	tabela(props) {
		const rows = lista(props, 'rows') as { label: string; values: (number | null)[] }[];
		const colunas = lista(props, 'columns') as { label: string; format?: (v: number) => string }[];
		return {
			colunas: [
				{ id: 'label', label: texto(props, 'rowLabel', 'Categoria'), tipo: 'texto' },
				...colunas.map((c, j) => ({
					id: `c${j}`,
					label: c.label,
					tipo: 'numero' as const,
					formato: c.format ?? formato(props)
				}))
			],
			linhas: rows.map((r, _i) => ({
				_i,
				label: r.label,
				...Object.fromEntries(colunas.map((_, j) => [`c${j}`, r.values[j] ?? null]))
			})),
			filtros: [],
			ordenaGrafico: true,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({ ...props, sortBy: null, rows: registros(props, 'rows', linhas) })
};

/** `values: { uf, category }[]` — mapa por categoria. */
export const ufPorCategoria: Adaptador = {
	tabela(props) {
		const values = lista(props, 'values') as { uf: string; category: string }[];
		return {
			colunas: [
				{ id: 'uf', label: 'UF', tipo: 'texto' },
				{ id: 'regiao', label: 'Região', tipo: 'texto' },
				{ id: 'category', label: texto(props, 'categoryLabel', 'Categoria'), tipo: 'texto' }
			],
			linhas: values.map((v, _i) => ({ _i, uf: v.uf, regiao: REGIOES[v.uf] ?? '', category: v.category })),
			filtros: ['regiao', 'category'],
			ordenaGrafico: false,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({ ...props, values: registros(props, 'values', linhas) })
};

/** `values: { uf, a, b }[]` — mapa com dois valores por UF. */
export const ufComDoisValores: Adaptador = {
	tabela(props) {
		const values = lista(props, 'values') as { uf: string; a: number; b?: number | null }[];
		const fmt = formato(props);
		return {
			colunas: [
				{ id: 'uf', label: 'UF', tipo: 'texto' },
				{ id: 'regiao', label: 'Região', tipo: 'texto' },
				{ id: 'a', label: texto(props, 'aLabel', 'A'), tipo: 'numero', formato: fmt },
				{ id: 'b', label: texto(props, 'bLabel', 'B'), tipo: 'numero', formato: fmt }
			],
			linhas: values.map((v, _i) => ({ _i, uf: v.uf, regiao: REGIOES[v.uf] ?? '', a: v.a, b: v.b ?? null })),
			filtros: ['regiao'],
			ordenaGrafico: false,
			filtraGrafico: true
		};
	},
	recompor(props, linhas) {
		const regioes = new Set(linhas.map((l) => String(l.regiao)));
		return {
			...props,
			values: registros(props, 'values', linhas),
			// Com regiões filtradas, o contorno de destaque vai para as que ficaram.
			...(regioes.size < new Set(Object.values(REGIOES)).size && { emphasizedRegions: [...regioes] })
		};
	}
};

/** `values: { uf, value }[]` — mapa com um valor por UF. */
export const ufComValor: Adaptador = {
	tabela(props) {
		const values = lista(props, 'values') as { uf: string; value: number }[];
		return {
			colunas: [
				{ id: 'uf', label: 'UF', tipo: 'texto' },
				{ id: 'regiao', label: 'Região', tipo: 'texto' },
				{ id: 'value', label: texto(props, 'valueLabel', 'Valor'), tipo: 'numero', formato: formato(props) }
			],
			linhas: values.map((v, _i) => ({ _i, uf: v.uf, regiao: REGIOES[v.uf] ?? '', value: v.value })),
			filtros: ['regiao'],
			ordenaGrafico: false,
			filtraGrafico: true
		};
	},
	recompor: (props, linhas) => ({ ...props, values: registros(props, 'values', linhas) })
};

/** `data: { scope, category, share }[]` — participações de um grupo e de uma referência. */
export const participacoesComparadas: Adaptador = {
	tabela(props) {
		const data = lista(props, 'data') as { scope: string; category: string; share: number }[];
		const escopos = (props.scopeLabels as Record<string, string> | undefined) ?? { grupo: 'Grupo', referencia: 'Referência' };
		return {
			colunas: [
				{ id: 'category', label: texto(props, 'categoryLabel', 'Categoria'), tipo: 'texto' },
				{ id: 'scope', label: 'Recorte', tipo: 'texto' },
				{ id: 'share', label: 'Participação', tipo: 'numero', formato: pct }
			],
			linhas: data.map((d, _i) => ({ _i, category: d.category, scope: escopos[d.scope] ?? d.scope, share: d.share })),
			filtros: [],
			ordenaGrafico: false,
			filtraGrafico: false
		};
	},
	recompor: (props) => props
};
