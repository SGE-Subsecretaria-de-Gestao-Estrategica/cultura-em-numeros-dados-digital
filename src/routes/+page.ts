import { carregarGrafico, EIXOS_DISPONIVEIS, graficoDestaque } from '#lib/eixos/index.ts';
import type { PageLoad } from './$types';

/** O gráfico de destaque de cada eixo pronto, com os seus dados. */
export const load: PageLoad = async ({ fetch }) => ({
	destaques: await Promise.all(
		EIXOS_DISPONIVEIS.map(async (eixo) => {
			const secao = graficoDestaque(eixo);
			return { eixo, secao, dados: await carregarGrafico(eixo.numero, secao.id, fetch) };
		})
	)
});
