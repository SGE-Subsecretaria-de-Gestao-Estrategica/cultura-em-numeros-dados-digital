import { resolve } from '$app/paths';
import { EIXOS_DISPONIVEIS, graficosDoPainel, LISTA_EIXOS } from '#lib/eixos/index.ts';
import copia from './bases.json';

/**
 * As bases de dados usadas em cada eixo, copiadas da planilha de levantamento
 * da equipe ("Bases_Cultura_em_Numeros_por_eixo", aba "Bases por eixo"). A
 * cópia é estática: para atualizar, exporte a planilha de novo e regenere
 * `bases.json` (veja o README).
 */
export type StatusDataCultura = 'Ingerida' | 'Ingerida parcialmente' | 'Não ingerida' | 'Bloqueada' | 'A confirmar';

export type Base = {
	eixo: number;
	base: string;
	/** Órgão produtor. */
	orgao: string;
	/** Registro administrativo, pesquisa estatística… */
	tipo: string;
	/** API, sistema, planilha, documento… */
	origem: string;
	/** De onde o dado vem, em detalhe. */
	detalhe: string;
	/** O que foi extraído da base. */
	dados: string;
	periodo: string;
	/** Onde aparece no caderno impresso (seções, gráficos, tabelas). */
	ondeAparece: string;
	/** `analise`: usada nas análises; `citada`: só citada no texto ou no quadro de fontes. */
	uso: 'analise' | 'citada';
	statusDataCultura: StatusDataCultura;
	observacoes: string;
	/**
	 * Como a base aparece na nota de fonte dos gráficos do site: liga a base
	 * aos gráficos do mesmo eixo cuja `source` cita algum destes termos.
	 */
	termos: string[];
};

export const FONTE_BASES = copia.fonte;
export const BASES_COPIADAS_EM = copia.copiadoEm;
export const BASES = copia.bases as Base[];

/** Os status na ordem em que aparecem nos filtros e no resumo. */
export const STATUS: StatusDataCultura[] = ['Ingerida', 'Ingerida parcialmente', 'Não ingerida', 'Bloqueada', 'A confirmar'];

/** O que cada status quer dizer, como nas notas da planilha. */
export const SIGNIFICADO_STATUS: Record<StatusDataCultura, string> = {
	Ingerida: 'a base é carregada e tratada de forma contínua no DataCultura',
	'Ingerida parcialmente': 'só parte da base está no DataCultura, ou ela ainda não tem tratamento próprio',
	'Não ingerida': 'a base ainda não entra no DataCultura',
	Bloqueada: 'a carga depende de um pedido de acesso ou está bloqueada',
	'A confirmar': 'há indícios da base no DataCultura, ainda por confirmar'
};

/** O título do eixo, o mesmo do índice da página inicial. */
export const nomeDoEixo = (numero: number) => LISTA_EIXOS.find((e) => e.numero === numero)?.titulo ?? `Eixo ${numero}`;

/** Um gráfico do site que usa a base, com o link para os dados dele no painel. */
export type GraficoDaBase = { titulo: string; href: string };

const normalizar = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Os gráficos do eixo da base cuja nota de fonte cita um dos termos dela. */
export function graficosDaBase(base: Base): GraficoDaBase[] {
	const eixo = EIXOS_DISPONIVEIS.find((e) => e.numero === base.eixo);
	if (!eixo || !base.termos.length) return [];
	const termos = base.termos.map(normalizar);
	return graficosDoPainel(eixo)
		.flatMap((c) => c.graficos)
		.filter((g) => {
			const fonte = normalizar(String(g.props.source ?? ''));
			return termos.some((t) => fonte.includes(t));
		})
		.map((g) => ({ titulo: String(g.props.title), href: resolve(`eixo/${eixo.numero}/painel?dados=${g.id}`) }));
}
