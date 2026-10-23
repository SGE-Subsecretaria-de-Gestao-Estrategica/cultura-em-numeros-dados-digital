import { basePalette, eixoPalettes, neutralPalette, pickContrastInk } from 'sniic-design-system';

/** Eixo cuja paleta vale quando o eixo não tem uma própria no design system. */
export const EIXO_PADRAO = 6;

export function paletaDoEixo(pillarId: number) {
	return eixoPalettes[pillarId as keyof typeof eixoPalettes] ?? eixoPalettes[EIXO_PADRAO];
}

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
