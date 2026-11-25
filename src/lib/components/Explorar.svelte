<!--
	O passo final de toda seção de gráfico: o gráfico volta completo e o
	leitor o explora por conta própria, com o tooltip e, quando o gráfico
	permite, escolhendo uma série, categoria ou região para realçar.
-->
<script lang="ts">
	import type { Opcao } from '#lib/eixos/graficos.ts';
	import { estiloChip } from '#lib/tema.ts';

	type Props = {
		opcoes: Opcao[];
		/** A cor de cada opção no gráfico, pelo `id`; as que não têm levam a do eixo. */
		cores?: Record<string, string>;
		/** O `id` realçado; `null` é o gráfico sem realce. */
		destaque: string | null;
		toque: boolean;
	};

	let { opcoes, cores = {}, destaque = $bindable(), toque }: Props = $props();

	// Com muitas opções, um seletor ocupa menos tela que os botões.
	const MAX_BOTOES = 6;
</script>

<p class="dica">
	<strong>Explore o gráfico</strong>
	{toque ? 'Toque' : 'Passe o mouse'} sobre ele para ver os valores{opcoes.length ? ' ou escolha o que realçar' : ''}.
</p>

<!-- No celular, o seletor sempre: os botões cobririam o gráfico. -->
{#if opcoes.length > MAX_BOTOES || (toque && opcoes.length)}
	<label class="seletor">
		<span>Realçar</span>
		<select bind:value={destaque}>
			<option value={null}>Tudo</option>
			{#each opcoes as o (o.id)}<option value={o.id}>{o.label}</option>{/each}
		</select>
	</label>
{:else if opcoes.length}
	<div class="opcoes" role="group" aria-label="Realçar no gráfico">
		<button type="button" aria-pressed={destaque === null} onclick={() => (destaque = null)}>Tudo</button>
		{#each opcoes as o (o.id)}
			<button
				type="button"
				class:colorido={!!cores[o.id]}
				class:aceso={destaque === null || destaque === o.id}
				style={estiloChip(cores[o.id])}
				aria-pressed={destaque === o.id}
				onclick={() => (destaque = destaque === o.id ? null : o.id)}
			>
				{o.label}
			</button>
		{/each}
	</div>
{/if}

<style>
	.dica {
		margin: 0 0 0.5rem;
		font-size: 0.85rem;
		line-height: 1.35;
	}

	.dica strong {
		display: block;
		margin-bottom: 0.15rem;
		font-size: 1rem;
		color: var(--eixo-accent);
	}

	@media (min-width: 900px) {
		.dica {
			margin-bottom: 0.75rem;
			font-size: 0.95rem;
			line-height: 1.4;
		}

		.dica strong {
			margin-bottom: 0.25rem;
			font-size: 1.1rem;
		}
	}

	.opcoes {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	button,
	select {
		font: inherit;
		font-size: 0.85rem;
		color: var(--ink);
		border: 1px solid var(--rule-strong);
		border-radius: 999px;
		background: var(--paper);
		cursor: pointer;
	}

	button {
		padding: 0.3rem 0.75rem;
		text-align: left;
	}

	/* Como no painel: na cor que a opção tem no gráfico ou, sem ela (Tudo,
	   regiões, categorias), na cor principal do eixo. */
	button[aria-pressed='true'] {
		border-color: var(--eixo-primary);
		background: var(--eixo-primary);
		color: var(--eixo-ink);
	}

	button.colorido {
		border: 2px solid var(--chip-cor);
	}

	/* As opções coloridas acompanham o gráfico: todas preenchidas sem realce;
	   com uma realçada, só ela, e as demais clareiam como as séries esmaecidas. */
	button.colorido.aceso {
		background: var(--chip-cor);
		color: var(--chip-tinta);
	}

	button.colorido:not(.aceso) {
		color: var(--ink-muted);
	}

	button:focus-visible,
	select:focus-visible {
		outline: 2px solid var(--eixo-accent);
		outline-offset: 2px;
	}

	.seletor {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.85rem;
		font-weight: 700;
	}

	select {
		flex: 1;
		min-width: 0;
		padding: 0.35rem 0.75rem;
	}
</style>
