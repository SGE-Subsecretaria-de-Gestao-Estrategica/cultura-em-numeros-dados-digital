import { error } from '@sveltejs/kit';
import { carregarDados, EIXOS_DISPONIVEIS, obterEixo } from '#lib/eixos/index.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => EIXOS_DISPONIVEIS.map((e) => ({ numero: String(e.numero) }));

export const load: PageLoad = async ({ params, fetch }) => {
	const eixo = obterEixo(Number(params.numero));
	if (!eixo) error(404, `O Eixo ${params.numero} ainda não tem destaques.`);
	return { eixo, dados: await carregarDados(eixo, fetch) };
};
