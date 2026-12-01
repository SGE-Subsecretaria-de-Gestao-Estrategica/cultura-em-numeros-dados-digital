import { color } from 'd3';
import { basePalette, eixoPalettes, getPillarTheme, neutralPalette, pickContrastInk } from 'sniic-design-system';

/** Eixo cuja paleta vale quando o eixo não tem uma própria no design system. */
export const EIXO_PADRAO = 6;

export function paletaDoEixo(pillarId: number) {
	return eixoPalettes[pillarId as keyof typeof eixoPalettes] ?? eixoPalettes[EIXO_PADRAO];
}

/**
 * O tema de gráfico do eixo, o mesmo que os gráficos do design system usam
 * (paleta categórica inclusive). Eixos sem paleta própria usam a do padrão.
 */
export const temaDoEixo = (pillarId: number) =>
	getPillarTheme(pillarId in eixoPalettes ? pillarId : EIXO_PADRAO);

/**
 * Tinta legível sobre uma cor de série, como nos rótulos dos gráficos. As
 * cores do tema vêm como `rgb(…)`; o `pickContrastInk` lê hexadecimal.
 */
export const tintaSobreCor = (fundo: string) =>
	pickContrastInk(color(fundo)?.formatHex() ?? fundo, { dark: neutralPalette[300] });

/**
 * Variáveis de um chip na cor de uma série ou categoria (--chip-cor e
 * --chip-tinta, a tinta legível sobre ela), para o painel e a exploração livre.
 */
export const estiloChip = (cor: string | undefined) =>
	cor ? `--chip-cor: ${cor}; --chip-tinta: ${tintaSobreCor(cor)}` : undefined;

/** `primaryVariant` → `primary-variant`; `100` → `100`. */
const kebab = (nome: string) => nome.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`);

/** `{ 100: '#FEFFFC' }` com prefixo `base` → `{ '--base-100': '#FEFFFC' }`. */
function variaveis(prefixo: string, paleta: Record<string, string>): Record<string, string> {
	return Object.fromEntries(Object.entries(paleta).map(([nome, cor]) => [`--${prefixo}-${kebab(nome)}`, cor]));
}

/** As cores do design system como variáveis CSS, para o `:root`. */
export const VARIAVEIS_BASE = {
	...variaveis('base', basePalette),
	...variaveis('neutral', neutralPalette),
	...variaveis('eixo', paletaDoEixo(EIXO_PADRAO))
};

/**
 * Tinta do texto sobre a cor principal do eixo (capa e aberturas de
 * capítulo): escura sobre o amarelo do Eixo 6, clara sobre o vermelho do Eixo 1.
 */
const tintaSobre = (fundo: string) => pickContrastInk(fundo, { dark: neutralPalette[300] });

type Paleta = ReturnType<typeof paletaDoEixo>;

/**
 * Cor dos números grandes da capa e das aberturas de capítulo, como no
 * impresso: o rosa sobre o vermelho do Eixo 1; nos demais, a secundária.
 */
const COR_NUMERO: Partial<Record<number, keyof Paleta>> = { 1: 'primaryVariant' };

/**
 * A paleta de um eixo como `style` inline: --eixo-primary, --eixo-secondary…,
 * mais --eixo-ink, a tinta do texto sobre --eixo-primary, e --eixo-numero, a
 * cor dos números grandes.
 */
export function estiloDoEixo(pillarId: number): string {
	const paleta = paletaDoEixo(pillarId);
	return Object.entries({
		...variaveis('eixo', paleta),
		'--eixo-ink': tintaSobre(paleta.primary),
		'--eixo-numero': paleta[COR_NUMERO[pillarId] ?? 'secondaryVariant']
	})
		.map(([nome, cor]) => `${nome}: ${cor}`)
		.join('; ');
}

/**
 * As seis cores institucionais do SNIIC, que vestem a página inicial. Não
 * estão no design system, que só traz as paletas dos eixos.
 */
export const CORES_SNIIC = {
	azul: '#3F5CA1',
	laranja: '#CA6E38',
	verdeEscuro: '#3D5B24',
	vermelho: '#C13F2B',
	amarelo: '#E3B64B',
	verde: '#5E8A54'
} as const;

/** As cores na ordem em que se alternam na página inicial. */
export const SEQUENCIA_SNIIC = [
	CORES_SNIIC.azul,
	CORES_SNIIC.laranja,
	CORES_SNIIC.verdeEscuro,
	CORES_SNIIC.vermelho,
	CORES_SNIIC.amarelo,
	CORES_SNIIC.verde
];

/**
 * A paleta do SNIIC no lugar da de um eixo (--eixo-primary, --eixo-secondary…),
 * para que os estilos que já usam essas variáveis funcionem na página inicial.
 */
export function estiloSniic(): string {
	return Object.entries({
		'--eixo-primary': CORES_SNIIC.azul,
		'--eixo-secondary': CORES_SNIIC.vermelho,
		'--eixo-accent': CORES_SNIIC.laranja,
		'--eixo-ink': tintaSobre(CORES_SNIIC.azul),
		'--eixo-numero': CORES_SNIIC.amarelo
	})
		.map(([nome, cor]) => `${nome}: ${cor}`)
		.join('; ');
}

/** A i-ésima cor da sequência do SNIIC, como `--cor`. */
export function corSniic(i: number): string {
	return `--cor: ${SEQUENCIA_SNIIC[i % SEQUENCIA_SNIIC.length]}`;
}
