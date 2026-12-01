<!--
	Os principais achados, no idioma da publicação impressa: cada grupo sob uma
	afirmação, cada item com os valores grandes na cor de destaque e o texto
	explicativo abaixo.

	No desktop, cada grupo vira uma faixa: a afirmação à esquerda e os itens
	lado a lado, que aparecem em sequência quando a faixa entra na tela.
-->
<script lang="ts">
	import type { GrupoAchados } from '#lib/eixos/types.ts';
	import { revelar } from '#lib/attachments/revelar.ts';
	import { trechos } from '#lib/destaques.ts';
	import FormaDecorativa from './FormaDecorativa.svelte';

	let { grupos, semForma = false }: { grupos: GrupoAchados[]; semForma?: boolean } = $props();
</script>

<section class="achados" aria-labelledby="achados-titulo">
	{#if !semForma}
		<FormaDecorativa espelhar tamanho="clamp(12rem, 24vw, 20rem)" class="forma-topo" />
		<FormaDecorativa tamanho="clamp(12rem, 22vw, 18rem)" class="forma-base" />
	{/if}
	<h2 id="achados-titulo">Principais achados</h2>

	<div class="grupos">
		{#each grupos as grupo (grupo.titulo)}
			<article class="grupo" style:--itens={Math.min(grupo.itens.length, 4)} {@attach revelar()}>
				<h3>{grupo.titulo}</h3>
				<ul>
					{#each grupo.itens as item, i (item.destaque)}
						<li style:--ordem={i + 1}>
							<p class="destaque">
								{#each trechos(item.destaque) as t, i (i)}{#if t.valor}<strong>{t.texto}</strong
										>{:else}{t.texto}{/if}{/each}
							</p>
							{#if item.complemento}<p class="complemento">{item.complemento}</p>{/if}
							{#if item.texto}<p class="texto">{item.texto}</p>{/if}
						</li>
					{/each}
				</ul>
			</article>
		{/each}
	</div>
</section>

<style>
	.achados {
		position: relative;
		max-width: 72rem;
		margin: 0 auto;
		padding: 4rem 16px 2rem;
	}

	/* O conteúdo fica na frente das formas de fundo. */
	h2,
	.grupos {
		position: relative;
		z-index: 1;
	}

	.achados :global(.forma-topo) {
		top: 1rem;
		right: -4rem;
	}

	/* O corte reto de baixo encosta na abertura do primeiro capítulo, que vem
	   logo depois, 4rem abaixo (margin-top de .abertura na página do eixo). */
	.achados :global(.forma-base) {
		bottom: -4rem;
		left: -8rem;
	}

	h2 {
		margin: 0 0 2.5rem;
		font-family: var(--font-display);
		font-size: clamp(2rem, 4vw, 2.75rem);
		font-weight: 650;
		letter-spacing: -0.01em;
		color: var(--ink);
	}

	.grupos {
		columns: 2 26rem;
		column-gap: 4rem;
	}

	.grupo {
		break-inside: avoid;
		margin-bottom: 3rem;
	}

	h3 {
		margin: 0 0 1.75rem;
		font-size: 1.6rem;
		font-weight: 800;
		line-height: 1.2;
		color: var(--ink);
	}

	ul {
		display: grid;
		gap: 1.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	p {
		margin: 0;
	}

	.destaque {
		font-size: 1.4rem;
		font-weight: 800;
		line-height: 1.25;
		color: var(--ink);
	}

	.destaque strong {
		font-family: var(--font-display);
		font-size: 2.6rem;
		font-weight: 700;
		line-height: 1;
		color: var(--eixo-primary-variant);
		white-space: nowrap;
	}

	.complemento {
		margin-top: 0.15rem;
		font-size: 1.4rem;
		font-weight: 700;
		line-height: 1.25;
		color: var(--ink);
	}

	.texto {
		margin-top: 0.5rem;
		font-size: 1.15rem;
		font-weight: 500;
		line-height: 1.45;
		color: var(--ink);
	}

	/* Desktop: uma faixa por grupo, a afirmação à esquerda e os itens lado a
	   lado à direita. */
	@media (min-width: 1000px) {
		.grupos {
			columns: auto;
		}

		.grupo {
			display: grid;
			grid-template-columns: 17rem minmax(0, 1fr);
			column-gap: 3rem;
			align-items: start;
			margin: 0;
			padding: 2.5rem 0;
			border-top: 1px solid var(--rule);
		}

		h3 {
			margin: 0;
			font-size: 1.45rem;
		}

		ul {
			grid-template-columns: repeat(var(--itens), minmax(0, 1fr));
			column-gap: 2rem;
		}

		.destaque,
		.complemento {
			font-size: 1.15rem;
		}

		.destaque strong {
			font-size: 2.2rem;
		}

		.texto {
			font-size: 1rem;
		}
	}

	/* Fade-in: a afirmação primeiro, depois cada item, quando a faixa entra na
	   tela (classe `revelado`, posta pelo attachment). */
	@media (min-width: 1000px) and (prefers-reduced-motion: no-preference) {
		.grupo h3,
		.grupo li {
			opacity: 0;
			transform: translateY(1.5rem);
			transition:
				opacity 1.2s ease-out,
				transform 1.2s ease-out;
		}

		.grupo li {
			transition-delay: calc(var(--ordem) * 0.45s);
		}

		.grupo:global(.revelado) h3,
		.grupo:global(.revelado) li {
			opacity: 1;
			transform: none;
		}
	}

	@media (max-width: 480px) {
		h3 {
			font-size: 1.35rem;
		}

		.destaque,
		.complemento {
			font-size: 1.2rem;
		}

		.destaque strong {
			font-size: 2rem;
		}

		.texto {
			font-size: 1rem;
		}
	}
</style>
