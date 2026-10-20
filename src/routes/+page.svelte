<script lang="ts">
	import { LISTA_EIXOS } from '#lib/eixos/index.ts';
</script>

<svelte:head>
	<title>Cultura em Números: dados digitais</title>
	<meta name="description" content="Os eixos do Cultura em Números 2026 contados em dados." />
</svelte:head>

<main>
	<header>
		<p class="kicker">Cultura em Números 2026</p>
		<h1>A cultura brasileira contada em dados</h1>
		<p class="lede">
			Cada eixo do Plano Nacional de Cultura em uma narrativa curta, com os gráficos que contam a
			sua história.
		</p>
	</header>

	<ol class="eixos">
		{#each LISTA_EIXOS as eixo (eixo.numero)}
			<li class:indisponivel={!eixo.disponivel}>
				{#if eixo.disponivel}
					<a href="/eixo/{eixo.numero}">
						<span class="numero">{eixo.numero}</span>
						<span class="titulo">{eixo.titulo}</span>
					</a>
				{:else}
					<div>
						<span class="numero">{eixo.numero}</span>
						<span class="titulo">{eixo.titulo}</span>
					</div>
				{/if}
			</li>
		{/each}
	</ol>
</main>

<style>
	main {
		max-width: 60rem;
		margin: 0 auto;
		padding: 5rem 16px;
	}

	.kicker {
		margin: 0;
		color: var(--eixo-secondary);
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		font-size: 0.85rem;
	}

	h1 {
		margin: 0.5rem 0 1rem;
		font-size: clamp(2rem, 5vw, 3rem);
	}

	.lede {
		max-width: var(--measure);
		font-size: 1.15rem;
		color: var(--ink-muted);
	}

	.eixos {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
		gap: 1rem;
		margin: 3rem 0 0;
		padding: 0;
		list-style: none;
	}

	.eixos a,
	.eixos div {
		display: flex;
		gap: 1rem;
		align-items: flex-start;
		height: 100%;
		padding: 1.25rem;
		border: 1px solid var(--rule);
		border-radius: 8px;
		color: var(--ink);
		text-decoration: none;
	}

	.eixos a {
		transition: border-color 0.2s ease;
	}

	.eixos a:hover,
	.eixos a:focus-visible {
		border-color: var(--eixo-secondary);
	}

	.numero {
		font-size: 2.5rem;
		font-weight: 700;
		line-height: 1;
		color: var(--eixo-primary);
	}

	.titulo {
		font-weight: 600;
	}

	.indisponivel .numero,
	.indisponivel .titulo {
		color: var(--ink-faint);
	}
</style>
