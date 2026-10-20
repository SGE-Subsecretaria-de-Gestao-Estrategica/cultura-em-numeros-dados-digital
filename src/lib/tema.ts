import { basePalette, eixoPalettes, neutralPalette } from 'sniic-design-system';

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

/** A paleta de um eixo como `style` inline: --eixo-primary, --eixo-secondary… */
export function estiloDoEixo(pillarId: number): string {
	return Object.entries(variaveis('eixo', paletaDoEixo(pillarId)))
		.map(([nome, cor]) => `${nome}: ${cor}`)
		.join('; ');
}
