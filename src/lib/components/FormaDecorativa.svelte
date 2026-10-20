<!--
	As formas de fundo da publicação impressa (páginas 21, 23 e 27 do Eixo 6):
	grandes, claras e atrás do conteúdo. Os vazados usam `evenodd`, então o
	fundo da página aparece por dentro deles.
-->
<script module lang="ts">
	export type Forma = 'estrela-10' | 'circulo-brilho' | 'circulo-estrela-7' | 'estrela-irregular';

	/** Na ordem em que se alternam pela página. */
	export const FORMAS: Forma[] = ['estrela-10', 'circulo-brilho', 'estrela-irregular', 'circulo-estrela-7'];

	const ponto = (r: number, angulo: number) =>
		`${(50 + r * Math.cos(angulo)).toFixed(2)} ${(50 + r * Math.sin(angulo)).toFixed(2)}`;

	/** Estrela regular centrada em (50, 50), como trecho de path. */
	function estrela(pontas: number, externo: number, interno: number, inicio = -Math.PI / 2): string {
		const vertices = Array.from({ length: pontas * 2 }, (_, i) =>
			ponto(i % 2 === 0 ? externo : interno, inicio + (i * Math.PI) / pontas)
		);
		return `M ${vertices.join(' L ')} Z`;
	}

	const circulo = 'M 0 50 A 50 50 0 1 0 100 50 A 50 50 0 1 0 0 50 Z';

	/** Brilho de quatro pontas com lados curvos: arcos centrados nos cantos. */
	const brilho = (r: number) => {
		const [t, d, b, e] = [50 - r, 50 + r, 50 + r, 50 - r];
		return `M 50 ${t} A ${r} ${r} 0 0 0 ${d} 50 A ${r} ${r} 0 0 0 50 ${b} A ${r} ${r} 0 0 0 ${e} 50 A ${r} ${r} 0 0 0 50 ${t} Z`;
	};

	/** Estrela irregular de sete pontas, medida no impresso (pontas e reentrâncias). */
	const irregular = (() => {
		const v: [number, number][] = [
			[-32, -135], [8, -40], [88, -110], [38, -17], [140, 0], [38, 18], [88, 110],
			[8, 40], [-32, 137], [-27, 35], [-127, 60], [-42, 0], [-127, -60], [-27, -35]
		];
		const k = 48 / 140;
		return `M ${v.map(([x, y]) => `${(50 + x * k).toFixed(2)} ${(50 + y * k).toFixed(2)}`).join(' L ')} Z`;
	})();

	export const CAMINHOS: Record<Forma, string> = {
		// Dez pontas, com uma reentrância no topo.
		'estrela-10': estrela(10, 50, 20.5, -Math.PI / 2 + Math.PI / 10),
		'circulo-brilho': `${circulo} ${brilho(25.5)}`,
		'circulo-estrela-7': `${circulo} ${estrela(7, 33.5, 18.5)}`,
		'estrela-irregular': irregular
	};
</script>

<script lang="ts">
	type Props = {
		forma: Forma;
		/** Tamanho em qualquer unidade CSS. */
		tamanho?: string;
		class?: string;
	};

	let { forma, tamanho = '20rem', class: classe = '' }: Props = $props();
</script>

<svg
	class="forma {classe}"
	style:width={tamanho}
	style:height={tamanho}
	viewBox="0 0 100 100"
	aria-hidden="true"
	focusable="false"
>
	<path d={CAMINHOS[forma]} fill-rule="evenodd" />
</svg>

<style>
	.forma {
		position: absolute;
		z-index: 0;
		fill: var(--decoracao, var(--base-200));
		pointer-events: none;
		user-select: none;
	}
</style>
