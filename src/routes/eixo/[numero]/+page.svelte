<script lang="ts">
	import { resolve } from '$app/paths';
	import Achados from '#lib/components/Achados.svelte';
	import ArteCapa from '#lib/components/ArteCapa.svelte';
	import FormaDecorativa from '#lib/components/FormaDecorativa.svelte';
	import Glossario from '#lib/components/Glossario.svelte';
	import NavEixo from '#lib/components/NavEixo.svelte';
	import SecaoGrafico from '#lib/components/SecaoGrafico.svelte';
	import { estiloDoEixo } from '#lib/tema.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let eixo = $derived(data.eixo);

	// A paleta do eixo, do design system, como variáveis CSS (--eixo-primary…).
	// Eixos sem paleta própria usam a do eixo padrão.
	let estiloEixo = $derived(estiloDoEixo(eixo.pillarId));

	// Posição de cada seção de texto na página: alterna a forma de fundo e o
	// lado em que ela aparece, como nas páginas do impresso.
	let ordemTextos = $derived(
		new Map(
			eixo.capitulos
				.flatMap((c) => c.secoes)
				.filter((s) => s.tipo === 'texto')
				.map((s, i) => [s, i])
		)
	);
</script>

<svelte:head>
	<title>Eixo {eixo.numero}: {eixo.titulo} | Cultura em Números</title>
	<meta name="description" content={eixo.abertura[0]} />
</svelte:head>

<div class="eixo" data-eixo={eixo.numero} style={estiloEixo}>
	<NavEixo {eixo} vista="narrativa" />

	<header
		class="capa"
		class:com-arte={!!eixo.capa}
		style:--proporcao-arte={eixo.capa ? eixo.capa.largura / eixo.capa.altura : undefined}
	>
		<div class="capa-conteudo">
			{#if eixo.capa}
				<div class="capa-arte">
					<ArteCapa arte={eixo.capa} numero={eixo.numero} />
				</div>
			{:else}
				<div class="capa-marca" aria-hidden="true">
					<span class="capa-numero">{eixo.numero}</span>
					<span class="capa-rotulo">Eixo</span>
				</div>
			{/if}
			<div class="capa-texto">
				<h1><span class="leitor-de-tela">Eixo {eixo.numero}: </span>{eixo.titulo}</h1>
				{#each eixo.abertura as paragrafo, i (i)}
					<p>{paragrafo}</p>
				{/each}
			</div>
		</div>
	</header>

	<Achados grupos={eixo.achados} semForma={eixo.achadosSemForma} />

	<p class="atalho-painel">
		Prefere ir direto aos números?
		<a href={resolve(`eixo/${eixo.numero}/painel`)}>Abra o painel de dados</a>, com filtros, ordenação e download.
		{#if eixo.pdf}
			Ou <a href={eixo.pdf} target="_blank" rel="noopener">leia o eixo na publicação em PDF</a>.
		{/if}
	</p>

	{#each eixo.capitulos as capitulo (capitulo.numero)}
		<section class="capitulo" aria-labelledby="capitulo-{capitulo.numero}">
			<header class="abertura">
				<div class="abertura-conteudo">
					<p class="marca-eixo" aria-hidden="true">Eixo <span>{eixo.numero}</span></p>
					<p class="rotulo-capitulo" aria-hidden="true">Capítulo</p>
					<p class="numero-capitulo" aria-hidden="true">{capitulo.numero}</p>
					<h2 id="capitulo-{capitulo.numero}">
						<span class="leitor-de-tela">Capítulo {capitulo.numero}: </span>{capitulo.pergunta}
					</h2>
					<p class="resumo">{capitulo.resumo}</p>
				</div>
			</header>

			{#each capitulo.secoes as secao, i (i)}
				{#if secao.tipo === 'grafico'}
					<SecaoGrafico {secao} dados={data.dados[secao.id] ?? null} pillarId={eixo.pillarId} />
				{:else}
					{@const ordem = ordemTextos.get(secao) ?? 0}
					<div class="texto" class:com-destaque={secao.destaque}>
						{#if !secao.semForma}
							<FormaDecorativa
								espelhar={ordem % 2 === 0}
								tamanho="clamp(14rem, 30vw, 24rem)"
								class={ordem % 2 === 0 ? 'forma-direita' : 'forma-esquerda'}
							/>
						{/if}
						<div>
							{#if secao.titulo}<h3>{secao.titulo}</h3>{/if}
							{#each secao.paragrafos as paragrafo, j (j)}
								<p>{paragrafo}</p>
							{/each}
						</div>
						{#if secao.destaque}
							<aside class="destaque">
								<strong>{secao.destaque.valor}</strong>
								<span>{secao.destaque.legenda}</span>
							</aside>
						{/if}
					</div>
				{/if}
			{/each}
		</section>
	{/each}

	<section class="fechamento" aria-labelledby="fechamento-titulo">
		<div class="fechamento-conteudo">
			<h2 id="fechamento-titulo">{eixo.fechamento.titulo}</h2>
			{#each eixo.fechamento.paragrafos as paragrafo, i (i)}
				<p>{paragrafo}</p>
			{/each}
			<a class="ir-painel" href={resolve(`eixo/${eixo.numero}/painel`)}>Explore todos os dados no painel →</a>
		</div>
	</section>

	<Glossario termos={eixo.glossario} />

	<footer class="rodape">
		<p><strong>Fontes:</strong> {eixo.fontes} <a href={resolve(`/bases?eixo=${eixo.numero}`)}>Ver as bases de dados do eixo</a></p>
		{#if eixo.pdf}
			<p><a href={eixo.pdf} target="_blank" rel="noopener">Baixe o Eixo {eixo.numero} em PDF</a>, como na publicação impressa.</p>
		{/if}
		<p>Cultura em Números 2026 · SNIIC</p>
	</footer>
</div>

<style>
	.eixo {
		/* As formas de fundo vazam das seções; `clip` corta sem quebrar o sticky. */
		overflow-x: clip;
		--gutter: 16px;
		/* Altura da navegação fixa, descontada pelo gráfico do Scrolly. */
		--sticky-top: 3.25rem;
	}

	/* No celular e no tablet a navegação ganha uma segunda linha, com a troca
	   entre destaques e painel (ver NavEixo). */
	@media (max-width: 899.98px) {
		.eixo {
			--sticky-top: 5.5rem;
		}
	}

	/* Capa: o número do eixo enorme à esquerda, levemente inclinado, com
	   "Eixo" por cima; o título e a apresentação à direita. */
	.capa {
		background: var(--eixo-primary);
		color: var(--eixo-ink);
		overflow: hidden;
	}

	.capa-conteudo {
		--numero: clamp(16rem, 52vw, 46rem);
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 2rem;
		max-width: 80rem;
		margin: 0 auto;
		padding: 3rem var(--gutter) 4rem;
	}

	/* Proporções tiradas do PDF (capa: "6" com 600pt, "Eixo" com 70pt), em
	   frações do tamanho do número. Com line-height 1, a caixa da Luckiest Guy
	   começa no topo da tinta e a linha de base fica a 0,70 do topo. */
	.capa-marca {
		position: relative;
		justify-self: start;
		/* "Eixo" começa à esquerda do número: reserva esse espaço. */
		margin-left: calc(var(--numero) * 0.1207);
		font-family: var(--font-display);
		font-weight: 700;
		line-height: 1;
	}

	.capa-numero {
		display: block;
		/* A inclinação é do desenho da Luckiest Guy, como no impresso. */
		font-family: var(--font-numero);
		font-weight: 400;
		font-size: var(--numero);
		line-height: 1;
		/* Descarta o espaço do descendente, que o algarismo não usa. */
		margin-bottom: -0.3em;
		color: var(--eixo-numero);
		user-select: none;
	}

	/* "Eixo" na frente do número: 0,1167 do tamanho dele, começando 0,1207 à
	   esquerda e com a linha de base 0,5537 acima da do número. Na General Sans
	   (line-height 1) a linha de base fica a 0,885em do topo da caixa, o que
	   põe o topo a 0,70 − 0,5537 − 0,885 × 0,1167 ≈ 0,043 do número. */
	.capa-rotulo {
		position: absolute;
		top: calc(var(--numero) * 0.043);
		left: calc(var(--numero) * -0.1207);
		font-size: calc(var(--numero) * 0.1167);
		line-height: 1;
		color: var(--eixo-secondary);
	}

	.capa-texto {
		align-self: center;
	}

	/* Capa com a arte do impresso (Eixos 1, 3, 4 e 6): flores atrás do número branco,
	   saindo pelas bordas esquerda e de baixo da capa. No celular, a arte
	   encosta na borda esquerda e é cortada embaixo, antes do texto; no
	   desktop, ocupa a coluna da esquerda até o pé da capa, e as flores
	   passam da área do desenho até a borda da capa, que as corta. */
	.capa-arte {
		position: relative;
		margin: -3rem 0 0 calc(-1 * var(--gutter));
		width: min(100% + var(--gutter), 26rem);
		overflow: hidden;
	}

	.capa-arte :global(.arte) {
		width: 100%;
		height: auto;
	}

	@media (min-width: 900px) {
		.com-arte .capa-conteudo {
			--altura-arte: clamp(30rem, 44vw, 42rem);
			grid-template-columns: calc(var(--altura-arte) * var(--proporcao-arte)) minmax(0, 1fr);
			align-items: end;
			min-height: var(--altura-arte);
			padding-top: 0;
			padding-bottom: 0;
		}

		/* A arte começa no topo, como na página: numa capa mais alta que ela
		   (título e apresentação longos, como no Eixo 6), as flores seguem
		   para baixo até a borda da capa. */
		.capa-arte {
			align-self: start;
			width: auto;
			margin: 0;
			overflow: visible;
			/* As flores saem pela esquerda, por cima e por baixo, mas não passam
			   do espaço entre as colunas: nunca correm por trás do texto. */
			clip-path: inset(-100vh calc(-1 * clamp(1rem, 4vw, 4rem)) -100vh -100vw);
		}

		.capa-arte :global(.arte) {
			width: auto;
			height: var(--altura-arte);
		}

		.com-arte .capa-texto {
			padding-block: 4rem;
		}
	}

	h1 {
		max-width: 16em;
		margin: 0 0 2rem;
		font-family: var(--font-display);
		font-size: clamp(2rem, 4vw, 3.5rem);
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.01em;
		color: var(--eixo-ink);
	}

	.capa-texto p {
		max-width: var(--measure);
		margin: 0 0 1rem;
		font-weight: 600;
		line-height: 1.55;
	}

	@media (min-width: 900px) {
		.capa-conteudo {
			grid-template-columns: auto minmax(0, 1fr);
			align-items: center;
			column-gap: clamp(1rem, 4vw, 4rem);
			padding-top: 4rem;
			padding-bottom: 4rem;
		}

		/* Como no impresso, os parágrafos recuam em relação ao título. */
		.capa-texto p {
			margin-left: clamp(0rem, 3vw, 3rem);
		}
	}

	/* Abertura de capítulo: o número grande, levemente inclinado, fica atrás do
	   título; "Capítulo" corre na vertical ao lado dele. */
	.abertura {
		/* Na frente das formas de fundo de um texto logo antes, que vazam para
		   baixo dele: a abertura as corta na sua borda, como uma página. */
		position: relative;
		z-index: 1;
		margin-top: 4rem;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
		overflow: hidden;
	}

	.abertura-conteudo {
		/* Tudo na abertura se mede pelo número. */
		--numero: clamp(9rem, 24vw, 19rem);
		position: relative;
		display: grid;
		grid-template-columns: auto auto minmax(0, 1fr) auto;
		grid-template-rows: auto auto;
		max-width: 64rem;
		margin: 0 auto;
		padding: 4rem var(--gutter) 3.5rem;
		font-family: var(--font-display);
	}

	/* Na mesma linha do número e alinhado pelo topo dele: com line-height 1, a
	   caixa dos algarismos começa perto de onde a tinta começa. */
	.marca-eixo {
		grid-column: 4;
		grid-row: 1;
		align-self: start;
		justify-self: end;
		margin: 0;
		display: flex;
		align-items: baseline;
		gap: 0.4rem;
		font-size: clamp(1.25rem, 2.5vw, 2rem);
		font-weight: 700;
		line-height: 1;
		color: var(--eixo-ink);
	}

	.marca-eixo span {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 2.2em;
		line-height: 1;
	}

	.rotulo-capitulo {
		grid-column: 1;
		grid-row: 1;
		align-self: start;
		margin: 0;
		writing-mode: vertical-rl;
		transform: rotate(180deg);
		font-size: clamp(1.25rem, 2.5vw, 2rem);
		font-weight: 700;
		line-height: 1;
		color: var(--eixo-secondary);
	}

	.numero-capitulo {
		grid-column: 2;
		grid-row: 1 / span 2;
		align-self: start;
		/* A margem inferior negativa descarta o espaço do descendente, que os
		   algarismos não usam. */
		margin: 0 0 -0.3em calc(var(--numero) * -0.02);
		font-family: var(--font-display);
		font-size: var(--numero);
		font-weight: 700;
		line-height: 1;
		color: var(--eixo-numero);
		user-select: none;
	}

	.abertura h2 {
		position: relative;
		z-index: 1;
		grid-column: 3;
		grid-row: 1;
		/* Avança sobre a borda do número e começa abaixo do topo dele. */
		max-width: 13em;
		margin: calc(var(--numero) * 0.24) 0 0 calc(var(--numero) * -0.12);
		font-size: clamp(2rem, 5.2vw, 4rem);
		font-weight: 700;
		line-height: 1.12;
		letter-spacing: -0.01em;
		color: var(--eixo-ink);
		/* Contorno na cor do fundo, por trás do preenchimento, para o título se
		   destacar onde passa sobre o número. */
		-webkit-text-stroke: 0.14em var(--eixo-primary);
		paint-order: stroke fill;
	}

	.resumo {
		position: relative;
		z-index: 1;
		grid-column: 3;
		grid-row: 2;
		max-width: var(--measure);
		margin: 1.5rem 0 0 calc(var(--numero) * 0.04);
		font-family: var(--font-body);
		font-size: 1.1rem;
	}

	.leitor-de-tela {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (max-width: 600px) {
		.abertura-conteudo {
			--numero: 9rem;
			grid-template-columns: auto auto minmax(0, 1fr);
		}

		/* No celular, "Eixo 6" sobe para uma linha própria, à direita. */
		.marca-eixo {
			grid-column: 1 / -1;
			grid-row: 1;
			margin-bottom: 1.5rem;
		}

		.rotulo-capitulo,
		.numero-capitulo,
		.abertura h2 {
			grid-row-start: 2;
		}

		.abertura h2 {
			font-size: 1.75rem;
		}

		/* No celular o resumo ocupa a largura toda, abaixo do número. */
		.resumo {
			grid-column: 1 / -1;
			grid-row: 4;
			margin-left: 0;
			font-size: 1rem;
		}
	}

	/* Texto corrido */
	.texto {
		position: relative;
		display: grid;
		gap: 2rem;
		max-width: 60rem;
		margin: 4rem auto;
		padding: 0 var(--gutter);
	}

	/* O conteúdo fica na frente da forma de fundo. */
	.texto > :global(:not(.forma)) {
		position: relative;
		z-index: 1;
	}

	.texto :global(.forma-direita) {
		top: -4rem;
		right: -6rem;
	}

	.texto :global(.forma-esquerda) {
		top: -5rem;
		left: -9rem;
	}

	@media (max-width: 600px) {
		.texto :global(.forma-direita) {
			right: -5rem;
		}

		.texto :global(.forma-esquerda) {
			left: -5rem;
		}
	}

	.texto > div {
		max-width: var(--measure);
	}

	.texto h3 {
		margin: 0 0 0.75rem;
		font-size: 1.35rem;
	}

	/* Sem caixa: o valor e a legenda ficam direto sobre o fundo da página. */
	.destaque {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		align-self: center;
	}

	.destaque span {
		font-size: 1.1rem;
		font-weight: 700;
		line-height: 1.4;
	}

	.destaque strong {
		font-family: var(--font-display);
		font-size: 2.75rem;
		font-weight: 700;
		line-height: 1;
		color: var(--eixo-accent);
	}

	@media (min-width: 900px) {
		.texto.com-destaque {
			grid-template-columns: minmax(0, 1fr) 18rem;
		}
	}

	/* Fechamento */
	.fechamento {
		margin-top: 4rem;
		background: var(--eixo-secondary);
		color: var(--paper);
	}

	.fechamento-conteudo {
		max-width: var(--measure);
		margin: 0 auto;
		padding: 4rem var(--gutter);
	}

	.fechamento h2 {
		margin-top: 0;
		color: var(--eixo-primary);
		font-size: 1.75rem;
	}

	/* No Eixo 1, o título da agenda vai em branco, como o texto. */
	.eixo[data-eixo='1'] .fechamento h2 {
		color: var(--paper);
	}

	.atalho-painel {
		max-width: var(--measure);
		margin: 2rem auto 0;
		padding: 0 var(--gutter);
		text-align: center;
		font-weight: 600;
	}

	.atalho-painel a,
	.ir-painel {
		color: var(--eixo-accent);
		font-weight: 700;
	}

	.ir-painel {
		display: inline-block;
		margin-top: 1rem;
		padding: 0.6rem 1.25rem;
		border-radius: 999px;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
		text-decoration: none;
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
