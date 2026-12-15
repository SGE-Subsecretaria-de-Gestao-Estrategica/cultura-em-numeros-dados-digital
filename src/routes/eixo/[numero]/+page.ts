import { error } from '@sveltejs/kit';
import { carregarDados, obterEixo } from '#lib/eixos/index.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
	const eixo = obterEixo(Number(params.numero));
	if (!eixo) error(404, `O Eixo ${params.numero} ainda não tem destaques.`);
	return { eixo, dados: await carregarDados(eixo, fetch) };
};
