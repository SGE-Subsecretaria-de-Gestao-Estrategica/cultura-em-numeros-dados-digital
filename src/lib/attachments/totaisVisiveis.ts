import type { Attachment } from 'svelte/attachments';

/**
 * Nas `FitasRanqueadas`, deixa visíveis só os totais das colunas em
 * `colunas()` (índices em `data`) e esconde os demais. Com `null`, mostra
 * todos. O gráfico redesenha os totais quando muda de tamanho, então um
 * observador reaplica a escolha a cada redesenho.
 */
export function totaisVisiveis(colunas: () => number[] | null): Attachment<HTMLElement> {
	return (el) => {
		const visiveis = colunas();

		const aplicar = () => {
			const totais = el.querySelector('.ranked-ribbons__totals');
			if (!totais) return;
			[...totais.children].forEach((total, i) => {
				(total as SVGElement).style.display = !visiveis || visiveis.includes(i) ? '' : 'none';
			});
		};

		aplicar();
		const observador = new MutationObserver(aplicar);
		observador.observe(el, { childList: true, subtree: true });
		return () => observador.disconnect();
	};
}
