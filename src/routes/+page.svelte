<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import ArteCapa from '#lib/components/ArteCapa.svelte';
	import Flor from '#lib/components/Flor.svelte';
	import GraficoDestaque from '#lib/components/GraficoDestaque.svelte';
	import { revelar } from '#lib/attachments/revelar.ts';
	import { FLORES_CAPA } from '#lib/capa-inicio.ts';
	import { trechos } from '#lib/destaques.ts';
	import { LISTA_EIXOS, NOMES_EIXOS } from '#lib/eixos/index.ts';
	import { corSniic, estiloDoEixo, estiloSniic, SEQUENCIA_SNIIC } from '#lib/tema.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	/** O que o leitor encontra em cada capítulo, na ordem em que aparece. */
	const ESTRUTURA = [
		{
			titulo: 'Diagnóstico e objetivos',
			texto:
				'Cada capítulo abre com o diagnóstico do eixo, construído na participação social, e com os objetivos do Plano para os próximos dez anos.'
		},
		{
			titulo: 'Fontes e principais achados',
			texto: 'Em seguida, mostra de onde vêm as informações e reúne os principais achados.'
		},
		{
			titulo: 'Seções em forma de pergunta',
			texto:
				'As seções têm títulos em forma de pergunta e investigam a realidade cultural com dados disponíveis.'
		},
		{
			titulo: 'Boxes ao longo do texto',
			texto:
				'Ao longo delas, boxes explicam conceitos, conectam os dados ao Plano e trazem as recomendações do SNIIC.'
		}
	];

	/** O que cada eixo pergunta; os nomes vêm de NOMES_EIXOS, que valem também para os sem narrativa. */
	const EIXOS_EM_PERGUNTAS = [
		{
			texto:
				'Pergunta quanto a União, os estados e os municípios investem em cultura, como avança a implementação do Sistema Nacional de Cultura e como a sociedade civil participa. Mostra, por exemplo, que 39,5% dos municípios destinaram mais de 2% da receita corrente líquida à cultura em 2025, contra 18,9% em 2019.'
		},
		{
			texto:
				'Pergunta como os recursos da Lei Rouanet, da Política Nacional Aldir Blanc e da Lei Paulo Gustavo se distribuem pelo território e quem os recebe. Também pergunta se essas políticas trazem novos agentes culturais ou mantêm os que já tinham acesso, e como o fomento direto fortalece a Política Nacional Cultura Viva. Demonstra que a Aldir Blanc executou R$ 2,9 bilhões e contemplou 167,8 mil agentes culturais no primeiro ciclo, e mais da metade desses recursos (51,4%) foi destinado a municípios do interior.'
		},
		{
			texto:
				'Percorre os instrumentos de reconhecimento e proteção: prêmios a mestres e mestras, inventários, registros, tombamentos, línguas, museus, Pontos e Pontões de Cultura e Pontos de Memória. Revela que 94% dos 826 mestres e mestras premiados pelo Ministério receberam o prêmio uma única vez e que 79,8% dos Pontos e Pontões de Cultura que informaram suas ações estruturantes atuam com patrimônio, memória ou povos e comunidades tradicionais.'
		},
		{
			texto:
				'Investiga a presença das artes na educação básica, quem as ensina e quem chega ao ensino superior na área. O componente de Artes está registrado em 72,4% das escolas, mas só 5,9% têm ateliê e 63,2% não têm biblioteca. As vagas no ensino superior em Arte e Cultura cresceram 171,5% entre 2015 e 2024, sobretudo a distância.'
		},
		{
			texto:
				'Mostra onde estão os equipamentos culturais, quem os frequenta e se são acessíveis. Cerca de 1.644 municípios não têm nenhum equipamento cultural público mapeado. A participação em atividades presenciais cresceu entre 2023 e 2026, mas nenhuma das atividades investigadas alcança mais da metade da população.'
		},
		{
			texto:
				'Mede o peso da economia criativa, quantas pessoas trabalham nela e se é possível viver desse trabalho. São 5,2 milhões de trabalhadores, 44,6% deles na informalidade. O salário médio formal supera a média nacional em 25%, mas as diferenças por gênero, raça e escolaridade são expressivas.'
		},
		{
			texto:
				'Trata da proteção dos territórios e das culturas dos povos indígenas, quilombolas e comunidades tradicionais, e dos impactos das mudanças climáticas sobre o setor cultural. Também evidencia uma lacuna: ainda não há dados sobre ações de adaptação e resiliência climática da cultura.'
		},
		{
			texto:
				'Analisa quem acessa, produz e consome cultura no ambiente digital, quais conteúdos brasileiros e expressões da diversidade ganham espaço nas plataformas e que alternativas públicas garantem sua circulação e preservação. Também investiga a proteção dos direitos e a remuneração de autores e artistas em ambiente digital.'
		}
	].map((eixo, i) => ({ ...eixo, numero: i + 1, titulo: NOMES_EIXOS[i], disponivel: LISTA_EIXOS[i].disponivel, pdf: LISTA_EIXOS[i].pdf }));
</script>

<svelte:head>
	<title>Cultura em Números: dados digitais</title>
	<meta
		name="description"
		content="Anuário estatístico do SNIIC que acompanha, em dados, os oito eixos do Plano Nacional de Cultura."
	/>
</svelte:head>

<main style={estiloSniic()}>
	<header class="capa">
		<div class="capa-conteudo">
			<div class="capa-texto">
				<p class="kicker"><Flor tamanho={18} /> Cultura em Números 2026</p>
				<h1>
					Para onde caminha a cultura no Brasil?
					<span class="subtitulo">Como ler o Cultura em Números</span>
				</h1>
				<p class="lede">
					O Cultura em Números é o anuário estatístico do Sistema Nacional de Informações e Indicadores
					Culturais (SNIIC). Ele reúne, organiza e interpreta os dados sobre a cultura brasileira para
					responder a uma pergunta simples e decisiva: como estamos?
				</p>
				<a class="chamada" href="#eixos-titulo">Conhecer os oito eixos</a>
			</div>
			<!-- Decorativa: as flores das capas dos eixos, nas cores do SNIIC. -->
			<div class="capa-arte" aria-hidden="true">
				<svg viewBox="0 0 1000 1000" focusable="false">
					{#each FLORES_CAPA as forma, i (i)}
						<path
							d={forma.d}
							transform={forma.transform}
							fill={forma.fill ?? 'none'}
							stroke={forma.stroke}
							stroke-width={forma.strokeWidth}
						/>
					{/each}
				</svg>
			</div>
		</div>
		<div class="faixa-cores" aria-hidden="true">
			{#each SEQUENCIA_SNIIC as cor (cor)}<span style:background={cor}></span>{/each}
		</div>
	</header>

	<section class="sobre" aria-labelledby="sobre-titulo">
		<div class="sobre-texto">
			<h2 id="sobre-titulo">Um Plano construído com milhares de vozes</h2>
			<p>
				O Plano Nacional de Cultura vai orientar as políticas culturais do país na próxima década. Mais
				que um documento técnico, ele é resultado de uma mobilização histórica: a 4ª Conferência Nacional
				de Cultura, 17 oficinas com a Enap, 27 oficinas territoriais com 1,8 mil participantes e uma
				consulta pública na plataforma Brasil Participativo, com 4,2 mil respostas e 1,2 mil propostas de
				metas.
			</p>
			<p>
				Toda essa mobilização organizou as prioridades do país em oito eixos estratégicos. Eles são a
				espinha dorsal dessa publicação: cada capítulo corresponde a um eixo e traduz seus desafios em
				perguntas que os dados ajudam a responder.
			</p>
		</div>

		<aside class="sniic">
			<p>
				Explore a estrutura completa do novo Plano Nacional de Cultura
				<a
					href="https://www.gov.br/cultura/pt-br/centrais-de-conteudo/publicacoes/plano-nacional-de-cultura-2025-2035/PNC_digital.pdf"
					target="_blank"
					rel="noopener noreferrer">no PDF do Plano, no site do Ministério da Cultura</a
				>.
			</p>
		</aside>
	</section>

	<section class="estrutura" aria-labelledby="estrutura-titulo">
		<h2 id="estrutura-titulo">O que você vai encontrar em cada capítulo</h2>
		<ol {@attach revelar()}>
			{#each ESTRUTURA as item, i (item.titulo)}
				<li style={corSniic(i)} style:--ordem={i}>
					<span class="passo" aria-hidden="true">{i + 1}</span>
					<div>
						<h3>{item.titulo}</h3>
						<p>{item.texto}</p>
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section class="indice" aria-labelledby="eixos-titulo">
		<h2 id="eixos-titulo">Os oito eixos, em perguntas</h2>
		<ol class="eixos">
			{#each EIXOS_EM_PERGUNTAS as eixo, i (eixo.numero)}
				<!-- O card inteiro leva ao eixo: o link do título se estende sobre ele. Os
					 eixos sem narrativa levam à página "Em preparação" (+error.svelte). -->
				<li style={corSniic(i)}>
					<!-- Decorativa: o gráfico de destaque do eixo, sem textos (static/img/eixos); nos
						 eixos sem narrativa, um gráfico do anuário recortado do banner. -->
					<img class="thumb" src={asset(`img/eixos/eixo-${eixo.numero}.webp` as AssetPath)} alt="" width="800" height="500" loading="lazy" />
					<span class="numero" aria-hidden="true">{eixo.numero}</span>
					<div>
						<h3>
							<a href={resolve(`eixo/${eixo.numero}`)}><span class="leitor-de-tela">Eixo {eixo.numero}: </span>{eixo.titulo}</a>
						</h3>
						<p>{eixo.texto}</p>
						<span class="ir" aria-hidden="true">
							{eixo.disponivel ? `Ler o Eixo ${eixo.numero}` : 'Em preparação'}
						</span>
						{#if eixo.pdf}
							<a class="pdf" href={eixo.pdf} target="_blank" rel="noopener">Baixar em PDF</a>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section id="destaques" class="destaques" aria-labelledby="destaques-titulo">
		<div class="destaques-cabecalho">
			<h2 id="destaques-titulo">Destaques dos eixos</h2>
			<p>Um gráfico de cada eixo para começar. Os destaques completos contam o resto da história.</p>
		</div>

		{#each data.destaques as { eixo, secao, dados } (eixo.numero)}
			<article class="destaque" style={estiloDoEixo(eixo.pillarId)} aria-labelledby="destaque-{eixo.numero}">
				<header class="faixa" class:com-arte={!!eixo.capa}>
					<!-- A arte da capa do eixo, pequena, como no painel de dados: as
						 flores atrás do número, cortadas pelas bordas da faixa. -->
					{#if eixo.capa}
						<div class="faixa-arte">
							<ArteCapa arte={eixo.capa} numero={eixo.numero} />
						</div>
					{:else}
						<span class="faixa-numero" aria-hidden="true">{eixo.numero}</span>
					{/if}
					<div class="faixa-texto">
						<p class="faixa-rotulo">Eixo {eixo.numero} · Destaques</p>
						<h3 id="destaque-{eixo.numero}">
							<span class="leitor-de-tela">Eixo {eixo.numero}: </span>{eixo.titulo}
						</h3>
					</div>
				</header>
				<div class="destaque-corpo" class:largo={secao.largo}>
					<div class="destaque-texto">
						<p>
							{#each trechos(eixo.destaque.texto) as t, i (i)}{#if t.valor}<strong>{t.texto}</strong
									>{:else}{t.texto}{/if}{/each}
						</p>
						<a href={resolve(`eixo/${eixo.numero}`)}>Ler o Eixo {eixo.numero}</a>
					</div>
					<div class="destaque-grafico">
						<GraficoDestaque {secao} {dados} pillarId={eixo.pillarId} />
					</div>
				</div>
			</article>
		{/each}
	</section>

	<section class="fontes" aria-labelledby="fontes-titulo">
		<div class="sobre-texto">
			<h2 id="fontes-titulo">Fontes seguras, em formato dinâmico</h2>
			<p>
				O Cultura em Números reúne estatísticas de fontes oficiais e de referência: registros do Sistema
				MinC, sistemas do Governo Federal, dados de estados e municípios e pesquisas públicas e privadas.
				As fontes são citadas junto a cada gráfico, mapa e tabela, para que qualquer leitor possa conferir
				de onde vem cada número.
			</p>
			<p>
				Além dos cadernos por eixo, com análises objetivas, a publicação conta com painéis interativos
				para explorar os indicadores com mais detalhe. Assim, gestores, conselheiros, pesquisadores e
				cidadãos encontram a informação de que precisam para planejar, decidir e acompanhar as políticas
				culturais.
			</p>
			<a class="chamada-bases" href={resolve('/bases')}>Conhecer as bases de dados de cada eixo</a>
		</div>
	</section>

	<footer class="rodape">
		<p>Cultura em Números 2026 · SNIIC · Ministério da Cultura</p>
	</footer>
</main>

<style>
	main {
		/* As formas de fundo vazam das seções; `clip` corta sem quebrar o layout. */
		overflow-x: clip;
		--gutter: 16px;
		--largura: 72rem;
	}

	h2 {
		margin: 0 0 1rem;
		font-family: var(--font-display);
		font-size: clamp(1.6rem, 3.5vw, 2.25rem);
		font-weight: 700;
		letter-spacing: -0.01em;
	}

	/* Capa */
	.capa {
		position: relative;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
		overflow: hidden;
	}

	/* As seis cores do SNIIC, lado a lado, fecham a capa. */
	.faixa-cores {
		position: relative;
		z-index: 1;
		display: flex;
		height: 0.75rem;
		border-top: 0px solid var(--paper);
	}

	.faixa-cores span {
		flex: 1;
	}

	.capa-conteudo {
		position: relative;
		max-width: var(--largura);
		margin: 0 auto;
		padding: 4rem var(--gutter) 0;
	}

	.capa-texto {
		position: relative;
		z-index: 1;
	}

	/* As flores das capas dos eixos, nas cores do SNIIC. No celular, abaixo do
	   texto e cortadas pela faixa de cores, como as flores que saem da página. */
	.capa-arte {
		position: relative;
		height: 15rem;
		margin: 2.5rem calc(-1 * var(--gutter)) 0;
	}

	.capa-arte svg {
		position: absolute;
		bottom: -35%;
		right: -12%;
		width: min(110%, 30rem);
		height: auto;
		overflow: visible;
	}

	/* No desktop, à direita do texto, da altura da capa, saindo pela borda
	   direita e pelo pé dela. */
	@media (min-width: 900px) {
		.capa-conteudo {
			padding-block: 6rem 6.5rem;
		}

		.capa-texto {
			max-width: 58%;
		}

		.capa-arte {
			position: absolute;
			inset: 0 calc(-1 * max(var(--gutter), (100vw - var(--largura)) / 2)) 0 auto;
			width: clamp(24rem, 46vw, 46rem);
			height: auto;
			margin: 0;
		}

		.capa-arte svg {
			top: 6%;
			bottom: auto;
			right: -4%;
			width: 100%;
		}
	}

	.kicker {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 0;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		font-size: 0.85rem;
	}

	/* A flor na cor da capa sumiria: aqui ela sai no amarelo. */
	.kicker :global(g) {
		fill: var(--eixo-numero);
	}

	h1 {
		max-width: 14em;
		margin: 0.75rem 0 1.5rem;
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 6vw, 4rem);
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: -0.015em;
	}

	.subtitulo {
		display: block;
		margin-top: 0.75rem;
		font-size: 0.45em;
		line-height: 1.2;
		letter-spacing: 0;
	}

	.lede {
		max-width: var(--measure);
		margin: 0 0 2rem;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.5;
	}

	.chamada {
		display: inline-block;
		padding: 0.7rem 1.25rem;
		border-radius: 999px;
		background: var(--eixo-numero);
		color: var(--ink);
		font-weight: 700;
		text-decoration: none;
	}

	.chamada:hover,
	.chamada:focus-visible {
		background: var(--paper);
	}

	/* Na seção de fontes, sobre o fundo claro da página. */
	.chamada-bases {
		display: inline-block;
		margin-top: 0.5rem;
		padding: 0.7rem 1.25rem;
		border-radius: 999px;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
		font-weight: 700;
		text-decoration: none;
	}

	.chamada-bases:hover,
	.chamada-bases:focus-visible {
		text-decoration: underline;
	}

	/* Sobre a publicação */
	.sobre {
		display: grid;
		gap: 2.5rem;
		max-width: var(--largura);
		margin: 0 auto;
		padding: 4.5rem var(--gutter) 2rem;
	}

	.sobre-texto {
		max-width: var(--measure);
	}

	.sobre-texto h2:not(:first-child) {
		margin-top: 3rem;
	}

	.sobre-texto p {
		margin: 0 0 1rem;
		font-size: 1.05rem;
	}

	/* O card no azul do SNIIC, com a tinta clara, como a capa. */
	.sniic {
		align-self: start;
		padding: 1.75rem;
		border-radius: 8px;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
	}

	.sniic p {
		margin: 0;
		font-size: 1.05rem;
	}

	.sniic a {
		font-weight: 700;
		color: inherit;
		overflow-wrap: anywhere;
	}

	@media (min-width: 900px) {
		.sobre {
			grid-template-columns: minmax(0, 1fr) 20rem;
			column-gap: 4rem;
		}

		.sniic {
			position: sticky;
			top: 2rem;
			margin-top: 3.5rem;
		}
	}

	/* Fontes */
	.fontes {
		max-width: var(--largura);
		margin: 0 auto;
		padding: 3rem var(--gutter) 2rem;
	}

	/* Como ler cada eixo */
	.estrutura {
		max-width: var(--largura);
		margin: 0 auto;
		padding: 3rem var(--gutter);
	}

	.estrutura ol {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 2rem;
		margin: 2rem 0 0;
		padding: 0;
		list-style: none;
	}

	.estrutura li {
		display: flex;
		gap: 1rem;
	}

	/* Os passos aparecem em sequência quando entram na tela, como os achados. */
	@media (prefers-reduced-motion: no-preference) {
		.estrutura li {
			opacity: 0;
			transform: translateY(1rem);
			transition:
				opacity 0.8s ease-out,
				transform 0.8s ease-out;
			transition-delay: calc(var(--ordem) * 0.2s);
		}

		.estrutura ol:global(.revelado) li {
			opacity: 1;
			transform: none;
		}
	}

	.passo {
		flex-shrink: 0;
		font-family: var(--font-display);
		font-size: 3.25rem;
		font-weight: 700;
		line-height: 1;
		color: var(--cor);
	}

	.estrutura h3 {
		margin: 0.25rem 0 0.4rem;
		font-size: 1.1rem;
	}

	.estrutura p {
		margin: 0;
		color: var(--ink-muted);
	}

	/* Destaques */
	.destaques {
		max-width: var(--largura);
		margin: 0 auto;
		padding: 3rem var(--gutter) 1rem;
	}

	.destaques-cabecalho p {
		max-width: var(--measure);
		margin: 0 0 2.5rem;
		font-size: 1.05rem;
		color: var(--ink-muted);
	}

	.destaque {
		margin-bottom: 4rem;
		border: 1px solid var(--rule);
		border-radius: 8px;
		overflow: hidden;
	}

	.faixa {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		padding: 1.25rem 1.5rem;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
	}

	.faixa-numero {
		font-family: var(--font-display);
		font-size: clamp(3.5rem, 8vw, 5rem);
		font-weight: 700;
		line-height: 1;
		/* Descarta o espaço do descendente, que o algarismo não usa. */
		margin-bottom: -0.2em;
		color: var(--eixo-numero);
	}

	.faixa-rotulo {
		margin: 0 0 0.35rem;
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	/* Com a arte, a faixa vira uma capa pequena: as flores e o número à
	   esquerda, da altura da faixa e cortados por ela; o título à direita. */
	.faixa.com-arte {
		--altura-arte: clamp(8rem, 16vw, 12rem);
		gap: clamp(1rem, 3vw, 2.5rem);
		min-height: var(--altura-arte);
		padding-block: 0;
		padding-left: 0;
		overflow: hidden;
	}

	/* Num título longo, a faixa fica mais alta que a arte: ela desce até o pé,
	   de onde as flores saem, como nas capas. */
	.faixa-arte {
		flex: none;
		align-self: stretch;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
	}

	.faixa-arte :global(.arte) {
		width: auto;
		height: var(--altura-arte);
	}

	.com-arte .faixa-texto {
		padding-block: 1.25rem;
	}

	.faixa h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.15rem, 2.5vw, 1.5rem);
		font-weight: 700;
	}

	.destaque-corpo {
		display: grid;
		gap: 2rem;
		padding: 1.75rem 1.5rem;
	}

	.destaque-texto p {
		margin: 0 0 1.5rem;
		font-size: 1.1rem;
		font-weight: 700;
		line-height: 1.45;
	}

	/* Os valores marcados com `**`, como nos passos do scroll. */
	.destaque-texto strong {
		font-family: var(--font-display);
		font-size: 1.9em;
		line-height: 1;
		color: var(--eixo-accent);
		white-space: nowrap;
	}

	.destaque-texto a {
		font-weight: 700;
		color: var(--eixo-secondary);
	}

	.destaque-texto a::after {
		content: ' →';
	}

	.destaque-grafico {
		min-width: 0;
	}

	@media (min-width: 900px) {
		.destaque-corpo {
			grid-template-columns: 18rem minmax(0, 1fr);
			gap: 3rem;
			align-items: center;
			padding: 2.5rem;
		}

		/* Gráficos com muitas colunas ficam com a largura toda, sob o texto. */
		.destaque-corpo.largo {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.5rem;
		}

		.largo .destaque-texto {
			display: flex;
			align-items: baseline;
			justify-content: space-between;
			gap: 3rem;
		}

		.largo .destaque-texto p {
			max-width: var(--measure);
			margin: 0;
		}

		.largo .destaque-texto a {
			flex-shrink: 0;
		}
	}

	/* Índice */
	.indice {
		max-width: var(--largura);
		margin: 0 auto;
		padding: 2rem var(--gutter) 3rem;
	}

	.eixos {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
		gap: 2.5rem 2rem;
		margin: 1.5rem 0 0;
		padding: 0;
		list-style: none;
	}

	/* Sem caixa: a thumb do gráfico em cima e, embaixo, o número ao lado do
	   texto. */
	.eixos li {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		column-gap: 1rem;
		align-content: start;
	}

	.thumb {
		grid-column: 1 / -1;
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 8 / 5;
		margin-bottom: 1rem;
		border-radius: 8px;
		border-bottom: 6px solid var(--cor);
		background: #fff;
	}

	.eixos h3 {
		margin: 0.2rem 0 0.5rem;
		font-family: var(--font-display);
		font-size: 1.15rem;
	}

	.eixos p {
		margin: 0;
		color: var(--ink-muted);
	}

	.eixos li {
		position: relative;
	}

	.eixos h3 a {
		color: inherit;
		text-decoration: none;
	}

	/* O link do título cobre o card inteiro. */
	.eixos h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
	}

	.eixos h3 a:focus-visible {
		outline: none;
	}

	.eixos li:has(a:focus-visible) {
		outline: 2px solid var(--cor);
		outline-offset: 6px;
		border-radius: 8px;
	}

	.ir {
		display: inline-block;
		margin-top: 0.75rem;
		font-weight: 700;
		color: var(--eixo-secondary);
	}

	.ir::after {
		content: ' →';
	}

	.eixos li:hover .ir,
	.eixos li:hover h3 {
		text-decoration: underline;
	}

	.eixos li:hover .thumb {
		filter: brightness(0.97);
	}

	/* Por cima do link do título, que cobre o card inteiro. */
	.pdf {
		position: relative;
		z-index: 2;
		display: inline-block;
		margin: 0.75rem 0 0 1.25rem;
		font-weight: 700;
		color: var(--ink-muted);
	}

	.pdf:hover,
	.pdf:focus-visible {
		color: var(--eixo-secondary);
	}

	.numero {
		flex-shrink: 0;
		min-width: 1.5ch;
		font-family: var(--font-display);
		font-size: 2.5rem;
		font-weight: 700;
		line-height: 1;
		color: var(--cor);
	}

	.rodape {
		max-width: var(--largura);
		margin: 0 auto;
		padding: 2rem var(--gutter) 4rem;
		border-top: 1px solid var(--rule);
		font-size: 0.85rem;
		color: var(--ink-muted);
	}

	.leitor-de-tela {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
