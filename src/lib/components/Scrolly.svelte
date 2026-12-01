<!--
	Bloco de scrollytelling: o gráfico fica fixo (sticky) e cada parágrafo de
	`steps` avança uma etapa. Os gráficos do sniic-design-system são controlados
	— recebem `step` — e este componente só decide qual etapa está ativa.
-->
<script lang="ts">
	import { onDestroy, untrack, type Snippet } from 'svelte';
	import { ScrollySteps, scrollStep } from 'sniic-design-system';
	import { trechos } from '#lib/destaques.ts';

	type Props = {
		/** Texto de cada etapa, na ordem das etapas do gráfico. `**valor**` sai em destaque. */
		steps: string[];
		/** O gráfico, recebendo a etapa ativa (`-1` antes da primeira). */
		graphic: Snippet<[step: number]>;
		/** Fundo decorativo atrás da coluna de texto, como o padrão de pontos. */
		fundo?: Snippet;
		/**
		 * Bloco preso ao pé da coluna de texto (só no desktop), como a legenda de
		 * um gráfico: fica visível enquanto o bloco de scroll passa pela tela.
		 */
		lateral?: Snippet;
		/** Fração da altura da tela em que uma etapa é ativada (lida só na criação). */
		offset?: number;
		/** No desktop, um bloco mais largo e uma coluna de texto mais estreita. */
		largo?: boolean;
		/**
		 * Um passo a mais depois do último texto, em que o leitor explora o
		 * gráfico livremente; `graphic` o recebe com o índice `steps.length`.
		 */
		explorar?: Snippet;
	};

	let { steps, graphic, fundo, lateral, offset = 0.6, largo = false, explorar }: Props = $props();

	const scrolly = new ScrollySteps({ offset: untrack(() => offset), initialStep: 0 });
	onDestroy(() => scrolly.destroy());
</script>

<section class="scrolly" class:com-lateral={lateral} class:largo>
	<div class="graphic">
		{@render graphic(scrolly.step)}
	</div>

	<div class="steps">
		{@render fundo?.()}
		{#each steps as text, index (index)}
			<div class="step" class:active={scrolly.step === index} use:scrollStep={{ scrolly, index }}>
				<p>
					{#each trechos(text) as t, j (j)}{#if t.valor}<strong>{t.texto}</strong>{:else}{t.texto}{/if}{/each}
				</p>
			</div>
		{/each}
		{#if explorar}
			<div
				class="step explorar"
				class:active={scrolly.step === steps.length}
				use:scrollStep={{ scrolly, index: steps.length }}
			>
				<div class="cartao">{@render explorar()}</div>
			</div>
		{/if}
	</div>

	{#if lateral}
		<div class="lateral">{@render lateral()}</div>
	{/if}
</section>

<style>
	.scrolly {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		margin: 4rem auto;
		max-width: 72rem;
		padding: 0 16px;
		/* As tabelas acessíveis dos gráficos (`.visually-hidden`) são <table>,
		   que ignoram `width: 1px` e esticam a página no celular. `clip`, ao
		   contrário de `hidden`, não quebra o sticky. */
		overflow-x: clip;
	}

	.graphic {
		position: sticky;
		/* `--sticky-top`: altura de uma barra fixa acima, se houver. */
		top: var(--sticky-top, 0px);
		z-index: 0;
		/* Sem `align-self`, o item de grid estica até a altura dos passos e o
		   sticky deixa de grudar. */
		align-self: start;
		display: flex;
		align-items: center;
		/* Altura mínima, não fixa: um gráfico mais alto que a tela estica o
		   bloco em vez de transbordar sobre as seções vizinhas. */
		min-height: calc(100vh - var(--sticky-top, 0px));
		min-height: calc(100svh - var(--sticky-top, 0px));
		padding: 2rem 0;
		background: var(--paper);
	}

	.graphic > :global(*) {
		width: 100%;
	}

	.steps {
		position: relative;
		z-index: 1;
		/* Os passos sobem por cima do gráfico no mobile. */
		margin-top: -50vh;
		pointer-events: none;
	}

	/* O fundo decorativo só no desktop: no celular, a coluna de texto passa por
	   cima do gráfico e o padrão cobriria os dados. */
	.steps > :global(.padrao) {
		display: none;
	}

	/* No celular não há coluna livre para ele. */
	.lateral {
		display: none;
	}

	.step {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		min-height: 90vh;
	}

	.step p {
		pointer-events: auto;
		max-width: 26rem;
		margin: 0 auto;
		/* Como os destaques do texto corrido: sem caixa, texto em negrito. O
		   fundo é o da página, para o texto continuar legível quando passa por
		   cima do gráfico no celular. */
		padding: 1rem 1.25rem;
		background: var(--paper);
		font-size: 1.1rem;
		font-weight: 700;
		line-height: 1.45;
		opacity: 0.35;
		transition: opacity 0.3s ease;
	}

	/* Os valores marcados com `**`, como os destaques do texto corrido. */
	.step strong {
		font-family: var(--font-display);
		font-size: 1.9em;
		font-weight: 700;
		line-height: 1;
		color: var(--eixo-accent);
		white-space: nowrap;
	}

	.step.active p {
		opacity: 1;
	}

	/* O passo de exploração. No celular, os controles ficam presos no topo da
	   tela, sobre o título (já lido), e deixam o gráfico e o eixo livres para
	   o toque; o passo é mais alto, para dar tempo de explorar antes de a
	   seção acabar. */
	.explorar {
		align-items: flex-start;
		min-height: 110vh;
	}

	.cartao {
		position: sticky;
		top: var(--sticky-top, 0px);
		pointer-events: auto;
		width: 100%;
		max-width: 26rem;
		margin: 0 auto;
		padding: 0.75rem 1.25rem;
		background: var(--paper);
		box-shadow: 0 1px 0 var(--rule);
		opacity: 0.35;
		transition: opacity 0.3s ease;
	}

	.explorar.active .cartao {
		opacity: 1;
	}

	/* Sem controles no passo (no celular, eles vão para o cabeçalho do
	   gráfico), o passo só marca o momento de explorar. */
	.cartao:empty {
		display: none;
	}

	@media (min-width: 900px) {
		.scrolly {
			grid-template-columns: 22rem minmax(0, 1fr);
			gap: 3rem;
		}

		/* Para gráficos com muitas colunas, como uma série longa de anos. */
		.scrolly.largo {
			grid-template-columns: 17rem minmax(0, 1fr);
			gap: 2.5rem;
			max-width: 90rem;
		}

		.graphic {
			grid-column: 2;
			grid-row: 1;
		}

		.steps > :global(.padrao) {
			display: block;
		}

		.steps {
			grid-column: 1;
			grid-row: 1;
			margin-top: 0;
		}

		/* No pé da coluna de texto, preso ao fundo da tela enquanto a seção
		   passa. O fundo da página cobre o texto que rola por baixo. */
		.lateral {
			display: block;
			grid-column: 1;
			grid-row: 1;
			align-self: end;
			position: sticky;
			bottom: 0;
			z-index: 2;
			padding: 1.5rem 0 2rem;
			background: var(--paper);
		}

		/* O bloco lateral ocupa o pé da coluna: o texto sobe para o topo do
		   passo e os passos ficam mais próximos, para sempre haver um à vista
		   acima dele. Use junto com um `offset` menor. */
		.com-lateral .step {
			align-items: flex-start;
			min-height: 60vh;
		}

		/* No desktop o texto tem coluna própria: alinha com a margem, sem recuo,
		   e sem fundo, para o padrão decorativo aparecer por trás. */
		.step p {
			margin: 0;
			padding-inline: 0;
			background: none;
		}

		.explorar {
			align-items: center;
			min-height: 90vh;
			padding-bottom: 0;
		}

		/* Com o bloco lateral no pé da coluna, os controles ficam no topo de um
		   passo da altura da tela: no fim da seção, sobem acima do bloco. */
		.com-lateral .explorar {
			align-items: flex-start;
			min-height: calc(100vh - var(--sticky-top, 0px) - 1.5rem);
		}

		.cartao {
			position: static;
			margin: 0;
			padding-inline: 0;
			background: none;
			box-shadow: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cartao,
		.step p {
			transition: none;
		}
	}
</style>
