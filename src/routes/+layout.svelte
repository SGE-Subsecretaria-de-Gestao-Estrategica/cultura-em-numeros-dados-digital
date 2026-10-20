<script lang="ts">
	import '#lib/styles/global.css';
	import favicon from '#lib/assets/favicon.svg';
	import { VARIAVEIS_BASE } from '#lib/tema.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Cores base e neutral do design system (e a paleta do eixo padrão) no :root.
	// Com o SSR desligado, isto roda antes do primeiro render.
	for (const [nome, cor] of Object.entries(VARIAVEIS_BASE)) {
		document.documentElement.style.setProperty(nome, cor);
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<!-- Fontes da publicação: ver os tokens --font-* em global.css.
	     PENDENTE: deixar de depender destas CDNs (ver "Pendências" no README). -->
	<link
		rel="stylesheet"
		href="https://cdngovbr-ds.estaleiro.serpro.gov.br/design-system/fonts/rawline/css/rawline.css"
	/>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Luckiest+Guy&display=swap" />
	<link
		rel="stylesheet"
		href="https://api.fontshare.com/v2/css?f[]=author@500,600,700&display=swap"
	/>
</svelte:head>

{@render children()}
