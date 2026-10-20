import type { Attachment } from 'svelte/attachments';

/**
 * Marca o elemento com a classe `revelado` quando ele entra na tela, uma vez
 * só. A animação fica no CSS de quem usa; sem `IntersectionObserver`, o
 * elemento é revelado de imediato.
 */
export function revelar(limiar = 0.2): Attachment<HTMLElement> {
	return (el) => {
		if (!('IntersectionObserver' in window)) {
			el.classList.add('revelado');
			return;
		}
		const observador = new IntersectionObserver(
			(entradas) => {
				if (entradas.some((e) => e.isIntersecting)) {
					el.classList.add('revelado');
					observador.disconnect();
				}
			},
			{ threshold: limiar }
		);
		observador.observe(el);
		return () => observador.disconnect();
	};
}
