<!--
	O glossário do eixo: os termos em ordem alfabética, em colunas no desktop,
	com uma busca que filtra pelo termo, pela sigla ou pela definição.
-->
<script lang="ts">
	import type { TermoGlossario } from '#lib/eixos/types.ts';

	let { termos }: { termos: TermoGlossario[] } = $props();

	let busca = $state('');

	/** Minúsculas e sem acentos, para "orcamento" achar "orçamento". */
	const normalizar = (texto: string) =>
		texto
			.normalize('NFD')
			.replace(/\p{Diacritic}/gu, '')
			.toLowerCase();

	let ordenados = $derived(termos.toSorted((a, b) => a.termo.localeCompare(b.termo, 'pt-BR', { sensitivity: 'base' })));

	let visiveis = $derived.by(() => {
		const alvo = normalizar(busca.trim());
		if (!alvo) return ordenados;
		return ordenados.filter((t) => normalizar(`${t.termo} ${t.sigla ?? ''} ${t.definicao}`).includes(alvo));
	});
</script>

<section class="glossario" id="glossario" aria-labelledby="glossario-titulo">
	<header>
		<h2 id="glossario-titulo">Glossário</h2>
		<p>Os termos, as siglas e as fontes de dados que aparecem neste eixo.</p>
		<label class="busca">
			<span>Buscar no glossário</span>
			<input type="search" bind:value={busca} placeholder="Ex.: RCL, informalidade…" autocomplete="off" />
		</label>
	</header>

	{#if visiveis.length > 0}
		<dl>
			{#each visiveis as t (t.termo)}
				<div class="verbete">
					<dt>
						{t.termo}
						{#if t.sigla}<abbr title={t.termo}>{t.sigla}</abbr>{/if}
					</dt>
					<dd>{t.definicao}</dd>
				</div>
			{/each}
		</dl>
	{:else}
		<p class="vazio" role="status">Nenhum termo encontrado para “{busca}”.</p>
	{/if}
</section>

<style>
	.glossario {
		max-width: 72rem;
		margin: 0 auto;
		padding: 4rem var(--gutter) 2rem;
		/* Num link para #glossario, o título não fica sob a navegação fixa. */
		scroll-margin-top: calc(var(--sticky-top) - 2rem);
	}

	header {
		max-width: var(--measure);
		margin-bottom: 2rem;
	}

	h2 {
		margin: 0 0 0.5rem;
		font-family: var(--font-display);
		font-size: 1.75rem;
	}

	header p {
		margin: 0 0 1.25rem;
		color: var(--ink-muted);
	}

	.busca {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		max-width: 24rem;
		font-size: 0.85rem;
		font-weight: 700;
	}

	.busca input {
		padding: 0.55rem 0.8rem;
		border: 1px solid var(--rule-strong);
		border-radius: 0.5rem;
		background: var(--paper);
		color: var(--ink);
		font: inherit;
		font-weight: 400;
		font-size: 1rem;
	}

	.busca input:focus-visible {
		outline: 2px solid var(--eixo-accent);
		outline-offset: 1px;
	}

	dl {
		margin: 0;
		columns: 22rem 3;
		column-gap: 2.5rem;
	}

	.verbete {
		break-inside: avoid;
		padding: 1rem 0;
		border-top: 1px solid var(--rule);
	}

	dt {
		margin-bottom: 0.35rem;
		font-family: var(--font-display);
		font-weight: 700;
		line-height: 1.3;
	}

	abbr {
		display: inline-block;
		margin-left: 0.35rem;
		padding: 0.05rem 0.45rem;
		border-radius: 999px;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
		font-size: 0.75rem;
		text-decoration: none;
		vertical-align: 0.1em;
	}

	dd {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.5;
	}

	.vazio {
		color: var(--ink-muted);
	}
</style>
