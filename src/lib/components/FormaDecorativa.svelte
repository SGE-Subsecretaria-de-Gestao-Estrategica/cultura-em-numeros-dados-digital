<!--
	As formas de fundo: o sol do SNIIC, grande, claro e atrás do conteúdo. O
	desenho tem o corte reto à esquerda e embaixo; `espelhar` vira o corte para
	a direita, para as formas que saem pela borda direita.
-->
<script lang="ts">
	import { CAMINHO_SNIIC, VIEWBOX_SNIIC } from './IconeSniic.svelte';

	type Props = {
		/**
		 * Tamanho em qualquer unidade CSS. `null` deixa o tamanho para o CSS de
		 * quem usa, como uma forma da altura do bloco em que está.
		 */
		tamanho?: string | null;
		espelhar?: boolean;
		class?: string;
	};

	let { tamanho = '20rem', espelhar = false, class: classe = '' }: Props = $props();
</script>

<svg
	class="forma {classe}"
	class:espelhada={espelhar}
	style:width={tamanho ?? undefined}
	style:height={tamanho ?? undefined}
	viewBox={VIEWBOX_SNIIC}
	aria-hidden="true"
	focusable="false"
>
	<path d={CAMINHO_SNIIC} />
</svg>

<style>
	.forma {
		position: absolute;
		z-index: 0;
		fill: var(--decoracao, var(--paper-muted));
		pointer-events: none;
		user-select: none;
	}

	.espelhada {
		transform: scaleX(-1);
	}
</style>
