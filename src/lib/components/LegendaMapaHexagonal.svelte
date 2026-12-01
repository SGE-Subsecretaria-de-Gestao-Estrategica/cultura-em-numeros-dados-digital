<!--
	A legenda do mapa hexagonal, que desde a 4.0.0 do design system é um
	componente à parte do `MapaHexagonalChart`. Recebe as mesmas props da seção
	que o mapa e monta o texto da legenda: os rótulos de `a`, `b` e da
	referência, com `textoLegenda` por cima.
-->
<script lang="ts">
	import { MapaHexagonalLegenda, type MapaHexagonalLegendaTexto } from 'sniic-design-system';
	import type { Component } from 'svelte';

	type Props = {
		reference: number;
		formatValue?: (valor: number) => string;
		aLabel?: string;
		bLabel?: string;
		referenceLabel?: string;
		textoLegenda?: Partial<MapaHexagonalLegendaTexto>;
		pillarId?: number;
	};

	let { reference, formatValue, aLabel, bLabel, referenceLabel, textoLegenda, pillarId }: Props =
		$props();

	// O pacote tipa o componente como `SvelteComponent` genérico, sem props.
	const Legenda = MapaHexagonalLegenda as unknown as Component<Record<string, unknown>>;

	let texto = $derived({
		...(aLabel !== undefined && { aText: aLabel }),
		...(bLabel !== undefined && { bText: bLabel }),
		...(referenceLabel !== undefined && { referenceText: referenceLabel }),
		...textoLegenda
	});

	// A legenda quebra as linhas medindo o texto uma vez só; medido antes de a
	// fonte carregar, sai com a métrica da fonte substituta e transborda.
	// Remonta quando as fontes estão prontas, para medir de novo.
	let fontes = $state(false);
	$effect(() => {
		document.fonts.ready.then(() => (fontes = true));
	});
</script>

{#key fontes}
	<Legenda {reference} {formatValue} {texto} {pillarId} />
{/key}
