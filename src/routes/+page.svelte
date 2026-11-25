<script lang="ts">
	import Flor from '#lib/components/Flor.svelte';
	import FormaDecorativa from '#lib/components/FormaDecorativa.svelte';
	import GraficoDestaque from '#lib/components/GraficoDestaque.svelte';
	import { revelar } from '#lib/attachments/revelar.ts';
	import { trechos } from '#lib/destaques.ts';
	import { LISTA_EIXOS } from '#lib/eixos/index.ts';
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
				'As seções seguintes têm títulos em forma de pergunta e investigam a realidade cultural com dados disponíveis.'
		},
		{
			titulo: 'Boxes ao longo do texto',
			texto:
				'Ao longo delas, boxes explicam conceitos, conectam os dados ao Plano e trazem as recomendações do SNIIC.'
		}
	];

	/** Os nomes dos eixos valem também para os que ainda não têm narrativa digital. */
	const EIXOS_EM_PERGUNTAS = [
		{
			titulo: 'Gestão e Participação Social',
			texto:
				'Pergunta quanto a União, os estados e os municípios investem em cultura, como avança a implementação do Sistema Nacional de Cultura e como a sociedade civil participa. Mostra, por exemplo, que 39,5% dos municípios destinaram mais de 2% da receita corrente líquida à cultura em 2025, contra 18,9% em 2019.'
		},
		{
			titulo: 'Fomento à Cultura',
			texto:
				'Pergunta como os recursos da Lei Rouanet, da Política Nacional Aldir Blanc e da Lei Paulo Gustavo se distribuem pelo território e quem os recebe. Também pergunta se essas políticas trazem novos agentes culturais ou mantêm os que já tinham acesso, e como o fomento direto fortalece a Política Nacional Cultura Viva. Demonstra que a Aldir Blanc executou R$ 2,9 bilhões e contemplou 167,8 mil agentes culturais no primeiro ciclo, e mais da metade desses recursos (51,4%) foi destinado a municípios do interior.'
		},
		{
			titulo: 'Patrimônio e Memória',
			texto:
				'Percorre os instrumentos de reconhecimento e proteção: prêmios a mestres e mestras, inventários, registros, tombamentos, línguas, legislação e Pontos de Memória. Revela que 94% dos 826 mestres e mestras premiados pelo Ministério receberam o prêmio uma única vez e que 9 das 22 línguas avaliadas estão desaparecendo ou severamente ameaçadas.'
		},
		{
			titulo: 'Formação e Capacitação',
			texto:
				'Investiga a presença das artes na educação básica, quem as ensina e quem chega ao ensino superior na área. O componente de Artes está registrado em 72,4% das escolas, mas só 5,9% têm ateliê e 63,2% não têm biblioteca. As vagas no ensino superior em Arte e Cultura cresceram 171,5% entre 2015 e 2024, sobretudo a distância.'
		},
		{
			titulo: 'Infraestrutura e Espaços Culturais',
			texto:
				'Mostra onde estão os equipamentos culturais, quem os frequenta e se são acessíveis. Cerca de 1.332 municípios não têm nenhum equipamento cultural público mapeado. A participação em atividades presenciais cresceu entre 2023 e 2026, mas nenhuma das atividades investigadas alcança mais da metade da população.'
		},
		{
			titulo: 'Economia Criativa e Proteção Social',
			texto:
				'Mede o peso da economia criativa, quantas pessoas trabalham nela e se é possível viver desse trabalho. São 5,2 milhões de trabalhadores, 44,6% deles na informalidade. O salário médio formal supera a média nacional em 25%, mas as diferenças por gênero, raça e escolaridade são expressivas.'
		},
		{
			titulo: 'Cultura, Bem Viver e Ação Climática',
			texto:
				'Trata da proteção dos territórios e das culturas dos povos indígenas, quilombolas e comunidades tradicionais, e dos impactos das mudanças climáticas sobre o setor cultural. Também evidencia uma lacuna: ainda não há dados sobre ações de adaptação e resiliência climática da cultura.'
		},
		{
			titulo: 'Cultura Digital e Direitos Digitais',
			texto:
				'Analisa como os brasileiros consomem cultura no ambiente digital, quem enfrenta barreiras e quais infraestruturas públicas sustentam esse acesso. Em 2026, 65% das pessoas de 16 a 65 anos acessavam a Netflix; a Tela Brasil, plataforma pública de audiovisual, foi citada por 2,5%.'
		}
	].map((eixo, i) => ({ ...eixo, numero: i + 1, disponivel: LISTA_EIXOS[i].disponivel }));
</script>

<svelte:head>
	<title>Cultura em Números: dados digitais</title>
	<meta
		name="description"
		content="A publicação do SNIIC que acompanha, em dados, os oito eixos do Plano Nacional de Cultura."
	/>
</svelte:head>

<main style={estiloSniic()}>
	<header class="capa">
		<FormaDecorativa espelhar tamanho="clamp(14rem, 34vw, 28rem)" class="forma-capa" />
		<div class="capa-conteudo">
			<p class="kicker"><Flor tamanho={18} /> Cultura em Números 2026</p>
			<h1>
				Para onde caminha a cultura no Brasil?
				<span class="subtitulo">Como ler o Cultura em Números</span>
			</h1>
			<p class="lede">
				Esta publicação acompanha a cultura brasileira a partir dos oito eixos do novo Plano Nacional de
				Cultura. Em cada um, você encontra os desafios apontados pela sociedade, os objetivos definidos
				para os próximos dez anos e os dados disponíveis para saber onde estamos.
			</p>
			<a class="chamada" href="#eixos-titulo">Conhecer os oito eixos</a>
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
				espinha dorsal desta publicação: cada capítulo corresponde a um eixo e traduz seus desafios em
				perguntas que os dados ajudam a responder.
			</p>
		</div>

		<aside class="sniic">
			<p>
				Explore a estrutura completa do novo Plano Nacional de Cultura em:
				<a href="https://bit.ly/pnc-2026-2036" target="_blank" rel="noopener noreferrer"
					>bit.ly/pnc-2026-2036</a
				>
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
				<li style={corSniic(i)}>
					<span class="numero" aria-hidden="true">{eixo.numero}</span>
					<div>
						<h3><span class="leitor-de-tela">Eixo {eixo.numero}: </span>{eixo.titulo}</h3>
						<p>{eixo.texto}</p>
						{#if eixo.disponivel}
							<a href="/eixo/{eixo.numero}">Ler o Eixo {eixo.numero}</a>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section id="destaques" class="destaques" aria-labelledby="destaques-titulo">
		<div class="destaques-cabecalho">
			<h2 id="destaques-titulo">Destaques dos eixos</h2>
			<p>Um gráfico de cada eixo para começar. A narrativa completa conta o resto da história.</p>
		</div>

		{#each data.destaques as { eixo, secao, dados } (eixo.numero)}
			<article class="destaque" style={estiloDoEixo(eixo.pillarId)} aria-labelledby="destaque-{eixo.numero}">
				<header class="faixa">
					<span class="faixa-numero" aria-hidden="true">{eixo.numero}</span>
					<div>
						<p class="faixa-rotulo">Eixo {eixo.numero}</p>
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
						<a href="/eixo/{eixo.numero}">Ler o Eixo {eixo.numero}</a>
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

	.capa :global(.forma-capa) {
		--decoracao: var(--eixo-numero);
		top: -4rem;
		right: -6rem;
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
		z-index: 1;
		max-width: var(--largura);
		margin: 0 auto;
		padding: 5rem var(--gutter) 4.5rem;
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

	.sniic {
		align-self: start;
		padding: 1.75rem;
		border-left: 6px solid var(--eixo-secondary);
		background: var(--paper-muted);
	}

	.sniic p {
		margin: 0;
		font-size: 1.05rem;
	}

	.sniic a {
		font-weight: 700;
		color: var(--eixo-secondary);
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
		font-family: var(--font-numero);
		font-size: 3.25rem;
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
		font-family: var(--font-numero);
		font-size: clamp(3.5rem, 8vw, 5rem);
		line-height: 1;
		/* Descarta o espaço do descendente, que o algarismo não usa. */
		margin-bottom: -0.2em;
		color: var(--eixo-numero);
	}

	.faixa-rotulo {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		opacity: 0.85;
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
		font-family: var(--font-valor);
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
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
		gap: 1rem;
		margin: 1.5rem 0 0;
		padding: 0;
		list-style: none;
	}

	.eixos li {
		display: flex;
		gap: 1rem;
		align-items: flex-start;
		padding: 1.25rem;
		border: 1px solid var(--rule);
		border-top: 6px solid var(--cor);
		border-radius: 8px;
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

	.eixos a {
		display: inline-block;
		margin-top: 0.75rem;
		font-weight: 700;
		color: var(--eixo-secondary);
	}

	.eixos a::after {
		content: ' →';
	}

	.numero {
		flex-shrink: 0;
		min-width: 1.5ch;
		font-family: var(--font-numero);
		font-size: 2.5rem;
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
