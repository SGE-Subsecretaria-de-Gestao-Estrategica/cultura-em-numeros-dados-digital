import { eixo1 } from './eixo-1/index.ts';
import { eixo6 } from './eixo-6/index.ts';
import type { ArquivoDados, EixoConfig, EixoResumo, SecaoGrafico } from './types.ts';

/** Narrativas prontas, por número do eixo. Acrescente os demais aqui. */
const EIXOS: Partial<Record<number, EixoConfig>> = {
	1: eixo1,
	6: eixo6
};

/** Os oito eixos da publicação; os que ainda não têm narrativa ficam indisponíveis. */
export const LISTA_EIXOS: EixoResumo[] = Array.from({ length: 8 }, (_, i) => {
	const numero = i + 1;
	const eixo = EIXOS[numero];
	return { numero, titulo: eixo?.titulo ?? 'Em preparação', disponivel: eixo !== undefined };
});

export function obterEixo(numero: number): EixoConfig | undefined {
	return EIXOS[numero];
}

export function graficosDoEixo(eixo: EixoConfig): SecaoGrafico[] {
	return eixo.capitulos.flatMap((c) => c.secoes.filter((s): s is SecaoGrafico => s.tipo === 'grafico'));
}

/**
 * Lê `static/data/eixo-<n>/<id>.json` de cada gráfico. Um arquivo ausente vira
 * `null`: o gráfico aparece como pendente, sem derrubar a página.
 */
export async function carregarDados(
	eixo: EixoConfig,
	fetch: typeof globalThis.fetch
): Promise<Record<string, ArquivoDados | null>> {
	const entradas = await Promise.all(
		graficosDoEixo(eixo).map(async ({ id }) => {
			const res = await fetch(`/data/eixo-${eixo.numero}/${id}.json`);
			if (res.status === 404) return [id, null] as const;
			if (!res.ok) throw new Error(`Falha ao carregar ${id}.json (${res.status})`);
			return [id, (await res.json()) as ArquivoDados] as const;
		})
	);
	return Object.fromEntries(entradas);
}
