<!--
	A estrela da publicação impressa: nove pontas iguais, a primeira para cima,
	em cor chapada (a principal do eixo). Proporção medida no impresso: o raio
	interno é ~0,385 do externo.
-->
<script lang="ts">
	let { tamanho = 40 }: { tamanho?: number } = $props();

	const PONTAS = 9;
	const RAIO_INTERNO = 0.385;

	/** Vértices alternando ponta e reentrância, a partir do topo. */
	const pontos = Array.from({ length: PONTAS * 2 }, (_, i) => {
		const angulo = (i * Math.PI) / PONTAS - Math.PI / 2;
		const raio = 48 * (i % 2 === 0 ? 1 : RAIO_INTERNO);
		return `${(50 + raio * Math.cos(angulo)).toFixed(2)},${(50 + raio * Math.sin(angulo)).toFixed(2)}`;
	}).join(' ');
</script>

<svg width={tamanho} height={tamanho} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
	<polygon points={pontos} fill="var(--eixo-primary)" />
</svg>
