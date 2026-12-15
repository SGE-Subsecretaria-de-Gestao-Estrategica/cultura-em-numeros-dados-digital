<!--
	O painel de dados de um eixo: um de cada vez, os dados de cada gráfico da
	narrativa, com filtros, ordenação e download. O conjunto escolhido fica na URL (`?dados=<id>`),
	para o link levar direto a ele.
-->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ArteCapa from '#lib/components/ArteCapa.svelte';
	import NavEixo from '#lib/components/NavEixo.svelte';
	import PainelGrafico from '#lib/components/PainelGrafico.svelte';
	import { estiloDoEixo } from '#lib/tema.ts';
	import { graficosDoPainel } from '#lib/eixos/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let eixo = $derived(data.eixo);
	let estiloEixo = $derived(estiloDoEixo(eixo.pillarId));

	/** Os conjuntos com dados, por capítulo: os da narrativa e os só do painel. */
	let catalogo = $derived(
		graficosDoPainel(eixo)
			.map(({ capitulo, graficos }) => ({ capitulo, secoes: graficos.filter((g) => !!data.dados[g.id]) }))
			.filter((c) => c.secoes.length)
	);
	let todas = $derived(catalogo.flatMap((c) => c.secoes));

	let selecionada = $derived(todas.find((s) => s.id === page.url.searchParams.get('dados')) ?? todas[0]);

	const escolher = (id: string) => {
		const url = new URL(page.url.href);
		url.searchParams.set('dados', id);
		goto(url, { replace: true, reset: false });
	};
</script>

<svelte:head>
	<title>Painel de dados · Eixo {eixo.numero}: {eixo.titulo} | Cultura em Números</title>
	<meta name="description" content="Os dados do Eixo {eixo.numero}, {eixo.titulo}, com filtros, ordenação e download." />
</svelte:head>

<div class="painel" style={estiloEixo}>
	<NavEixo {eixo} vista="painel" />

	<header
		class="cabecalho"
		class:com-arte={!!eixo.capa}
		style:--proporcao-arte={eixo.capa ? eixo.capa.largura / eixo.capa.altura : undefined}
	>
		<div class="conteudo">
			<!-- A arte da capa da narrativa, menor: as flores do eixo atrás do
				 número. Sem arte, só no desktop, o número como na capa sem arte. -->
			{#if eixo.capa}
				<div class="cabecalho-arte">
					<ArteCapa arte={eixo.capa} numero={eixo.numero} />
				</div>
			{:else}
				<div class="marca-eixo" aria-hidden="true">
					<span class="marca-numero">{eixo.numero}</span>
					<span class="marca-rotulo">Eixo</span>
				</div>
			{/if}
			<div class="cabecalho-texto">
				<p class="sobretitulo">Eixo {eixo.numero} · Painel de dados</p>
				<h1>{eixo.titulo}</h1>
				<p class="intro">
					Os dados por trás de cada gráfico dos destaques, para filtrar, ordenar e baixar.
					<a href={resolve(`eixo/${eixo.numero}`)}>Ler os destaques do eixo</a>
					{#if eixo.pdf}
						<a href={eixo.pdf} target="_blank" rel="noopener">Baixar o eixo em PDF</a>
					{/if}
				</p>
			</div>
		</div>
	</header>

	<section class="dados" aria-labelledby="dados-titulo">
		<div class="conteudo">
			<h2 id="dados-titulo">Explore os dados</h2>

			<div class="layout">
				<nav class="catalogo" aria-label="Conjuntos de dados">
					<!-- No celular, uma lista de escolha; no desktop, a lista inteira. -->
					<label class="escolha-celular">
						<span>Conjunto de dados</span>
						<select value={selecionada?.id} onchange={(e) => escolher(e.currentTarget.value)}>
							{#each catalogo as { capitulo, secoes } (capitulo.numero)}
								<optgroup label="Capítulo {capitulo.numero}">
									{#each secoes as s (s.id)}<option value={s.id}>{s.props.title}</option>{/each}
								</optgroup>
							{/each}
						</select>
					</label>

					<ol class="lista">
						{#each catalogo as { capitulo, secoes } (capitulo.numero)}
							<li>
								<p class="capitulo">Capítulo {capitulo.numero}</p>
								<ul>
									{#each secoes as s (s.id)}
										<li>
											<a
												href="?dados={s.id}"
												aria-current={s.id === selecionada?.id ? 'true' : undefined}
												onclick={(e) => {
													e.preventDefault();
													escolher(s.id);
												}}>{s.props.title}</a
											>
										</li>
									{/each}
								</ul>
							</li>
						{/each}
					</ol>
				</nav>

				<div class="selecionado">
					{#if selecionada}
						<h3>{selecionada.props.title}</h3>
						{#if selecionada.props.subtitle}<p class="sub">{selecionada.props.subtitle}</p>{/if}
						<!-- Outro conjunto, filtros do zero. -->
						{#key selecionada.id}
							<PainelGrafico
								secao={selecionada}
								dados={data.dados[selecionada.id]!}
								pillarId={eixo.pillarId}
							/>
						{/key}
					{:else}
						<p>Os dados deste eixo ainda não foram publicados.</p>
					{/if}
				</div>
			</div>
		</div>
	</section>

	<footer class="rodape">
		<p><strong>Fontes:</strong> {eixo.fontes}</p>
		{#if eixo.pdf}
			<p><a href={eixo.pdf} target="_blank" rel="noopener">Baixe o Eixo {eixo.numero} em PDF</a>, como na publicação impressa.</p>
		{/if}
		<p>Cultura em Números 2026 · SNIIC</p>
	</footer>
</div>

<style>
	.painel {
		overflow-x: clip;
		--gutter: 16px;
		/* Altura da navegação fixa. */
		--sticky-top: 3.25rem;
	}

	/* No celular e no tablet a navegação ganha uma segunda linha, com a troca
	   entre destaques e painel (ver NavEixo). */
	@media (max-width: 899.98px) {
		.painel {
			--sticky-top: 5.5rem;
		}
	}

	.conteudo {
		max-width: 80rem;
		margin: 0 auto;
		padding: 0 var(--gutter);
	}

	.cabecalho {
		padding: 3rem 0 2.5rem;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
		overflow: hidden;
	}

	.marca-eixo {
		display: none;
	}

	/* A arte da capa, como em eixo/[numero]/+page.svelte, mas menor. No
	   celular, encosta na borda esquerda e é cortada logo abaixo do número,
	   antes do texto. */
	.cabecalho.com-arte {
		padding-top: 0;
	}

	.cabecalho-arte {
		margin: 0 0 1.5rem calc(-1 * var(--gutter));
		width: min(100% + var(--gutter), 14rem);
		max-height: 14rem;
		overflow: hidden;
	}

	.cabecalho-arte :global(.arte) {
		width: 100%;
		height: auto;
	}

	@media (min-width: 900px) {
		.cabecalho .conteudo {
			display: grid;
			grid-template-columns: minmax(0, 1fr) minmax(16rem, 30%);
			column-gap: 2rem;
		}

		/* O título à esquerda e o número do eixo à direita, com as proporções
		   da capa sem arte: o número em Luckiest Guy e "Eixo" na frente dele,
		   em frações do tamanho do número. */
		.cabecalho-texto {
			grid-row: 1;
			grid-column: 1;
		}

		.cabecalho .marca-eixo {
			--numero: clamp(11rem, 18vw, 16rem);
			grid-column: 2;
			grid-row: 1;
			/* No centro da coluna, nas duas direções. */
			align-self: center;
			justify-self: center;
			position: relative;
			display: block;
			/* "Eixo" começa à esquerda do número: reserva esse espaço. */
			margin-left: calc(var(--numero) * 0.1207);
			font-family: var(--font-display);
			font-weight: 700;
			line-height: 1;
		}

		.marca-numero {
			display: block;
			font-family: var(--font-numero);
			font-weight: 400;
			font-size: var(--numero);
			line-height: 1;
			/* Descarta o espaço do descendente, que o algarismo não usa. */
			margin-bottom: -0.3em;
			color: var(--eixo-numero);
			user-select: none;
		}

		.marca-rotulo {
			position: absolute;
			top: calc(var(--numero) * 0.043);
			left: calc(var(--numero) * -0.1207);
			font-size: calc(var(--numero) * 0.1167);
			line-height: 1;
			color: var(--eixo-secondary);
		}

		/* Com a arte, como na capa: as flores e o número à esquerda, o texto à
		   direita. Numa capa mais alta que a arte, um terço da sobra fica acima
		   dela e dois terços abaixo, onde as flores seguem até a borda. */
		.cabecalho.com-arte {
			padding: 0;
		}

		.com-arte .conteudo {
			--altura-arte: clamp(18rem, 24vw, 22rem);
			grid-template-columns: calc(var(--altura-arte) * var(--proporcao-arte)) minmax(0, 1fr);
			column-gap: clamp(1rem, 4vw, 4rem);
			min-height: var(--altura-arte);
		}

		.com-arte .cabecalho-texto {
			grid-column: 2;
			align-self: center;
			padding-block: 2.5rem;
		}

		.cabecalho-arte {
			grid-column: 1;
			grid-row: 1;
			align-self: stretch;
			display: flex;
			flex-direction: column;
			width: auto;
			max-height: none;
			margin: 0;
			overflow: visible;
			/* As flores saem pela esquerda, por cima e por baixo, mas não passam
			   do espaço entre as colunas: nunca correm por trás do texto. */
			clip-path: inset(-100vh calc(-1 * clamp(1rem, 4vw, 4rem)) -100vh -100vw);
		}

		.cabecalho-arte::before {
			content: '';
			flex: 1;
		}

		.cabecalho-arte::after {
			content: '';
			flex: 2;
		}

		.cabecalho-arte :global(.arte) {
			flex: none;
			width: auto;
			height: var(--altura-arte);
		}
	}

	.sobretitulo {
		margin: 0 0 0.5rem;
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	h1 {
		max-width: 20em;
		margin: 0 0 1rem;
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 4vw, 3rem);
		color: var(--eixo-ink);
	}

	.intro {
		max-width: var(--measure);
		margin: 0;
		font-weight: 600;
	}

	.intro a {
		display: inline-block;
		margin-left: 0.25rem;
		color: inherit;
		font-weight: 700;
	}

	h2 {
		margin: 0 0 1.5rem;
		font-family: var(--font-display);
		font-size: 1.75rem;
	}

	/* Dados */
	.dados {
		padding: 3rem 0 4rem;
	}

	.layout {
		display: grid;
		gap: 1.5rem;
	}

	.escolha-celular span {
		display: block;
		margin-bottom: 0.35rem;
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.escolha-celular select {
		width: 100%;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--rule-strong);
		border-radius: 6px;
		background: var(--paper);
		font: inherit;
		color: var(--ink);
	}

	.lista {
		display: none;
	}

	.selecionado {
		min-width: 0;
	}

	.selecionado h3 {
		margin: 0 0 0.25rem;
		font-size: 1.35rem;
	}

	.sub {
		margin: 0 0 1.25rem;
		color: var(--ink-muted);
	}

	@media (min-width: 900px) {
		.layout {
			grid-template-columns: 17rem minmax(0, 1fr);
			gap: 3rem;
		}

		.escolha-celular {
			display: none;
		}

		/* A lista acompanha a rolagem, logo abaixo da barra do topo. */
		.lista {
			position: sticky;
			top: calc(var(--sticky-top) + 1.5rem);
			display: block;
			margin: 0;
			padding: 0;
			list-style: none;
		}

		.lista > li + li {
			margin-top: 1.25rem;
		}

		.capitulo {
			margin: 0 0 0.4rem;
			font-size: 0.75rem;
			font-weight: 700;
			letter-spacing: 0.04em;
			text-transform: uppercase;
			color: var(--ink-muted);
		}

		.lista ul {
			margin: 0;
			padding: 0;
			list-style: none;
		}

		.lista a {
			display: block;
			padding: 0.45rem 0.75rem;
			border-left: 3px solid var(--rule);
			font-size: 0.9rem;
			line-height: 1.35;
			color: var(--ink);
			text-decoration: none;
		}

		.lista a:hover {
			background: var(--paper-muted);
		}

		.lista a[aria-current='true'] {
			border-left-color: var(--eixo-accent);
			background: var(--paper-muted);
			font-weight: 700;
		}
	}

	.rodape a {
		color: inherit;
		font-weight: 700;
	}

	.rodape {
		max-width: var(--measure);
		margin: 0 auto;
		padding: 2rem var(--gutter) 4rem;
		font-size: 0.85rem;
		color: var(--ink-muted);
	}
</style>
