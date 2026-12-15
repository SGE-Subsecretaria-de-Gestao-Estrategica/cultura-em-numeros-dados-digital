<!--
	A arte da capa de um eixo, quando o impresso tem uma própria: as formas
	atrás do número, "Eixo" no canto e o número grande, em branco. Decorativa;
	o título da capa diz o número do eixo para o leitor de tela. As aberturas
	de capítulo usam a mesma arte, com "Capítulo" e o número do capítulo.

	As formas saem da área desenhada (o SVG tem `overflow: visible`), e quem
	usa corta pelas bordas da capa, como as flores que saem da página.
-->
<script lang="ts">
	import type { ArteCapa } from '#lib/eixos/types.ts';

	let {
		arte,
		numero,
		rotulo = 'Eixo'
	}: { arte: ArteCapa; numero: number; rotulo?: string } = $props();
</script>

<svg
	class="arte"
	viewBox="0 0 {arte.largura} {arte.altura}"
	aria-hidden="true"
	focusable="false"
>
	{#each arte.formas as forma, i (i)}
		<path
			d={forma.d}
			fill={forma.fill ?? 'none'}
			stroke={forma.stroke}
			stroke-width={forma.strokeWidth}
		/>
	{/each}
	<text class="rotulo" x={arte.rotulo.x} y={arte.rotulo.y} font-size={arte.rotulo.tamanho}>{rotulo}</text>
	<text class="numero" x={arte.numero.x} y={arte.numero.y} font-size={arte.numero.tamanho}>{numero}</text>
</svg>

<style>
	.arte {
		display: block;
		overflow: visible;
		user-select: none;
	}

	text {
		font-family: var(--font-display);
		font-weight: 700;
		fill: var(--base-100);
	}

	/* "Eixo" na tinta do eixo, como o título: branco sobre o vermelho, o roxo e
	   o azul dos Eixos 1, 3 e 4, escuro sobre o amarelo do Eixo 6. O número é
	   sempre branco. */
	.rotulo {
		fill: var(--eixo-ink);
		letter-spacing: -0.01em;
	}

	/* O número do impresso é da Helvetica, com a bandeira curva; fora do Mac,
	   a Arial tem o mesmo desenho. */
	.numero {
		font-family: Helvetica, Arial, sans-serif;
		font-weight: 400;
	}
</style>
