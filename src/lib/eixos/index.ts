import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';
import { eixo1 } from './eixo-1/index.ts';
import { eixo3 } from './eixo-3/index.ts';
import { eixo4 } from './eixo-4/index.ts';
import { eixo6 } from './eixo-6/index.ts';
import type { ArquivoDados, Capitulo, EixoConfig, EixoResumo, GraficoPainel, SecaoGrafico } from './types.ts';

/** Narrativas prontas, por número do eixo. Acrescente os demais aqui. */
const EIXOS: Partial<Record<number, EixoConfig>> = {
	1: eixo1,
	3: eixo3,
	4: eixo4,
	6: eixo6
};

/** Os nomes curtos dos oito eixos, como na página inicial; valem também para os sem narrativa. */
export const NOMES_EIXOS = [
	'Gestão e Participação Social',
	'Fomento à Cultura',
	'Patrimônio e Memória',
	'Formação',
	'Infraestrutura, Equipamentos e Espaços Culturais',
	'Economia Criativa, Economia Solidária, Trabalho, Emprego, Renda e Proteção Social',
	'Cultura, Bem Viver e Ação Climática',
	'Cultura Digital e Direitos Digitais'
];

/** Os oito eixos da publicação; os que ainda não têm narrativa ficam indisponíveis. */
export const LISTA_EIXOS: EixoResumo[] = NOMES_EIXOS.map((nome, i) => {
	const numero = i + 1;
	const eixo = EIXOS[numero];
	return { numero, titulo: eixo?.titulo ?? nome, disponivel: eixo !== undefined, pdf: eixo?.pdf };
});

export function obterEixo(numero: number): EixoConfig | undefined {
	return EIXOS[numero];
}

/** As narrativas prontas, em ordem. */
export const EIXOS_DISPONIVEIS: EixoConfig[] = LISTA_EIXOS.flatMap((e) => EIXOS[e.numero] ?? []);

export function graficosDoEixo(eixo: EixoConfig): SecaoGrafico[] {
	return eixo.capitulos.flatMap((c) => c.secoes.filter((s): s is SecaoGrafico => s.tipo === 'grafico'));
}

/** Os gráficos do painel de dados: os da narrativa e os só do painel, por capítulo. */
export function graficosDoPainel(eixo: EixoConfig): { capitulo: Capitulo; graficos: GraficoPainel[] }[] {
	return eixo.capitulos.map((capitulo) => ({
		capitulo,
		graficos: [
			...capitulo.secoes.filter((s): s is SecaoGrafico => s.tipo === 'grafico'),
			...(capitulo.painel ?? [])
		]
	}));
}

/** O gráfico de destaque do eixo, que aparece na página inicial. */
export function graficoDestaque(eixo: EixoConfig): SecaoGrafico {
	const { grafico, titulo, subtitulo } = eixo.destaque;
	const narrativa = graficosDoEixo(eixo).find((s) => s.id === grafico);
	const painel = eixo.capitulos.flatMap((c) => c.painel ?? []).find((g) => g.id === grafico);
	// Um gráfico só do painel não tem passos: na página inicial ele já aparece completo.
	const secao: SecaoGrafico | undefined = narrativa ?? (painel && { ...painel, tipo: 'grafico', passos: [] });
	if (!secao) throw new Error(`Eixo ${eixo.numero}: o gráfico de destaque "${grafico}" não existe.`);
	if (!titulo && !subtitulo) return secao;
	return {
		...secao,
		props: { ...secao.props, ...(titulo && { title: titulo }), ...(subtitulo && { subtitle: subtitulo }) }
	};
}

/**
 * Lê `static/data/eixo-<n>/<id>.json` de um gráfico. Um arquivo ausente vira
 * `null`: o gráfico aparece como pendente, sem derrubar a página.
 */
export async function carregarGrafico(
	numero: number,
	id: string,
	fetch: typeof globalThis.fetch
): Promise<ArquivoDados | null> {
	const res = await fetch(asset(`data/eixo-${numero}/${id}.json` as AssetPath));
	if (res.status === 404) return null;
	if (!res.ok) throw new Error(`Falha ao carregar ${id}.json (${res.status})`);
	return (await res.json()) as ArquivoDados;
}

/** Os dados de todos os gráficos do eixo, os do painel inclusive, por `id`. */
export async function carregarDados(
	eixo: EixoConfig,
	fetch: typeof globalThis.fetch
): Promise<Record<string, ArquivoDados | null>> {
	const entradas = await Promise.all(
		graficosDoPainel(eixo)
			.flatMap((c) => c.graficos)
			.map(async ({ id }) => [id, await carregarGrafico(eixo.numero, id, fetch)] as const)
	);
	return Object.fromEntries(entradas);
}
