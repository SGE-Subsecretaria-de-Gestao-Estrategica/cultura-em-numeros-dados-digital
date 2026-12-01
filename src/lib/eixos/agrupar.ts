type Coluna = { label: string; values: Record<string, number> };

/** Um grupo de colunas somadas e os rótulos originais que ele reúne. */
type Grupo = Coluna & { membros: string[] };

/**
 * "2021" a "2023" viram "21–23": numa tela estreita, nem "2021–23" cabe sob
 * uma coluna. Uma coluna só mantém o rótulo.
 */
const rotulo = (membros: string[]) => {
	const [primeiro, ultimo] = [membros[0], membros.at(-1)!];
	if (membros.length === 1) return primeiro;
	const anos = /^\d{4}$/.test(primeiro) && /^\d{4}$/.test(ultimo);
	return anos ? `${primeiro.slice(2)}–${ultimo.slice(2)}` : `${primeiro}–${ultimo}`;
};

/**
 * Soma as colunas de `data` de `tamanho` em `tamanho`, a partir da última,
 * para que os grupos mais recentes fiquem completos e a sobra, se houver,
 * fique no início da série.
 */
export function agruparColunas(data: Coluna[], tamanho: number): Grupo[] {
	const grupos: Grupo[] = [];
	for (let fim = data.length; fim > 0; fim -= tamanho) {
		const colunas = data.slice(Math.max(0, fim - tamanho), fim);
		const values: Record<string, number> = {};
		for (const c of colunas)
			for (const [chave, v] of Object.entries(c.values)) values[chave] = (values[chave] ?? 0) + v;
		const membros = colunas.map((c) => c.label);
		grupos.unshift({ label: rotulo(membros), values, membros });
	}
	return grupos;
}

/**
 * As props do gráfico com `data` agrupada, ou as mesmas props quando não há
 * agrupamento. Devolve também, para cada rótulo original, o do seu grupo.
 */
export function agruparProps<P extends Record<string, unknown>>(props: P, tamanho: number | null | undefined) {
	const data = props.data as Coluna[] | undefined;
	if (!tamanho || tamanho < 2 || !data) return { props, grupoDe: (label: string) => label };
	const grupos = agruparColunas(data, tamanho);
	const mapa = new Map(grupos.flatMap((g) => g.membros.map((m) => [m, g.label] as const)));
	return {
		props: { ...props, data: grupos.map(({ label, values }) => ({ label, values })) },
		grupoDe: (label: string) => mapa.get(label) ?? label
	};
}
