<!--
	O asterisco da publicação impressa: oito pétalas que afinam em direção ao
	centro e terminam arredondadas, na cor principal do eixo.
-->
<script lang="ts">
	let { tamanho = 18 }: { tamanho?: number } = $props();

	const PETALAS = 8;
	/** Meia largura da pétala no centro e raio da ponta arredondada. */
	const BASE = 3;
	const PONTA = 8;
	/** Distância do centro até o fim da pétala. */
	const COMPRIMENTO = 48;

	// Uma pétala apontando para cima; as demais são a mesma, girada.
	const y = 50 - (COMPRIMENTO - PONTA);
	const petala = `M ${50 - BASE} 50 L ${50 - PONTA} ${y} A ${PONTA} ${PONTA} 0 0 1 ${50 + PONTA} ${y} L ${50 + BASE} 50 Z`;
	const angulos = Array.from({ length: PETALAS }, (_, i) => (i * 360) / PETALAS);
</script>

<svg width={tamanho} height={tamanho} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
	<g fill="var(--eixo-primary)">
		{#each angulos as angulo (angulo)}
			<path d={petala} transform="rotate({angulo} 50 50)" />
		{/each}
		<circle cx="50" cy="50" r={BASE * 1.6} />
	</g>
</svg>
