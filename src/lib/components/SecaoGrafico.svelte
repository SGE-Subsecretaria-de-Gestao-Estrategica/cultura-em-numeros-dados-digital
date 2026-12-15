<!--
	Uma seção de gráfico da narrativa: junta as props de texto da configuração
	com as de dados do JSON, liga cada parágrafo a uma etapa do gráfico e
	entrega tudo ao Scrolly. Sem dados, mostra o que o gráfico vai revelar em
	cada etapa, para a narrativa poder ser revisada antes dos números chegarem.
-->
<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import { caberNaAltura } from '#lib/attachments/caberNaAltura.ts';
	import { totaisVisiveis } from '#lib/attachments/totaisVisiveis.ts';
	import { agruparProps } from '#lib/eixos/agrupar.ts';
	import { GRAFICOS, prepararProps, type Definicao } from '#lib/eixos/graficos.ts';
	import type { ArquivoDados, SecaoGrafico } from '#lib/eixos/types.ts';
	import Explorar from './Explorar.svelte';
	import PadraoPontos from './PadraoPontos.svelte';
	import Scrolly from './Scrolly.svelte';

	type Props = {
		secao: SecaoGrafico;
		dados: ArquivoDados | null;
		pillarId: number;
	};

	let { secao, dados, pillarId }: Props = $props();

	let definicao: Definicao = $derived(GRAFICOS[secao.grafico]);
	// Mesmo ponto de quebra do Scrolly, onde texto e gráfico ficam lado a lado.
	const desktop = new MediaQuery('min-width: 900px');

	// No celular, uma série longa pode ter as colunas somadas em grupos.
	let agrupado = $derived(
		agruparProps(
			prepararProps(definicao, {
				pillarId,
				...secao.props,
				...(desktop.current ? secao.propsDesktop : secao.propsCelular),
				...dados?.props
			}),
			desktop.current ? null : secao.agruparNoCelular
		)
	);
	let propsGrafico = $derived(agrupado.props);
	let etapas = $derived(definicao.etapas(propsGrafico));

	/** Etapa do gráfico para cada parágrafo; sem `etapa`, vale a posição. */
	let etapaDoPasso = $derived(secao.passos.map((p, i) => p.etapa ?? i));

	$effect(() => {
		if (!import.meta.env.DEV) return;
		const fora = etapaDoPasso.filter((e) => e >= etapas.length || e < -1);
		if (fora.length)
			console.warn(
				`[${secao.id}] etapas ${fora.join(', ')} não existem em ${secao.grafico} (0 a ${etapas.length - 1}).`
			);
	});

	/**
	 * Depois do último parágrafo, o passo de exploração livre: o gráfico
	 * completo, com o realce que o leitor escolher.
	 */
	let indiceExplorar = $derived(secao.passos.length);
	let opcoes = $derived(definicao.destaques?.(propsGrafico) ?? []);
	/** A cor de cada opção no gráfico, para os botões levarem a mesma. */
	let cores = $derived(definicao.cores?.(propsGrafico) ?? {});

	/**
	 * No celular, o título e o subtítulo saem do gráfico e a seção os desenha
	 * ela mesma, para o "Explore o gráfico" entrar logo abaixo deles, na
	 * largura toda e preso com o gráfico (sticky), em vez de num passo à parte.
	 */
	let cabecalhoProprio = $derived(!desktop.current);
	let titulo = $derived((propsGrafico as { title?: string }).title);
	let subtitulo = $derived((propsGrafico as { subtitle?: string }).subtitle);
	let destaqueLivre: string | null = $state(null);

	const etapaAtiva = (indice: number) => etapaDoPasso[indice] ?? -1;
	const destaqueAtivo = (indice: number) =>
		indice === indiceExplorar ? destaqueLivre : (secao.passos[indice]?.destaque ?? null);

	/**
	 * No celular, os índices em `data` das colunas cujo total o parágrafo
	 * mostra; ao explorar, os de todos os parágrafos.
	 */
	const totaisDoPasso = (indice: number) => {
		if (!secao.valoresSoNoDestaque || desktop.current) return null;
		const data = (propsGrafico as { data?: { label: string }[] }).data ?? [];
		const passos = indice === indiceExplorar ? secao.passos : [secao.passos[indice]];
		const valores = passos.flatMap((p) => p?.valores ?? []).map(agrupado.grupoDe);
		return data.flatMap((d, i) => (valores.includes(d.label) ? [i] : []));
	};
</script>

<!-- A legenda, quando o gráfico tem uma à parte: no desktop, no pé da coluna
	de texto, e o gráfico fica com a coluna inteira; no celular, abaixo dele.
	Com ela, a etapa ativa mais acima, onde o texto não passa por trás dela. -->
{#snippet legenda()}
	{#if definicao.legenda}
		{@const Legenda = definicao.legenda}
		<Legenda {...propsGrafico} />
	{/if}
{/snippet}

{#snippet controlesExplorar()}
	<Explorar {opcoes} {cores} bind:destaque={destaqueLivre} toque={!desktop.current} />
{/snippet}

<!-- No celular, o passo de exploração fica vazio (só marca quando ele começa):
	os controles vão para o cabeçalho do gráfico. -->
{#snippet passoExplorar()}
	{#if !cabecalhoProprio}{@render controlesExplorar()}{/if}
{/snippet}

<Scrolly
	steps={secao.passos.map((p) => p.texto)}
	lateral={dados && definicao.legenda && desktop.current ? legenda : undefined}
	offset={definicao.legenda ? 0.4 : undefined}
	largo={secao.largo}
	explorar={dados ? passoExplorar : undefined}
>
	{#snippet fundo()}
		{#if secao.fundo === 'pontos'}<PadraoPontos semente={secao.id.length} />{/if}
	{/snippet}
	{#snippet graphic(indice)}
		{#if dados}
			{@const Grafico = definicao.componente}
			<div
				class="grafico"
				{@attach totaisVisiveis(() => totaisDoPasso(indice))}
				{@attach caberNaAltura(() => !!secao.caberNaTela && desktop.current)}
			>
				{#if cabecalhoProprio}
					<header class="cabecalho">
						{#if titulo}<h3>{titulo}</h3>{/if}
						{#if subtitulo}<p>{subtitulo}</p>{/if}
						{#if indice === indiceExplorar}
							<div class="explorar">{@render controlesExplorar()}</div>
						{/if}
					</header>
				{/if}
				<Grafico
					{...propsGrafico}
					{...cabecalhoProprio ? { title: undefined, subtitle: undefined } : {}}
					step={etapaAtiva(indice)}
					highlight={destaqueAtivo(indice)}
				/>
				{#if definicao.legenda && !desktop.current}
					<div class="legenda">{@render legenda()}</div>
				{/if}
				{#if dados.status === 'transcrito-pdf'}
					<p class="provisorio" title={dados.nota}>Dados provisórios, transcritos do PDF.</p>
				{/if}
			</div>
		{:else}
			{@const etapa = etapas[etapaAtiva(indice)]}
			<div class="pendente" role="note">
				<p class="selo">Dados pendentes</p>
				<h3>{secao.props.title}</h3>
				{#if secao.props.subtitle}<p class="sub">{secao.props.subtitle}</p>{/if}
				<p class="etapa">
					<strong>{secao.grafico}</strong>, etapa {etapaAtiva(indice) + 1} de {etapas.length}:
					{etapa?.label ?? 'gráfico completo'}
				</p>
				<p class="formato">
					Arquivo esperado: <code>static/data/eixo-N/{secao.id}.json</code><br />
					<code>props</code>: {secao.formatoDados}
				</p>
			</div>
		{/if}
	{/snippet}
</Scrolly>

<style>
	.grafico {
		width: 100%;
		margin-inline: auto;
	}

	.legenda {
		margin-top: 1rem;
	}

	/* O cabeçalho do gráfico no celular, com as medidas e cores do título dos
	   gráficos do design system (ChartShell). */
	.cabecalho {
		margin-bottom: 0.75rem;
		font-family: 'General Sans Variable', system-ui, sans-serif;
	}

	.cabecalho h3 {
		margin: 0;
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.3;
		color: #2d2e2b;
	}

	.cabecalho p {
		margin: 0.25rem 0 0;
		font-size: 0.8125rem;
		line-height: 1.4;
		color: #808679;
	}

	/* "Explore o gráfico" logo abaixo do subtítulo, na largura toda. */
	.explorar {
		margin-top: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--rule);
		font-family: var(--font-body);
	}

	.provisorio {
		margin: 0.5rem 0 0;
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.pendente {
		width: 100%;
		padding: 2rem;
		border: 2px dashed var(--rule-strong);
		border-radius: 8px;
		background: var(--paper-muted);
	}

	.selo {
		display: inline-block;
		margin: 0 0 1rem;
		padding: 0.15rem 0.6rem;
		border-radius: 999px;
		background: var(--eixo-primary);
		color: var(--ink);
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	h3 {
		margin: 0 0 0.25rem;
		font-size: 1.25rem;
	}

	.sub {
		margin: 0 0 1.5rem;
		color: var(--ink-muted);
	}

	.etapa {
		margin: 0 0 1rem;
	}

	.formato {
		margin: 0;
		font-size: 0.85rem;
		color: var(--ink-muted);
		overflow-wrap: anywhere;
	}
</style>
