<!--
	O padrão de fundo da publicação impressa (página 23 do Eixo 6): hexágonos
	pequenos, de cantos arredondados, num favo que forma manchas irregulares e
	rareia nas bordas. Preenche o elemento pai, que deve ter `position`.

	As manchas saem de um gerador com semente fixa: o desenho é sempre o mesmo
	para a mesma semente e o mesmo tamanho.
-->
<script lang="ts">
	type Props = {
		/** Muda o desenho das manchas. */
		semente?: number;
		/** Distância entre centros de hexágonos vizinhos, em px. */
		passo?: number;
	};

	let { semente = 7, passo = 18 }: Props = $props();

	let largura = $state(0);
	let altura = $state(0);

	/** mulberry32: pseudoaleatório pequeno e determinístico. */
	function gerador(seed: number) {
		let a = seed >>> 0;
		return () => {
			a = (a + 0x6d2b79f5) >>> 0;
			let t = a;
			t = Math.imul(t ^ (t >>> 15), t | 1);
			t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}

	// Hexágono de pontas para cima, menor que a célula, para sobrar o vão.
	const raio = $derived(passo * 0.4);
	const hexagono = $derived(
		Array.from({ length: 6 }, (_, i) => {
			const a = (Math.PI / 3) * i - Math.PI / 2;
			return `${(raio * Math.cos(a)).toFixed(2)},${(raio * Math.sin(a)).toFixed(2)}`;
		}).join(' ')
	);

	let celulas = $derived.by(() => {
		if (!largura || !altura) return [];
		const aleatorio = gerador(semente);

		// Manchas: círculos de influência espalhados pela área.
		const manchas = Array.from({ length: Math.max(2, Math.ceil((largura * altura) / 160_000)) }, () => ({
			x: aleatorio() * largura,
			y: aleatorio() * altura,
			r: 140 + aleatorio() * 180
		}));

		const dx = passo;
		const dy = passo * 0.866;
		const lista: [number, number][] = [];
		for (let linha = 0; linha * dy < altura + dy; linha++) {
			for (let coluna = 0; coluna * dx < largura + dx; coluna++) {
				const x = coluna * dx + (linha % 2 ? dx / 2 : 0);
				const y = linha * dy;
				let densidade = 0;
				for (const m of manchas) densidade = Math.max(densidade, 1 - Math.hypot(x - m.x, y - m.y) / m.r);
				// O sorteio faz a borda das manchas rarear em vez de terminar seca.
				if (densidade - aleatorio() * 0.45 > 0.12) lista.push([x, y]);
			}
		}
		return lista;
	});
</script>

<div class="padrao" bind:clientWidth={largura} bind:clientHeight={altura} aria-hidden="true">
	{#if celulas.length}
		<svg width={largura} height={altura} viewBox="0 0 {largura} {altura}" focusable="false">
			<defs>
				<polygon id="hex-{semente}" points={hexagono} />
			</defs>
			{#each celulas as [x, y], i (i)}
				<use href="#hex-{semente}" {x} {y} />
			{/each}
		</svg>
	{/if}
</div>

<style>
	.padrao {
		position: absolute;
		inset: 0;
		z-index: 0;
		overflow: hidden;
		pointer-events: none;
	}

	svg {
		display: block;
		fill: var(--decoracao, var(--paper-muted));
		/* Cantos arredondados: o contorno na mesma cor, com junção redonda. */
		stroke: var(--decoracao, var(--paper-muted));
		stroke-width: 3;
		stroke-linejoin: round;
	}
</style>
