<!--
	As bases de dados da publicação: uma ficha por base, por eixo, com o órgão
	produtor, o que foi extraído, onde aparece no caderno, a situação no
	DataCultura e os gráficos do site que a usam. O eixo escolhido fica na URL
	(`?eixo=<n>`), para as páginas de cada eixo levarem direto às suas bases.
-->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import ArteCapa from '#lib/components/ArteCapa.svelte';
	import NavEixo from '#lib/components/NavEixo.svelte';
	import {
		BASES,
		BASES_COPIADAS_EM,
		FONTE_BASES,
		SIGNIFICADO_STATUS,
		STATUS,
		graficosDaBase,
		nomeDoEixo,
		type Base
	} from '#lib/bases/index.ts';
	import { LISTA_EIXOS, obterEixo } from '#lib/eixos/index.ts';
	import { CORES_SNIIC, estiloDoEixo, estiloSniic, paletaDoEixo, tintaSobreCor } from '#lib/tema.ts';

	const EIXOS = [...new Set(BASES.map((b) => b.eixo))].sort((a, b) => a - b);
	const TIPOS = [...new Set(BASES.map((b) => b.tipo))].sort((a, b) => a.localeCompare(b, 'pt-BR'));

	let eixo = $derived(Number(page.url.searchParams.get('eixo')) || null);
	/** O eixo escolhido, para a barra do topo: com ele, a troca entre destaques, painel e bases. */
	let eixoAtual = $derived(LISTA_EIXOS.find((e) => e.numero === eixo) ?? null);
	let configEixo = $derived(eixo ? obterEixo(eixo) : undefined);
	let status = $state('');
	let tipo = $state('');
	let busca = $state('');

	const escolherEixo = (n: number | null) => {
		const url = new URL(page.url.href);
		if (n) url.searchParams.set('eixo', String(n));
		else url.searchParams.delete('eixo');
		goto(url, { replace: true, reset: false });
	};

	const normalizar = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
	const texto = (b: Base) => normalizar([b.base, b.orgao, b.dados, b.detalhe].join(' '));

	let filtradas = $derived(
		BASES.filter(
			(b) =>
				(!eixo || b.eixo === eixo) &&
				(!status || b.statusDataCultura === status) &&
				(!tipo || b.tipo === tipo) &&
				(!busca.trim() || texto(b).includes(normalizar(busca.trim())))
		)
	);
	let porEixo = $derived(
		EIXOS.map((n) => ({ numero: n, bases: filtradas.filter((b) => b.eixo === n) })).filter((g) => g.bases.length)
	);

	/** Quantas bases de `lista` estão em cada status. */
	const contagem = (lista: Base[]) => STATUS.map((s) => ({ status: s, n: lista.filter((b) => b.statusDataCultura === s).length }));
	let resumo = $derived(contagem(eixo ? BASES.filter((b) => b.eixo === eixo) : BASES));
	let totalResumo = $derived(resumo.reduce((s, r) => s + r.n, 0));

	const limpar = () => {
		status = '';
		tipo = '';
		busca = '';
		escolherEixo(null);
	};

	const classeStatus = (s: string) => `status-${normalizar(s).replace(/\s+/g, '-')}`;

	/**
	 * As cores dos status, na ordem de STATUS, tiradas da paleta do eixo: a
	 * secundária e a variante dela para o que já está no DataCultura, a
	 * principal para o que não está, o destaque para o bloqueado e a variante
	 * da principal para o que falta confirmar. Sem eixo, as cores do SNIIC.
	 */
	let coresStatus = $derived.by(() => {
		if (!configEixo) {
			return [CORES_SNIIC.azul, CORES_SNIIC.verde, CORES_SNIIC.laranja, CORES_SNIIC.vermelho, CORES_SNIIC.amarelo];
		}
		const p = paletaDoEixo(configEixo.pillarId);
		return [p.secondary, p.secondaryVariant, p.primary, p.accent, p.primaryVariant];
	});
	/** --status-<status> e --status-<status>-tinta, a tinta legível sobre ela. */
	let estiloStatus = $derived(
		STATUS.map((st, i) => {
			const nome = classeStatus(st);
			return `--${nome}: ${coresStatus[i]}; --${nome}-tinta: ${tintaSobreCor(coresStatus[i])}`;
		}).join('; ')
	);
	const dataCopia = new Date(`${BASES_COPIADAS_EM}T12:00:00`).toLocaleDateString('pt-BR');
</script>

<svelte:head>
	<title>Bases de dados | Cultura em Números</title>
	<meta
		name="description"
		content="As bases de dados usadas em cada eixo do Cultura em Números: órgão produtor, o que foi extraído, onde aparece e a situação no DataCultura."
	/>
</svelte:head>

<!-- Nas cores do eixo escolhido, como nos destaques e no painel; sem eixo, ou
	 num eixo sem narrativa (e sem paleta), nas do SNIIC. -->
<div class="pagina" class:com-eixo={!!eixoAtual} style="{configEixo ? estiloDoEixo(configEixo.pillarId) : estiloSniic()}; {estiloStatus}">
	<NavEixo eixo={eixoAtual} vista="bases" eixosComBases={EIXOS} />

	<header
		class="cabecalho"
		class:com-arte={!!configEixo?.capa}
		style:--proporcao-arte={configEixo?.capa ? configEixo.capa.largura / configEixo.capa.altura : undefined}
	>
		<div class="conteudo">
			<!-- A arte da capa do eixo, como no cabeçalho do painel de dados. -->
			{#if configEixo?.capa}
				<div class="cabecalho-arte">
					<ArteCapa arte={configEixo.capa} numero={configEixo.numero} />
				</div>
			{/if}
			<div class="cabecalho-texto">
				<p class="sobretitulo">{#if eixo}Eixo {eixo} · Bases de dados{:else}Cultura em Números 2026{/if}</p>
				<h1>De onde vêm os dados</h1>
				<p class="intro">
					{#if eixo}As {BASES.filter((b) => b.eixo === eixo).length} bases de dados usadas no Eixo {eixo}{:else}As
						{BASES.length} bases de dados usadas nos eixos da publicação{/if}: quem as produz, o que foi extraído de
					cada uma, onde aparecem e se já estão no DataCultura, a infraestrutura de dados do Ministério da Cultura.
				</p>
			</div>
		</div>
	</header>

	<section class="resumo" aria-labelledby="resumo-titulo">
		<div class="conteudo">
			<h2 id="resumo-titulo">
				{#if eixo}Eixo {eixo}: situação no DataCultura{:else}Situação no DataCultura{/if}
			</h2>
			<div class="barra" role="img" aria-label={resumo.map((r) => `${r.status}: ${r.n}`).join(', ')}>
				{#each resumo as r (r.status)}
					{#if r.n}<span class="segmento {classeStatus(r.status)}" style="flex: {r.n}"></span>{/if}
				{/each}
			</div>
			<ul class="legenda-status">
				{#each resumo.filter((r) => r.n) as r (r.status)}
					<li>
						<span class="ponto {classeStatus(r.status)}" aria-hidden="true"></span>
						<span><strong>{r.n}</strong> {r.status} <span class="pct">({Math.round((r.n / (totalResumo || 1)) * 100)}%)</span></span>
						<span class="significado">{SIGNIFICADO_STATUS[r.status]}</span>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="catalogo" aria-labelledby="catalogo-titulo">
		<div class="conteudo">
			<h2 id="catalogo-titulo">As bases, eixo a eixo</h2>

			<div class="filtros">
				<div class="eixos" role="group" aria-label="Eixo">
					<button type="button" aria-pressed={!eixo} onclick={() => escolherEixo(null)}>Todos</button>
					{#each EIXOS as n (n)}
						<button type="button" aria-pressed={eixo === n} title={nomeDoEixo(n)} onclick={() => escolherEixo(n)}
							>Eixo {n}</button
						>
					{/each}
				</div>
				<div class="campos">
					<label>
						<span>Buscar</span>
						<input type="search" bind:value={busca} placeholder="Base, órgão ou dado" />
					</label>
					<label>
						<span>Situação no DataCultura</span>
						<select bind:value={status}>
							<option value="">Todas</option>
							{#each STATUS as s (s)}<option value={s}>{s}</option>{/each}
						</select>
					</label>
					<label>
						<span>Tipo de fonte</span>
						<select bind:value={tipo}>
							<option value="">Todos</option>
							{#each TIPOS as t (t)}<option value={t}>{t}</option>{/each}
						</select>
					</label>
				</div>
				<p class="contador" aria-live="polite">
					{filtradas.length}
					{filtradas.length === 1 ? 'base' : 'bases'}
					{#if filtradas.length !== BASES.length}<button type="button" class="limpar" onclick={limpar}>Limpar filtros</button>{/if}
				</p>
			</div>

			{#each porEixo as grupo (grupo.numero)}
				<section class="grupo" aria-labelledby="eixo-{grupo.numero}">
					<h3 id="eixo-{grupo.numero}">
						<span class="numero">Eixo {grupo.numero}</span>
						{nomeDoEixo(grupo.numero)}
					</h3>
					<ul class="fichas">
						{#each grupo.bases as b (b.base)}
							{@const graficos = graficosDaBase(b)}
							<li class="ficha">
								<div class="ficha-topo">
									<h4>{b.base}</h4>
									<span class="selo {classeStatus(b.statusDataCultura)}">{b.statusDataCultura}</span>
								</div>
								<p class="meta">
									<span>{b.orgao}</span>
									<span>{b.tipo}</span>
									{#if b.periodo}<span>{b.periodo}</span>{/if}
								</p>
								{#if b.dados}<p class="dados">{b.dados}</p>{/if}
								<dl>
									{#if b.detalhe}
										<dt>De onde vem</dt>
										<dd>{b.origem ? `${b.origem}: ` : ''}{b.detalhe}</dd>
									{/if}
									<dt>No caderno</dt>
									<dd>
										{#if b.uso === 'citada'}Citada no texto ou no quadro de fontes, sem gráfico próprio.{:else}{b.ondeAparece ||
												'Usada nas análises.'}{/if}
									</dd>
									{#if b.observacoes}
										<dt>Observação</dt>
										<dd>{b.observacoes}</dd>
									{/if}
								</dl>
								{#if graficos.length}
									<div class="no-site">
										<p>No site</p>
										<ul>
											{#each graficos as g (g.href)}<li><a href={g.href}>{g.titulo}</a></li>{/each}
										</ul>
									</div>
								{/if}
							</li>
						{/each}
					</ul>
				</section>
			{:else}
				<p class="vazio">Nenhuma base com esses filtros. <button type="button" class="limpar" onclick={limpar}>Limpar filtros</button></p>
			{/each}

			<p class="nota">
				Levantamento da equipe do Cultura em Números a partir dos quadros de fontes e das notas de cada gráfico, mapa e
				tabela, copiado em {dataCopia}. O Eixo 2 ainda não está no levantamento.
				<a href={FONTE_BASES} target="_blank" rel="noopener noreferrer">Ver a planilha original</a>
			</p>
		</div>
	</section>
</div>

<style>
	.pagina {
		overflow-x: clip;
		--gutter: 16px;
		/* Altura da navegação fixa (NavEixo). */
		--sticky-top: 3.25rem;
	}

	.conteudo {
		max-width: 80rem;
		margin: 0 auto;
		padding: 0 var(--gutter);
	}

	/* No celular e no tablet, com um eixo escolhido, a barra ganha a segunda
	   linha, com a troca entre destaques, painel e bases (ver NavEixo). */
	@media (max-width: 899.98px) {
		.com-eixo {
			--sticky-top: 5.5rem;
		}
	}

	.cabecalho {
		padding: 3rem 0 2.5rem;
		background: var(--eixo-primary);
		color: var(--eixo-ink);
	}

	/* Com a arte, como no cabeçalho do painel de dados: no celular, encosta na
	   borda esquerda e é cortada logo abaixo do número, antes do texto; no
	   desktop, as flores e o número à esquerda, o texto à direita. */
	.cabecalho.com-arte {
		padding-top: 0;
		overflow: hidden;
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
		.cabecalho.com-arte {
			padding: 0;
		}

		.com-arte .conteudo {
			--altura-arte: clamp(18rem, 24vw, 22rem);
			display: grid;
			grid-template-columns: calc(var(--altura-arte) * var(--proporcao-arte)) minmax(0, 1fr);
			column-gap: clamp(1rem, 4vw, 4rem);
			min-height: var(--altura-arte);
		}

		.com-arte .cabecalho-texto {
			align-self: center;
			padding-block: 2.5rem;
		}

		/* Um terço da sobra acima da arte e dois terços abaixo, onde as flores
		   seguem até a borda; elas não passam do espaço entre as colunas. */
		.cabecalho-arte {
			align-self: stretch;
			display: flex;
			flex-direction: column;
			width: auto;
			max-height: none;
			margin: 0;
			overflow: visible;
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
		margin: 0 0 1rem;
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 4vw, 3rem);
	}

	.intro {
		max-width: var(--measure);
		margin: 0;
		font-weight: 600;
	}

	h2 {
		margin: 0 0 1.25rem;
		font-family: var(--font-display);
		font-size: 1.75rem;
	}

	/* Resumo: a barra das bases por situação e a legenda que a explica. */
	.resumo {
		padding: 2.5rem 0 1rem;
	}

	.barra {
		display: flex;
		gap: 2px;
		height: 1.25rem;
		margin-bottom: 1rem;
		border-radius: 999px;
		overflow: hidden;
	}

	.segmento {
		min-width: 4px;
	}

	.legenda-status {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 0.75rem 1.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: 0.9rem;
	}

	.legenda-status li {
		display: grid;
		grid-template-columns: auto 1fr;
		column-gap: 0.5rem;
		align-items: baseline;
	}

	.legenda-status strong {
		font-family: var(--font-display);
		font-size: 1.25rem;
	}

	.ponto {
		width: 0.75rem;
		height: 0.75rem;
		border-radius: 50%;
		grid-row: span 2;
		align-self: center;
	}

	.pct {
		color: var(--ink-muted);
	}

	.significado {
		grid-column: 2;
		font-size: 0.8rem;
		color: var(--ink-muted);
		line-height: 1.4;
	}

	/* As cores vêm de `estiloStatus`, na paleta do eixo. */
	.status-ingerida {
		background: var(--status-ingerida);
		color: var(--status-ingerida-tinta);
	}

	.status-ingerida-parcialmente {
		background: var(--status-ingerida-parcialmente);
		color: var(--status-ingerida-parcialmente-tinta);
	}

	.status-nao-ingerida {
		background: var(--status-nao-ingerida);
		color: var(--status-nao-ingerida-tinta);
	}

	.status-bloqueada {
		background: var(--status-bloqueada);
		color: var(--status-bloqueada-tinta);
	}

	.status-a-confirmar {
		background: var(--status-a-confirmar);
		color: var(--status-a-confirmar-tinta);
	}

	/* Catálogo */
	.catalogo {
		padding: 2rem 0 4rem;
	}

	.filtros {
		margin: 0 calc(-1 * var(--gutter)) 1.5rem;
		padding: 0.75rem var(--gutter);
		background: var(--paper-muted);
		border-radius: 8px;
	}

	/* No desktop, os filtros acompanham a rolagem; no celular ocupariam a tela. */
	@media (min-width: 900px) {
		.filtros {
			position: sticky;
			top: var(--sticky-top);
			z-index: 5;
		}
	}

	.eixos {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-bottom: 0.75rem;
	}

	.eixos button {
		padding: 0.3rem 0.8rem;
		border: 1px solid var(--rule-strong);
		border-radius: 999px;
		background: var(--paper);
		color: var(--ink);
		font: inherit;
		font-size: 0.85rem;
		font-weight: 700;
		cursor: pointer;
	}

	.eixos button[aria-pressed='true'] {
		border-color: var(--eixo-primary);
		background: var(--eixo-primary);
		color: var(--eixo-ink);
	}

	.campos {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
		gap: 0.5rem 1rem;
	}

	.campos label {
		display: grid;
		gap: 0.2rem;
		font-size: 0.8rem;
		font-weight: 700;
		color: var(--ink-muted);
	}

	.campos input,
	.campos select {
		min-width: 0;
		padding: 0.4rem 0.5rem;
		border: 1px solid var(--rule-strong);
		border-radius: 6px;
		background: var(--paper);
		color: var(--ink);
		font: inherit;
		font-size: 0.9rem;
		font-weight: 400;
	}

	.contador {
		margin: 0.6rem 0 0;
		font-size: 0.85rem;
		font-weight: 700;
	}

	.limpar {
		margin-left: 0.5rem;
		padding: 0;
		border: 0;
		background: none;
		/* A secundária, legível sobre o fundo claro mesmo no amarelo do Eixo 6. */
		color: var(--eixo-secondary);
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}

	.grupo + .grupo {
		margin-top: 2.5rem;
	}

	.grupo h3 {
		margin: 0 0 1rem;
		font-family: var(--font-display);
		font-size: 1.3rem;
	}

	.grupo h3 .numero {
		display: block;
		font-size: 0.8rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--eixo-secondary);
	}

	.fichas {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
		gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.ficha {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 1.1rem 1.25rem;
		border: 1px solid var(--rule);
		border-radius: 8px;
		background: var(--paper);
	}

	.ficha-topo {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.75rem;
	}

	h4 {
		margin: 0;
		font-size: 1.05rem;
		line-height: 1.3;
	}

	.selo {
		flex-shrink: 0;
		padding: 0.15rem 0.55rem;
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 0.75rem;
		margin: 0;
		font-size: 0.82rem;
		color: var(--ink-muted);
	}

	.meta span + span::before {
		content: '·';
		margin-right: 0.75rem;
	}

	.dados {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
	}

	dl {
		display: grid;
		gap: 0.15rem;
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
	}

	dt {
		font-weight: 700;
		color: var(--ink-muted);
	}

	dd {
		margin: 0 0 0.35rem;
		overflow-wrap: anywhere;
	}

	.no-site {
		margin-top: auto;
		padding-top: 0.6rem;
		border-top: 1px solid var(--rule);
	}

	.no-site p {
		margin: 0 0 0.35rem;
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.no-site ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.no-site a {
		display: inline-block;
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
		background: var(--paper-muted);
		color: var(--ink);
		font-size: 0.8rem;
		text-decoration: none;
	}

	.no-site a:hover {
		text-decoration: underline;
	}

	.vazio,
	.nota {
		max-width: var(--measure);
		font-size: 0.9rem;
		color: var(--ink-muted);
	}

	.nota {
		margin-top: 3rem;
	}

	.nota a {
		color: inherit;
		font-weight: 700;
	}
</style>
