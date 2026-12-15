<!--
	Os eixos que ainda não têm narrativa digital (e o painel deles) caem aqui,
	pelo erro 404 do load: uma página "Em preparação" com o nome do eixo. Um
	número fora de 1 a 8, ou outro erro, mostra a mensagem do erro.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { LISTA_EIXOS } from '#lib/eixos/index.ts';
	import { estiloSniic } from '#lib/tema.ts';

	let resumo = $derived(
		page.status === 404 ? LISTA_EIXOS.find((e) => e.numero === Number(page.params.numero)) : undefined
	);
	let prontos = LISTA_EIXOS.filter((e) => e.disponivel);
</script>

<svelte:head>
	<title>{resumo ? `Eixo ${resumo.numero}: ${resumo.titulo} | Cultura em Números` : 'Cultura em Números'}</title>
</svelte:head>

<main class="preparacao" style={estiloSniic()}>
	<div class="conteudo">
		<a class="voltar" href={resolve('/')}>← Cultura em Números</a>
		{#if resumo}
			<p class="rotulo">Eixo {resumo.numero}</p>
			<h1>{resumo.titulo}</h1>
			<p class="aviso">Em preparação</p>
			<p>
				Os destaques deste eixo ainda estão sendo produzidos. Enquanto isso, você pode ler os eixos
				que já estão prontos:
			</p>
			<ul>
				{#each prontos as e (e.numero)}
					<li><a href={resolve(`eixo/${e.numero}`)}>Eixo {e.numero}: {e.titulo}</a></li>
				{/each}
			</ul>
		{:else}
			<h1>Página não encontrada</h1>
			<p>{page.error?.message}</p>
		{/if}
	</div>
</main>

<style>
	.preparacao {
		min-height: 100vh;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
	}

	.conteudo {
		max-width: var(--measure);
		margin: 0 auto;
		padding: 4rem var(--gutter, 16px);
	}

	.voltar,
	a {
		color: inherit;
		font-weight: 700;
	}

	.voltar {
		display: inline-block;
		margin-bottom: 3rem;
		text-decoration: none;
	}

	.rotulo {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	h1 {
		margin: 0.5rem 0 1rem;
		font-family: var(--font-display);
		font-size: clamp(2rem, 6vw, 3.5rem);
		line-height: 1.05;
	}

	.aviso {
		display: inline-block;
		margin: 0 0 2rem;
		padding: 0.3rem 0.9rem;
		border-radius: 999px;
		background: var(--eixo-numero);
		color: var(--ink);
		font-weight: 700;
	}

	ul {
		padding-left: 1.25rem;
	}

	li {
		margin-bottom: 0.5rem;
	}
</style>
