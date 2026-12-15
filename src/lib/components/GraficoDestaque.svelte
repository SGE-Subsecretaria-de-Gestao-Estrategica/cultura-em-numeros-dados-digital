<!--
	Um gráfico da narrativa fora do scroll, já completo: o destaque de um eixo
	na página inicial. Usa as mesmas props da seção (texto, formatação e dados)
	e a legenda à parte, quando o gráfico tem uma.
-->
<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import { totaisVisiveis } from '#lib/attachments/totaisVisiveis.ts';
	import { agruparProps } from '#lib/eixos/agrupar.ts';
	import { GRAFICOS, prepararProps, type Definicao } from '#lib/eixos/graficos.ts';
	import type { ArquivoDados, SecaoGrafico } from '#lib/eixos/types.ts';

	type Props = {
		secao: SecaoGrafico;
		dados: ArquivoDados | null;
		pillarId: number;
	};

	let { secao, dados, pillarId }: Props = $props();

	let definicao: Definicao = $derived(GRAFICOS[secao.grafico]);
	const desktop = new MediaQuery('min-width: 900px');

	// No celular, uma série longa pode ter as colunas somadas em grupos.
	let agrupado = $derived(
		agruparProps(
			prepararProps(definicao, {
				pillarId,
				...secao.props,
				...(desktop.current ? secao.propsDesktop : secao.propsCelular),
				...dados?.props
			}),
			desktop.current ? null : secao.agruparNoCelular
		)
	);
	let propsGrafico = $derived(agrupado.props);

	/**
	 * No celular, numa série longa demais para rotular cada coluna, só os
	 * totais que a narrativa cita em algum parágrafo.
	 */
	let totais = $derived.by(() => {
		if (!secao.valoresSoNoDestaque || desktop.current) return null;
		const citados = new Set(secao.passos.flatMap((p) => (p.valores ?? []).map(agrupado.grupoDe)));
		const data = (propsGrafico as { data?: { label: string }[] }).data ?? [];
		return data.flatMap((d, i) => (citados.has(d.label) ? [i] : []));
	});
</script>

{#if dados}
	{@const Grafico = definicao.componente}
	<figure class="grafico" {@attach totaisVisiveis(() => totais)}>
		<Grafico {...propsGrafico} step={-1} highlight={null} />
		{#if definicao.legenda}
			{@const Legenda = definicao.legenda}
			<div class="legenda"><Legenda {...propsGrafico} /></div>
		{/if}
		{#if dados.status === 'transcrito-pdf'}
			<figcaption class="provisorio" title={dados.nota}>Dados provisórios, transcritos do PDF.</figcaption>
		{/if}
	</figure>
{:else}
	<div class="pendente" role="note">
		<p>Dados pendentes</p>
		<h3>{secao.props.title}</h3>
	</div>
{/if}

<style>
	.grafico {
		width: 100%;
		margin: 0;
	}

	.legenda {
		margin-top: 1rem;
	}

	.provisorio {
		margin: 0.5rem 0 0;
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.pendente {
		padding: 2rem;
		border: 2px dashed var(--rule-strong);
		border-radius: 8px;
		background: var(--paper-muted);
	}

	.pendente p {
		margin: 0 0 0.5rem;
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.pendente h3 {
		margin: 0;
	}
</style>
