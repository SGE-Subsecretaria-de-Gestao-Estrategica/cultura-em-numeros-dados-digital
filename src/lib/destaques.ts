/**
 * Marcação de valores em destaque nos textos da narrativa: os trechos entre
 * `**` saem grandes, na fonte e na cor de destaque do eixo.
 *
 * `'chegou a **44,6%** em 2024'` →
 * `[{ texto: 'chegou a ', valor: false }, { texto: '44,6%', valor: true }, { texto: ' em 2024', valor: false }]`
 */
export type Trecho = { texto: string; valor: boolean };

export function trechos(texto: string): Trecho[] {
	return texto
		.split('**')
		.map((t, i) => ({ texto: t, valor: i % 2 === 1 }))
		.filter((t) => t.texto !== '');
}

/** O texto sem a marcação, para atributos e leitores de tela. */
export const semMarcacao = (texto: string) => texto.replaceAll('**', '');
