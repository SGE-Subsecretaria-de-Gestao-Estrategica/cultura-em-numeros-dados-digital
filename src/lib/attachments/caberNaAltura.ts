import type { Attachment } from 'svelte/attachments';

/**
 * Estreita um gráfico até ele caber na altura disponível do bloco fixo do
 * Scrolly (`.graphic`): a tela menos o `top` do sticky e o padding.
 *
 * Vale para gráficos cujo SVG mantém a proporção quando a largura muda (os
 * mapas): mede a proporção do maior `<svg>` e o que há em volta dele (título,
 * legenda HTML, fonte) e resolve a largura que faz o conjunto caber. Como a
 * proporção e o entorno não mudam com a largura, o resultado é estável.
 */
export function caberNaAltura(ativo: () => boolean): Attachment<HTMLElement> {
	return (el) => {
		const bloco = el.closest<HTMLElement>('.graphic');
		if (!bloco) return;

		const ajustar = () => {
			if (!ativo()) {
				el.style.maxWidth = '';
				return;
			}
			const svg = maiorSvg(el);
			if (!svg) return;
			const { width: wSvg, height: hSvg } = svg.getBoundingClientRect();
			if (!wSvg || !hSvg) return;

			const estilo = getComputedStyle(bloco);
			const disponivel =
				window.innerHeight -
				parseFloat(estilo.top || '0') -
				parseFloat(estilo.paddingTop) -
				parseFloat(estilo.paddingBottom);
			const entorno = el.getBoundingClientRect().height - hSvg;
			const largura = ((disponivel - entorno) * wSvg) / hSvg;

			el.style.maxWidth = largura < bloco.clientWidth ? `${Math.max(320, Math.floor(largura))}px` : '';
		};

		const observador = new ResizeObserver(() => requestAnimationFrame(ajustar));
		observador.observe(bloco);
		observador.observe(el);
		window.addEventListener('resize', ajustar);
		return () => {
			observador.disconnect();
			window.removeEventListener('resize', ajustar);
			el.style.maxWidth = '';
		};
	};
}

function maiorSvg(el: HTMLElement): SVGSVGElement | null {
	let maior: SVGSVGElement | null = null;
	let area = 0;
	for (const svg of el.querySelectorAll<SVGSVGElement>('svg')) {
		const { width, height } = svg.getBoundingClientRect();
		if (width * height > area) {
			area = width * height;
			maior = svg;
		}
	}
	return maior;
}
