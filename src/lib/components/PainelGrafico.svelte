<!--
	Um conjunto de dados no painel: os filtros (período, categorias e busca),
	o gráfico completo e a tabela, que se ordena por qualquer coluna. O gráfico
	acompanha os filtros (valores, totais e legendas se recalculam) e, nos de
	categorias, a ordem da tabela.
-->
<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import { agruparProps } from '#lib/eixos/agrupar.ts';
	import { GRAFICOS, type Definicao } from '#lib/eixos/graficos.ts';
	import type { LinhaTabela } from '#lib/eixos/tabelas.ts';
	import { tintaSobreCor } from '#lib/tema.ts';
	import type { ArquivoDados, GraficoPainel } from '#lib/eixos/types.ts';

	type Props = {
		secao: GraficoPainel;
		dados: ArquivoDados;
		pillarId: number;
	};

	let { secao, dados, pillarId }: Props = $props();

	const desktop = new MediaQuery('min-width: 900px');
	let definicao: Definicao = $derived(GRAFICOS[secao.grafico]);

	let propsBase = $derived({
		pillarId,
		...secao.props,
		...(desktop.current ? secao.propsDesktop : undefined),
		...dados.props
	});
	let tabela = $derived(definicao.tabela.tabela(propsBase));

	/** A cor de cada série ou grupo no gráfico, para os chips; dos dados completos, para não mudar ao filtrar. */
	let cores = $derived(definicao.cores?.(propsBase) ?? {});
	/** Chip na cor da sua categoria: o fundo quando marcado, a borda quando não. */
	const estiloChip = (valor: string) => {
		const cor = cores[valor];
		return cor ? `--chip-cor: ${cor}; --chip-tinta: ${tintaSobreCor(cor)}` : undefined;
	};

	// --- Filtros -----------------------------------------------------------

	/** Os valores distintos de uma coluna, na ordem em que aparecem. */
	const distintos = (coluna: string) => [...new Set(tabela.linhas.map((l) => String(l[coluna] ?? '')))];

	let periodos = $derived(tabela.tempo ? distintos(tabela.tempo) : []);
	let de = $state(0);
	let ate = $state(Infinity);
	/** Índices válidos: pelo menos dois períodos, para as linhas terem o que ligar. */
	let iDe = $derived(Math.min(de, Math.max(0, periodos.length - 2)));
	let iAte = $derived(Math.max(Math.min(ate, periodos.length - 1), iDe + 1));

	/** Opções de cada filtro de escolha, sem os valores que ficam sempre. */
	let opcoesFiltro = $derived(
		Object.fromEntries(
			tabela.filtros.map((f) => [f, distintos(f).filter((v) => !tabela.fixos?.[f]?.includes(v))])
		)
	);
	/** Para cada filtro, os valores desmarcados; vazio é tudo marcado. */
	let fora: Record<string, string[]> = $state({});

	/** Séries tiradas pelo leitor; a última visível não sai. */
	let seriesFora: string[] = $state([]);
	let seriesVisiveis = $derived(tabela.series?.filter((k) => !seriesFora.includes(k)));
	const alternarSerie = (id: string) => {
		if (seriesFora.includes(id)) seriesFora = seriesFora.filter((k) => k !== id);
		else if ((seriesVisiveis?.length ?? 0) > 1) seriesFora = [...seriesFora, id];
	};
	let colunas = $derived(tabela.colunas.filter((c) => !seriesFora.includes(c.id)));

	/** A busca procura nos textos que não são o período, como nomes e categorias. */
	let colunasBusca = $derived(
		tabela.colunas.filter((c) => c.tipo === 'texto' && c.id !== tabela.tempo).map((c) => c.id)
	);
	let busca = $state('');
	let comBusca = $derived(tabela.linhas.length > 8 && colunasBusca.length > 0);

	const alternar = (filtro: string, valor: string) => {
		const atual = fora[filtro] ?? [];
		fora[filtro] = atual.includes(valor) ? atual.filter((v) => v !== valor) : [...atual, valor];
	};
	const soEste = (filtro: string, valor: string) => {
		fora[filtro] = opcoesFiltro[filtro].filter((v) => v !== valor);
	};

	let filtrado = $derived(
		de !== 0 ||
			ate !== Infinity ||
			busca !== '' ||
			seriesFora.length > 0 ||
			Object.values(fora).some((v) => v.length > 0)
	);
	const limpar = () => {
		de = 0;
		ate = Infinity;
		busca = '';
		fora = {};
		seriesFora = [];
		ordem = null;
	};

	// --- Ordenação ---------------------------------------------------------

	let ordem: { coluna: string; sentido: 1 | -1 } | null = $state(null);

	/**
	 * Cada clique num cabeçalho: primeiro os números do maior para o menor (e
	 * os textos de A a Z), depois o inverso, depois a ordem original.
	 */
	const ordenarPor = (coluna: string, tipo: 'texto' | 'numero') => {
		const inicial = tipo === 'numero' ? -1 : 1;
		if (ordem?.coluna !== coluna) ordem = { coluna, sentido: inicial };
		else if (ordem.sentido === inicial) ordem = { coluna, sentido: -inicial as 1 | -1 };
		else ordem = null;
	};

	const comparar = (x: string | number, y: string | number) =>
		typeof x === 'number' && typeof y === 'number'
			? x - y
			: String(x).localeCompare(String(y), 'pt-BR', { numeric: true });

	let linhas = $derived.by(() => {
		const termo = busca.trim().toLocaleLowerCase('pt-BR');
		const textos = colunasBusca;
		const noPeriodo = new Set(periodos.slice(iDe, iAte + 1));
		// Com séries tiradas, o total soma só as que ficaram.
		const base: LinhaTabela[] = seriesFora.length
			? tabela.linhas.map((l) => ({
					...l,
					_total: (seriesVisiveis ?? []).reduce((s, k) => s + Number(l[k] ?? 0), 0)
				}))
			: tabela.linhas;
		const mantidas = base.filter(
			(l) =>
				(!tabela.tempo || noPeriodo.has(String(l[tabela.tempo]))) &&
				tabela.filtros.every((f) => !(fora[f] ?? []).includes(String(l[f]))) &&
				(!termo || textos.some((c) => String(l[c] ?? '').toLocaleLowerCase('pt-BR').includes(termo)))
		);
		if (!ordem) return mantidas;
		const { coluna, sentido } = ordem;
		// Nulos sempre no fim, em qualquer sentido.
		return [...mantidas].sort((a, b) => {
			const [x, y] = [a[coluna], b[coluna]];
			return x === null ? 1 : y === null ? -1 : sentido * comparar(x, y);
		});
	});

	// --- Gráfico -----------------------------------------------------------

	/** No celular, uma série longa ainda soma as colunas, como na narrativa. */
	let agrupado = $derived(
		tabela.filtraGrafico && !desktop.current && !!secao.agruparNoCelular && linhas.length > 12
	);

	let propsGrafico = $derived.by(() => {
		if (!tabela.filtraGrafico) return propsBase;
		const props = definicao.tabela.recompor(propsBase, linhas, seriesVisiveis);
		return agrupado ? agruparProps(props, secao.agruparNoCelular).props : props;
	});

	let opcoesDestaque = $derived(definicao.destaques?.(propsGrafico) ?? []);
	let destaque: string | null = $state(null);

	// --- Formatação e CSV --------------------------------------------------

	const numero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
	const celula = (valor: string | number | null | undefined, formato?: (v: number) => string) =>
		valor === null || valor === undefined ? '—' : typeof valor === 'number' ? (formato ?? numero.format)(valor) : valor;

	/** CSV para planilhas em português: `;` entre colunas, vírgula decimal. */
	const baixarCsv = () => {
		const campo = (v: string | number | null | undefined) =>
			v === null || v === undefined
				? ''
				: typeof v === 'number'
					? String(v).replace('.', ',')
					: /[;"\n]/.test(v)
						? `"${v.replaceAll('"', '""')}"`
						: v;
		const conteudo = [
			colunas.map((c) => campo(c.label)).join(';'),
			...linhas.map((l) => colunas.map((c) => campo(l[c.id])).join(';'))
		].join('\n');
		const url = URL.createObjectURL(new Blob(['﻿' + conteudo], { type: 'text/csv;charset=utf-8' }));
		const a = Object.assign(document.createElement('a'), { href: url, download: `${secao.id}.csv` });
		a.click();
		URL.revokeObjectURL(url);
	};
</script>

<div class="painel-grafico">
	<div class="filtros" role="group" aria-label="Filtros">
		{#if periodos.length > 2}
			<fieldset>
				<legend>Período</legend>
				<div class="periodo">
					<label>
						<span class="leitor-de-tela">De</span>
						<select value={iDe} onchange={(e) => (de = Number(e.currentTarget.value))}>
							{#each periodos.slice(0, -1) as p, i (p)}<option value={i}>{p}</option>{/each}
						</select>
					</label>
					<span aria-hidden="true">a</span>
					<label>
						<span class="leitor-de-tela">Até</span>
						<select value={iAte} onchange={(e) => (ate = Number(e.currentTarget.value))}>
							{#each periodos as p, i (p)}
								{#if i > iDe}<option value={i}>{p}</option>{/if}
							{/each}
						</select>
					</label>
				</div>
			</fieldset>
		{/if}

		{#each tabela.filtros as f (f)}
			{@const coluna = tabela.colunas.find((c) => c.id === f)}
			{#if opcoesFiltro[f].length > 1}
				<fieldset class="escolhas">
					<legend>{coluna?.label}</legend>
					<div class="chips">
						{#each opcoesFiltro[f] as v (v)}
							{@const marcado = !(fora[f] ?? []).includes(v)}
							<button
								type="button"
								class:colorido={!!cores[v]}
								style={estiloChip(v)}
								aria-pressed={marcado}
								onclick={() => alternar(f, v)}
								ondblclick={() => soEste(f, v)}
								title="Clique para incluir ou tirar; clique duplo para ver só este">{v}</button
							>
						{/each}
					</div>
					{#if tabela.fixos?.[f]?.length}
						<p class="nota">Sempre no gráfico: {tabela.fixos[f].join(' e ')}.</p>
					{/if}
				</fieldset>
			{/if}
		{/each}

		{#if tabela.series && tabela.series.length > 1}
			<fieldset class="escolhas">
				<legend>Séries</legend>
				<div class="chips">
					{#each tabela.series as k (k)}
						<button
							type="button"
							class:colorido={!!cores[k]}
							style={estiloChip(k)}
							aria-pressed={!seriesFora.includes(k)}
							onclick={() => alternarSerie(k)}
							>{tabela.colunas.find((c) => c.id === k)?.label ?? k}</button
						>
					{/each}
				</div>
			</fieldset>
		{/if}

		{#if comBusca}
			<label class="busca">
				<span>Buscar</span>
				<input type="search" bind:value={busca} placeholder="Filtrar por nome" />
			</label>
		{/if}

		{#if opcoesDestaque.length}
			<label class="realce">
				<span>Realçar no gráfico</span>
				<select bind:value={destaque}>
					<option value={null}>Nada</option>
					{#each opcoesDestaque as o (o.id)}<option value={o.id}>{o.label}</option>{/each}
				</select>
			</label>
		{/if}

		{#if filtrado || ordem}
			<button type="button" class="limpar" onclick={limpar}>Limpar filtros e ordem</button>
		{/if}
	</div>

	{#if linhas.length}
		{@const Grafico = definicao.componente}
		<figure class="grafico">
			<!-- O título e o subtítulo já estão na página, acima dos filtros. -->
			<Grafico {...propsGrafico} title={undefined} subtitle={undefined} step={-1} highlight={destaque} />
			{#if definicao.legenda}
				{@const Legenda = definicao.legenda}
				<div class="legenda"><Legenda {...propsGrafico} /></div>
			{/if}
			{#if agrupado}
				<figcaption class="nota">
					Nesta tela, o gráfico soma os anos de {secao.agruparNoCelular} em {secao.agruparNoCelular}; a tabela
					mostra cada ano. Escolha um período mais curto para ver ano a ano.
				</figcaption>
			{/if}
			{#if !tabela.filtraGrafico && filtrado}
				<figcaption class="nota">O gráfico mostra todos os dados; os filtros valem para a tabela.</figcaption>
			{/if}
			{#if dados.status === 'transcrito-pdf'}
				<figcaption class="nota" title={dados.nota}>Dados provisórios, transcritos do PDF.</figcaption>
			{/if}
		</figure>
	{/if}

	<div class="cabecalho-tabela">
		<p class="contagem" aria-live="polite">
			{linhas.length === tabela.linhas.length
				? `${linhas.length} registros`
				: `${linhas.length} de ${tabela.linhas.length} registros`}
			{#if ordem}· ordenados por {tabela.colunas.find((c) => c.id === ordem?.coluna)?.label}{/if}
		</p>
		<button type="button" class="baixar" onclick={baixarCsv} disabled={!linhas.length}>Baixar CSV</button>
	</div>

	{#if linhas.length}
		<div class="rolagem">
			<table>
				<caption class="leitor-de-tela">{secao.props.title}: dados</caption>
				<thead>
					<tr>
						{#each colunas as c (c.id)}
							{@const sentido = ordem?.coluna === c.id ? ordem.sentido : 0}
							<th
								scope="col"
								class:numero={c.tipo === 'numero'}
								aria-sort={sentido === 1 ? 'ascending' : sentido === -1 ? 'descending' : 'none'}
							>
								<button type="button" onclick={() => ordenarPor(c.id, c.tipo)}>
									{c.label}
									<span class="seta" aria-hidden="true">{sentido === 1 ? '↑' : sentido === -1 ? '↓' : '↕'}</span>
								</button>
							</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each linhas as l (l._i)}
						<tr class:realcada={destaque !== null && Object.values(l).includes(destaque)}>
							{#each colunas as c, j (c.id)}
								{#if j === 0}
									<th scope="row">{celula(l[c.id], c.formato)}</th>
								{:else}
									<td class:numero={c.tipo === 'numero'}>{celula(l[c.id], c.formato)}</td>
								{/if}
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{:else}
		<p class="vazio">Nenhum registro com esses filtros.</p>
	{/if}

	<!-- A fonte já sai no pé do gráfico; sem ele, sai aqui. -->
	{#if !linhas.length && secao.props.source}<p class="fonte">{secao.props.source}</p>{/if}
</div>

<style>
	.filtros {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: 1rem 1.5rem;
		padding: 1rem;
		border-radius: 8px;
		background: var(--paper-muted);
	}

	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}

	legend,
	.busca > span,
	.realce > span {
		display: block;
		margin-bottom: 0.35rem;
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.periodo {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	select,
	input,
	button {
		font: inherit;
		font-size: 0.9rem;
		color: var(--ink);
	}

	select,
	input {
		padding: 0.35rem 0.6rem;
		border: 1px solid var(--rule-strong);
		border-radius: 6px;
		background: var(--paper);
	}

	.busca input {
		width: 14rem;
		max-width: 100%;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.chips button {
		padding: 0.2rem 0.65rem;
		font-size: 0.85rem;
		border: 1px solid var(--rule-strong);
		border-radius: 999px;
		background: var(--paper);
		cursor: pointer;
	}

	/* Sem cor própria no gráfico (as regiões dos mapas), o chip marcado leva a
	   cor principal do eixo. */
	.chips button[aria-pressed='true'] {
		border-color: var(--eixo-primary);
		background: var(--eixo-primary);
		color: var(--eixo-ink);
	}

	/* Séries, grupos e categorias com cor no gráfico: o chip marcado leva a cor
	   da categoria; o desmarcado fica claro, só com a borda nessa cor. */
	.chips button.colorido {
		border: 2px solid var(--chip-cor);
	}

	.chips button.colorido[aria-pressed='true'] {
		background: var(--chip-cor);
		color: var(--chip-tinta);
	}

	.chips button.colorido[aria-pressed='false'] {
		color: var(--ink-muted);
	}

	.limpar,
	.baixar {
		padding: 0.35rem 0.9rem;
		border: 1px solid var(--ink);
		border-radius: 999px;
		background: var(--paper);
		font-weight: 700;
		cursor: pointer;
	}

	.baixar:disabled {
		opacity: 0.4;
		cursor: default;
	}

	button:focus-visible,
	select:focus-visible,
	input:focus-visible {
		outline: 2px solid var(--eixo-accent);
		outline-offset: 2px;
	}

	.nota {
		margin: 0.35rem 0 0;
		font-size: 0.8rem;
		color: var(--ink-muted);
	}

	.grafico {
		margin: 2rem 0 0;
	}

	.legenda {
		margin-top: 1rem;
	}

	.cabecalho-tabela {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		margin: 2rem 0 0.75rem;
	}

	.contagem {
		margin: 0;
		font-size: 0.9rem;
		color: var(--ink-muted);
	}

	/* Tabelas largas rolam dentro da própria caixa, sem esticar a página. */
	.rolagem {
		overflow-x: auto;
		border: 1px solid var(--rule);
		border-radius: 8px;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.9rem;
		font-variant-numeric: tabular-nums;
	}

	th,
	td {
		padding: 0.5rem 0.75rem;
		border-bottom: 1px solid var(--rule);
		text-align: left;
		white-space: nowrap;
	}

	tbody tr:last-child > * {
		border-bottom: 0;
	}

	tbody th {
		font-weight: 600;
		white-space: normal;
		min-width: 8rem;
	}

	.numero {
		text-align: right;
	}

	thead th {
		position: sticky;
		top: 0;
		background: var(--paper-muted);
	}

	thead button {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0;
		border: 0;
		background: none;
		font-size: 0.8rem;
		font-weight: 700;
		text-align: inherit;
		white-space: normal;
		cursor: pointer;
	}

	.numero button {
		flex-direction: row-reverse;
	}

	.seta {
		color: var(--ink-faint);
	}

	[aria-sort='ascending'] .seta,
	[aria-sort='descending'] .seta {
		color: var(--eixo-accent);
	}

	tr.realcada > * {
		background: color-mix(in srgb, var(--eixo-primary) 14%, var(--paper));
	}

	.vazio {
		padding: 2rem;
		border: 2px dashed var(--rule-strong);
		border-radius: 8px;
		text-align: center;
	}

	.fonte {
		margin: 0.75rem 0 0;
		font-size: 0.8rem;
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
