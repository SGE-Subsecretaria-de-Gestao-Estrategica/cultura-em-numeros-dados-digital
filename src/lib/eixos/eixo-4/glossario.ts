import type { TermoGlossario } from '../types.ts';

/**
 * Glossário do Eixo 4, a partir do texto da publicação (eixo-04-single.af:
 * boxes metodológicos e notas).
 *
 * Rascunho: as definições ainda passam pela revisão da equipe do eixo.
 */
export const glossarioEixo4: TermoGlossario[] = [
	{
		termo: 'Base Nacional Comum Curricular',
		sigla: 'BNCC',
		definicao:
			'Referência nacional dos currículos da educação básica. Organiza a Educação Infantil por campos de experiências e os ensinos Fundamental e Médio por áreas e componentes curriculares, entre eles Arte.'
	},
	{
		termo: 'Censo da Educação Superior',
		definicao:
			'Levantamento anual do Inep sobre instituições, cursos, vagas, ingressantes, matrículas e concluintes da educação superior. Fonte dos dados de cursos de Arte e Cultura.'
	},
	{
		termo: 'Censo Escolar',
		definicao:
			'Levantamento anual do Inep sobre escolas, turmas, matrículas e docentes da educação básica. Identifica as turmas do componente curricular de Artes, a infraestrutura e os materiais declarados pelas escolas.'
	},
	{
		termo: 'Classificação Internacional Normalizada da Educação',
		sigla: 'CINE',
		definicao:
			'Classificação das áreas de formação usada pelo Inep. Define quais cursos são de Arte e Cultura e quais licenciaturas contam como formação específica em Artes.'
	},
	{
		termo: 'Componente curricular de Artes',
		definicao:
			'Disciplina obrigatória da educação básica (Lei nº 9.394/1996). O indicador usado conta as escolas com turmas registradas no componente; não mede carga horária, formação do professor ou linguagens abordadas.'
	},
	{
		termo: 'Concluintes a cada 100 ingressantes',
		definicao:
			'Divisão entre os concluintes e os ingressantes de um mesmo ano, vezes 100. Descreve o fluxo anual da oferta e não é uma taxa de conclusão: as duas contagens podem ser de turmas diferentes.'
	},
	{
		termo: 'Educação a distância',
		sigla: 'EaD',
		definicao:
			'Modalidade de ensino com atividades mediadas por tecnologia, sem exigir a presença física do estudante no município do curso. Responde pela maior parte do crescimento das vagas em Arte e Cultura.'
	},
	{
		termo: 'Formação específica em Artes',
		definicao:
			'Licenciatura em áreas de Artes pela CINE, ou formação de professores em Dança, Música, Teatro, Ciência da Informação ou Museologia. O indicador é a proporção desses docentes entre os que lecionam Artes.'
	},
	{
		termo: 'Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira',
		sigla: 'Inep',
		definicao: 'Autarquia do Ministério da Educação responsável pelo Censo Escolar e pelo Censo da Educação Superior.'
	},
	{
		termo: 'Regiões de Influência das Cidades',
		sigla: 'REGIC',
		definicao:
			'Estudo do IBGE sobre a rede urbana. Fornece os tempos de deslocamento entre municípios usados para medir quanto se leva até o curso de Arte e Cultura mais próximo.'
	}
];
