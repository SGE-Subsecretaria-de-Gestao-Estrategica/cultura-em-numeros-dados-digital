<!--
	A barra fixa do topo das páginas de um eixo: a marca, o eixo atual, a
	troca entre a narrativa e o painel de dados, o link para as bases de dados
	do eixo e os oito eixos.
-->
<script lang="ts">
	import { resolve } from '$app/paths';
	import { LISTA_EIXOS } from '#lib/eixos/index.ts';
	import type { EixoConfig } from '#lib/eixos/types.ts';
	import Flor from './Flor.svelte';

	type Props = {
		eixo: EixoConfig;
		/** A página atual; os números dos eixos levam à mesma vista de cada um. */
		vista: 'narrativa' | 'painel';
	};

	let { eixo, vista }: Props = $props();
</script>

<nav class="topo" aria-label="Eixos">
	<div class="identidade">
		<a href={resolve('/')} class="marca">Cultura em Números</a>
		<span class="eixo-atual" title="Eixo {eixo.numero}: {eixo.titulo}">
			<span class="flor"><Flor tamanho={18} /></span>
			<strong>Eixo {eixo.numero}</strong>
			{eixo.titulo}
		</span>
	</div>
	<div class="vistas">
		<a href={resolve(`eixo/${eixo.numero}`)} aria-current={vista === 'narrativa' ? 'page' : undefined}>Destaques</a>
		<a href={resolve(`eixo/${eixo.numero}/painel`)} aria-current={vista === 'painel' ? 'page' : undefined}>Painel <span class="longo">de dados</span></a>
		<a href={resolve(`/bases?eixo=${eixo.numero}`)}>Bases <span class="longo">de dados</span></a>
	</div>
	<ol>
		{#each LISTA_EIXOS as e (e.numero)}
			<li>
				{#if e.disponivel}
					<a href={resolve(vista === 'painel' ? `eixo/${e.numero}/painel` : `eixo/${e.numero}`)} aria-current={e.numero === eixo.numero ? 'page' : undefined}
						>{e.numero}</a
					>
				{:else}
					<span title="Em preparação">{e.numero}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>

<style>
	.topo {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		align-items: center;
		gap: 1rem;
		height: var(--sticky-top);
		padding: 0 var(--gutter);
		background: var(--paper);
		border-bottom: 1px solid var(--rule);
	}

	.identidade {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		/* Deixa o título do eixo encolher, com reticências, antes dos números. */
		min-width: 0;
	}

	.marca {
		flex-shrink: 0;
		font-weight: 700;
		color: var(--ink);
		text-decoration: none;
		white-space: nowrap;
	}

	.eixo-atual {
		min-width: 0;
		padding-left: 0.75rem;
		border-left: 1px solid var(--rule-strong);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 0.9rem;
		color: var(--ink-muted);
	}

	.flor {
		display: inline-flex;
		margin-right: 0.4rem;
		/* Alinha o centro da flor com a altura das minúsculas. */
		vertical-align: -0.2em;
	}

	.eixo-atual strong {
		margin-right: 0.25rem;
		color: var(--eixo-secondary);
	}

	.topo ol {
		flex-shrink: 0;
		margin-left: auto;
		display: flex;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.topo li a,
	.topo li span {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		font-size: 0.85rem;
		font-weight: 700;
		text-decoration: none;
	}

	.topo li a {
		color: var(--ink);
		background: var(--paper-muted);
	}

	.topo li a[aria-current='page'] {
		background: var(--eixo-secondary);
		color: var(--paper);
	}

	.topo li span {
		color: var(--ink-faint);
	}

	@media (max-width: 480px) {
		.marca {
			font-size: 0.85rem;
		}

		/* Sem espaço para o título; o eixo atual segue marcado nos números. */
		.eixo-atual {
			display: none;
		}

		.topo ol {
			gap: 0.125rem;
		}

		.topo li a,
		.topo li span {
			width: 1.5rem;
			height: 1.5rem;
			font-size: 0.75rem;
		}
	}


	/* Narrativa, painel e bases: no celular e no tablet não cabem ao lado dos
	   números, e descem para uma segunda linha da barra, de largura inteira. */
	.vistas {
		display: flex;
		flex-shrink: 0;
		gap: 0.25rem;
		padding: 0.2rem;
		border-radius: 999px;
		background: var(--paper-muted);
	}

	.vistas a {
		padding: 0.2rem 0.75rem;
		border-radius: 999px;
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--ink);
		text-align: center;
		text-decoration: none;
		white-space: nowrap;
	}

	.vistas a[aria-current='page'] {
		background: var(--eixo-secondary);
		color: var(--paper);
	}

	@media (max-width: 899.98px) {
		.topo {
			flex-wrap: wrap;
			align-content: center;
			row-gap: 0.5rem;
		}

		/* Base zero: a marca e o eixo atual dividem a primeira linha com os
		   números, em vez de quebrarem para uma linha só deles. */
		.identidade {
			flex: 1 1 0;
		}

		.vistas {
			order: 1;
			width: 100%;
		}

		.vistas a {
			flex: 1;
		}
	}

	/* Nos celulares, "Painel" e "Bases" sem "de dados", para as três vistas
	   caberem numa linha; o leitor de tela segue lendo o nome inteiro. */
	@media (max-width: 420px) {
		.longo {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}

	/* Celulares estreitos: a marca quebra em duas linhas para caber ao lado
	   dos números. */
	@media (max-width: 360px) {
		.topo {
			column-gap: 0.5rem;
		}

		.marca {
			flex-shrink: 1;
			white-space: normal;
			line-height: 1.1;
		}

		.topo li a,
		.topo li span {
			width: 1.4rem;
			height: 1.4rem;
		}
	}
</style>
