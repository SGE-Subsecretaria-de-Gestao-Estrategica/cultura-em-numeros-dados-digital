/** Formatadores pt-BR usados nas props dos gráficos. */

const num = (casas: number) =>
	new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

/** 0,446 → "44,6%" */
export const pct = (casas = 1) => (v: number) => `${num(casas).format(v * 100)}%`;

/** 44,6 → "44,6%" (valor já em pontos percentuais) */
export const pctPontos = (casas = 0) => (v: number) => `${num(casas).format(v)}%`;

/** 5,1 → "R$ 5,1 mil" (valor em milhares de reais) */
export const reaisMil = (casas = 1) => (v: number) => `R$ ${num(casas).format(v)} mil`;

/** 1,8 → "+R$ 1,8 mil" */
export const reaisMilVariacao = (casas = 1) => (v: number) =>
	`${v >= 0 ? '+' : '−'}R$ ${num(casas).format(Math.abs(v))} mil`;

/** 5 900 000 → "5,9 mi" */
export const milhoes = (casas = 1) => (v: number) => `${num(casas).format(v / 1e6)} mi`;

/** 8,63 → "8,6 bi"; 0,275 → "275 mi" (valor em bilhões; curto, para rótulos apertados) */
export const bilhoes = (casas = 1) => (v: number) =>
	Math.abs(v) >= 1 ? `${num(casas).format(v)} bi` : `${num(0).format(v * 1000)} mi`;
