import { milhoes, pctPontos } from '../../format.ts';
import type { EixoConfig } from '../types.ts';
import { glossarioEixo4 } from './glossario.ts';

const FONTE_ESCOLAR = 'Fonte: Censo Escolar/Inep (2025).';
const FONTE_SUPERIOR = 'Fonte: Censo da Educação Superior/Inep.';

const inteiro = (v: number) => v.toLocaleString('pt-BR');

/** 227 → "3h47min"; 43 → "43min". */
const horas = (min: number) => {
	const h = Math.floor(min / 60);
	const m = Math.round(min % 60);
	return h ? `${h}h${m ? `${m}min` : ''}` : `${m}min`;
};

/**
 * Eixo 4 — narrativa digital a partir da publicação Cultura em Números 2026
 * (arquivo diagramado eixo-04-single.af).
 *
 * As quatro perguntas do impresso, um arco: a disciplina de Artes está
 * registrada em quase todas as escolas, mas sem espaços e materiais (cap. 1);
 * poucos professores têm formação específica (cap. 2); o ensino superior na
 * área cresceu, sobretudo a distância, e segue longe de parte do território
 * (cap. 3); e quem conclui está concentrado no Sudeste (cap. 4).
 *
 * Os números vêm transcritos do arquivo diagramado (`transcrito-pdf`).
 */
export const eixo4: EixoConfig = {
	numero: 4,
	titulo: 'Formação',
	pillarId: 4,
	abertura: [
		'A formação em arte e cultura ocorre na educação básica, no ensino superior e em espaços de educação não formal. Também envolve mestres e mestras, agentes, organizações culturais e comunidades que produzem, guardam e transmitem conhecimentos, práticas e memórias.',
		'Este eixo analisa a presença da arte e da cultura nos percursos formativos, as condições de oferta do ensino de arte e cultura nas escolas e a distribuição territorial dos cursos superiores do campo. Os dados permitem observar como as oportunidades de formação estão distribuídas no território e em que medida se aproximam dos objetivos do Plano Nacional de Cultura para 2026–2036.'
	],
	achadosSemForma: true,
	achados: [
		{
			titulo: 'A disciplina de Artes está registrada na maioria das escolas, mas a infraestrutura é limitada',
			itens: [
				{ destaque: '**72,4%** das escolas regulares', texto: 'registram o componente curricular de Artes; no Ensino Fundamental, 99%.' },
				{
					destaque: '**5,9%** têm ateliê de artes',
					texto: '45,7% têm materiais artísticos e 26,4% têm instrumentos musicais.'
				},
				{ destaque: '**63,2%**', texto: 'das escolas não têm biblioteca.' }
			]
		},
		{
			titulo: 'A diversidade cultural ainda é pouco presente nos materiais e na formação docente',
			itens: [
				{
					destaque: '**1,5%** dos docentes',
					texto: 'têm formação continuada em educação afro-brasileira, e 0,4% em educação indígena.'
				},
				{ destaque: '**93,5%** das escolas indígenas', texto: 'registram turmas de Artes.' }
			]
		},
		{
			titulo: 'O ensino superior em Arte e Cultura cresceu, sobretudo a distância',
			itens: [
				{ destaque: '**+171,5%**', texto: 'de vagas entre 2015 e 2024.' },
				{ destaque: '**70,6%** das vagas', texto: 'eram a distância em 2024, contra 4% em 2015.' },
				{ destaque: '**363** cursos', texto: 'de licenciatura em Artes em 2024.' }
			]
		},
		{
			titulo: 'O acesso à formação superior é desigual no território',
			itens: [
				{ destaque: '**174** minutos', texto: 'é o tempo mediano até o curso mais próximo na Região Norte.' },
				{ destaque: '**53%** dos concluintes', texto: 'estão no Sudeste; só São Paulo, 30%.' },
				{
					destaque: '**61,5%** são mulheres',
					texto: 'entre os concluintes; nas instituições públicas, 57,2% ingressaram por cotas.'
				}
			]
		}
	],
	capitulos: [
		{
			numero: 1,
			pergunta: 'Como a Arte e Cultura estão presentes na Educação Básica?',
			resumo:
				'O componente de Artes está registrado em quase todas as escolas de Ensino Fundamental ou Médio. Essa presença formal, porém, convive com poucos espaços, materiais e instrumentos para as práticas artísticas.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'artes-recortes',
					grafico: 'PontosCobertura',
					formatoDados: '{ data: { group, label, value }[] }, em % das escolas de Ensino Fundamental ou Médio',
					props: {
						title: 'Artes está registrada em quase todas as escolas',
						subtitle: 'Escolas de Ensino Fundamental ou Médio com turmas do componente curricular de Artes, em %, 2025',
						source: FONTE_ESCOLAR,
						sort: 'none',
						reference: 98.8,
						referenceLabel: 'Brasil: 98,8%',
						formatValue: pctPontos(1),
						formatTick: pctPontos(0),
						valueLabel: 'Escolas com Artes (%)',
						categoryLabel: 'Categoria',
						groupLabel: 'Recorte'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'**98,8%** das escolas que ofertam Ensino Fundamental ou Médio registram turmas de Artes. A cobertura passa de 96% em todas as UFs, com as maiores taxas no Piauí e no Ceará e a menor no Rio de Janeiro.'
						},
						{
							etapa: 1,
							destaque: 'Privada',
							texto:
								'Entre as redes, a variação é pequena: **99,4%** das escolas estaduais, 99,3% das municipais, 97,8% das federais e **96,6%** das privadas.'
						},
						{
							etapa: 2,
							destaque: 'Terra indígena',
							texto:
								'Nas escolas rurais, o registro chega a 99,1%, e em todas as localizações diferenciadas passa de 98%. Mas o registro não diz se as aulas dialogam com os saberes, as línguas e as culturas de cada comunidade.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'espacos',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % das escolas',
					props: {
						title: 'Só 6% das escolas têm ateliê de artes',
						subtitle: 'Escolas com espaços destinados às práticas artísticas e culturais, em %, 2025',
						source: FONTE_ESCOLAR,
						formatValue: pctPontos(0),
						valueLabel: 'Escolas (%)',
						categoryLabel: 'Espaço'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Ter a disciplina não significa ter onde praticá-la. A infraestrutura escolar para Artes é feita sobretudo de espaços compartilhados: salas de leitura (**31%**) e salas multiuso (12%).'
						},
						{
							etapa: 1,
							destaque: 'Ateliê de artes',
							texto:
								'Só **6%** das escolas têm ateliê de artes, e salas de música e estúdios de dança estão em menos de **3%**. As atividades dependem da adaptação de espaços que já existem.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Bibliotecas, materiais e diversidade',
					paragrafos: [
						'63% das escolas não têm biblioteca, e, entre as que têm, 57% não contam com profissional de biblioteca. 46% das escolas têm materiais artísticos e 26% têm instrumentos musicais.',
						'Materiais pedagógicos voltados às relações étnico-raciais estão em 24% das escolas; os específicos sobre culturas indígenas e quilombolas, em menos de 3%.'
					],
					destaque: { valor: '63%', legenda: 'das escolas não possuem biblioteca' },
					semForma: true
				}
			],
			painel: [
				{
					id: 'artes-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }, em % das escolas',
					props: {
						title: 'A cobertura de Artes passa de 96% em todas as UFs',
						subtitle: 'Escolas de Ensino Fundamental ou Médio com turmas do componente curricular de Artes, em %, por UF, 2025',
						source: FONTE_ESCOLAR,
						classLabels: ['Até 98%', 'De 98% a 99%', 'De 99% a 99,5%', 'Mais de 99,5%'],
						formatValue: pctPontos(1),
						valueLabel: 'Escolas com Artes (%)'
					}
				},
				{
					id: 'materiais-diversidade',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % das escolas',
					props: {
						title: 'Menos de 3% das escolas têm materiais sobre culturas indígenas e quilombolas',
						subtitle: 'Escolas com materiais pedagógicos sobre diversidade cultural e relações étnico-raciais, em %, 2025',
						source: FONTE_ESCOLAR,
						formatValue: pctPontos(0),
						valueLabel: 'Escolas (%)',
						categoryLabel: 'Material'
					}
				}
			]
		},
		{
			numero: 2,
			pergunta: 'Quem ensina Arte nas escolas brasileiras?',
			resumo:
				'Em 2023, só 8,2% dos docentes que lecionavam Artes no Fundamental e no Médio tinham formação específica na área, com grandes diferenças entre as UFs.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'docentes-formacao-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }, em % dos docentes que lecionam Artes',
					caberNaTela: true,
					props: {
						title: 'Poucos professores de Artes têm formação na área',
						subtitle: 'Docentes que lecionam Artes no Ensino Fundamental e Médio com formação específica, em %, por UF, 2023',
						source: 'Fonte: Censo Escolar/Inep (2023).',
						classLabels: ['Até 3%', 'De 3% a 8%', 'De 8% a 20%', 'Mais de 20%'],
						formatValue: pctPontos(0),
						valueLabel: 'Docentes com formação específica (%)'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Em 2023, só **8,2%** dos docentes que lecionavam Artes no Ensino Fundamental e Médio tinham licenciatura ou formação de professores em uma área de Artes.'
						},
						{
							etapa: 1,
							texto:
								'As diferenças entre as UFs são grandes. Mato Grosso do Sul (**34%**), São Paulo (31%) e Espírito Santo (28%) estão no topo; em boa parte do Norte e do Nordeste, a proporção não passa de **3%**.'
						},
						{
							etapa: 1,
							texto:
								'Uma resolução do Conselho Nacional de Educação de agosto de 2026 determina que Artes Visuais, Dança, Música e Teatro passem a ser ministrados, progressivamente, por profissionais com licenciatura específica.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'docentes-raca',
					grafico: 'BolhasComparadas',
					formatoDados: '{ data: { scope, category, share }[] }, share entre 0 e 1: grupo = docentes de Artes, referência = todos os docentes',
					props: {
						title: 'Mais pessoas negras entre os professores de Artes',
						subtitle: 'Docentes do Ensino Fundamental e Médio por cor ou raça, em %, 2023',
						source: 'Fonte: Censo Escolar/Inep (2023).',
						scopeLabels: { grupo: 'Docentes de Artes', referencia: 'Todos os docentes' },
						categoryLabel: 'Cor ou raça'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Entre os docentes de Artes, **38%** se declaram pretos ou pardos e 34% brancos. São também majoritariamente mulheres: **87%**, contra 75% no conjunto dos docentes.'
						},
						{
							etapa: 1,
							texto:
								'No conjunto dos docentes, predominam os brancos (**41%**). O recorte pede cautela: cerca de um quarto dos registros não declara cor ou raça.'
						},
						{
							etapa: 2,
							texto:
								'A formação continuada em diversidade cultural alcança poucos: **1,5%** dos docentes da educação básica têm formação em educação afro-brasileira, e **0,4%** em educação indígena.'
						}
					]
				}
			],
			painel: [
				{
					id: 'docentes-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }, em % das funções docentes',
					props: {
						title: 'Norte, Nordeste e Centro-Oeste têm mais docentes em turmas de Artes',
						subtitle: 'Docentes em turmas de Artes, em % das funções docentes ativas, por UF, 2025',
						source: FONTE_ESCOLAR,
						classLabels: ['Até 15%', 'De 15% a 25%', 'De 25% a 30%', 'Mais de 30%'],
						formatValue: pctPontos(0),
						valueLabel: 'Docentes em Artes (%)'
					}
				}
			]
		},
		{
			numero: 3,
			pergunta: 'Quem tem acesso ao ensino superior em Arte e Cultura?',
			resumo:
				'As vagas em Arte e Cultura cresceram 171,5% entre 2015 e 2024, sobretudo a distância, mas mantiveram o mesmo peso na oferta nacional. E, no Norte, o curso mais próximo fica, em mediana, a quase três horas.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'vagas',
					grafico: 'LinhaParticipacao',
					formatoDados: '{ data: { year, value, share }[] }: vagas e participação no total de vagas de graduação (0 a 1)',
					props: {
						title: 'As vagas quase triplicaram, mas o peso na graduação não mudou',
						subtitle: 'Vagas de graduação em Arte e Cultura e participação no total de vagas, 2015–2024',
						source: FONTE_SUPERIOR,
						seriesLabel: 'Arte e Cultura',
						valueLabel: 'Vagas',
						shareLabel: 'Participação no total de vagas de graduação',
						shareIntro: 'No total de vagas de graduação do Brasil, as vagas em Arte e Cultura representam…',
						shareSuffix: 'das vagas',
						formatValue: milhoes(2),
						height: 380
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Em 2015, eram cerca de **382 mil** vagas de graduação em Arte e Cultura. A oferta cresceu ano a ano até chegar a **1,27 milhão** em 2023.'
						},
						{
							etapa: 1,
							texto:
								'Em 2024, foram **1.035.889** vagas: **171,5%** a mais que em 2015.'
						},
						{
							etapa: 3,
							texto:
								'Mas o resto do ensino superior cresceu junto: a área manteve-se em torno de **4,4%** das vagas de graduação. O crescimento veio da educação a distância.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'ead',
					grafico: 'BolhasComparadas',
					formatoDados: '{ data: { scope, category, share }[] }, share entre 0 e 1: grupo = 2024, referência = 2015',
					props: {
						title: 'Sete em cada dez vagas já são a distância',
						subtitle: 'Vagas de graduação em Arte e Cultura por modalidade, em %, 2015 e 2024',
						source: FONTE_SUPERIOR,
						scopeLabels: { grupo: '2024', referencia: '2015' },
						categoryLabel: 'Modalidade'
					},
					passos: [
						{
							etapa: 1,
							texto: 'Em 2015, a oferta estava concentrada na modalidade presencial: só **4%** das vagas eram a distância.'
						},
						{
							etapa: 2,
							texto:
								'Em 2024, eram **71%**. A EaD chegou a quase todas as UFs (o Amapá é a exceção, só com cursos presenciais), mas depende de internet, equipamentos e acompanhamento que nem todos têm.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'tempo-curso',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }: mediana do tempo até o curso mais próximo, em minutos',
					caberNaTela: true,
					props: {
						title: 'No Norte, o curso mais próximo fica a quase três horas',
						subtitle: 'Tempo mediano de deslocamento dos municípios até o curso superior de Arte e Cultura mais próximo, por UF, 2024',
						source: `${FONTE_SUPERIOR} REGIC/IBGE. O Distrito Federal, com um só município, fica de fora.`,
						classLabels: ['Até 45min', 'De 45min a 1h', 'De 1h a 2h', 'Mais de 2h'],
						formatValue: horas,
						valueLabel: 'Tempo mediano'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Antes das vagas, há a distância. Contar cursos não mostra se eles estão perto de quem quer estudar: muitos estados concentram a oferta em poucos municípios.'
						},
						{
							etapa: 1,
							texto:
								'Na Região Norte, o tempo mediano até o curso mais próximo é de **2h54min**; no Amazonas, **8h27min**. No Sudeste, é de **43 minutos**, quatro vezes menos.'
						}
					]
				}
			],
			painel: [
				{
					id: 'vagas-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }, em % das vagas de graduação da UF',
					props: {
						title: 'Roraima tem a maior parcela de vagas em Arte e Cultura',
						subtitle: 'Vagas em cursos de Arte e Cultura, em % do total de vagas de graduação, por UF, 2024',
						source: FONTE_SUPERIOR,
						classLabels: ['Até 4%', 'De 4% a 5%', 'De 5% a 7%', 'Mais de 7%'],
						formatValue: pctPontos(0),
						valueLabel: 'Vagas em Arte e Cultura (%)'
					}
				},
				{
					id: 'cursos-area',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % dos cursos',
					props: {
						title: 'Arquitetura, audiovisual e design somam 58% dos cursos',
						subtitle: 'Cursos superiores de Arte e Cultura por área, em %, 2024',
						source: `${FONTE_SUPERIOR} Licenciatura, bacharelado e tecnólogo.`,
						formatValue: (v: number) => pctPontos(v < 1 && v > 0 ? 1 : 0)(v),
						valueLabel: 'Cursos (%)',
						categoryLabel: 'Área',
						barHeight: 20
					}
				}
			]
		},
		{
			numero: 4,
			pergunta: 'Quem conclui os cursos superiores de Arte e Cultura?',
			resumo:
				'Em Arte e Cultura, a relação entre concluintes e ingressantes supera a do conjunto da educação superior. Os concluintes se concentram no Sudeste e são mais brancos que a média.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'concluintes-ingressantes',
					grafico: 'LinhasDiferenca',
					formatoDados: '{ data: { group, year, value }[] }, value entre 0 e 1: concluintes por ingressante',
					props: {
						title: 'Arte e Cultura formam mais, para cada ingressante, que a média',
						subtitle: 'Concluintes a cada 100 ingressantes em Arte e Cultura e no total da educação superior, 2015–2024',
						source: `${FONTE_SUPERIOR} Não é taxa de conclusão: concluintes e ingressantes podem ser de turmas diferentes.`,
						featured: 'Arte e Cultura',
						baseline: 'Total da educação superior',
						measureLabel: 'Concluintes por ingressante',
						gapIntro: 'Para cada 100 ingressantes, Arte e Cultura formaram a mais…',
						height: 320
					},
					passos: [
						{
							texto:
								'No conjunto da educação superior, a relação caiu de **39** concluintes a cada 100 ingressantes, em 2015, para **27**, em 2024.'
						},
						{
							texto:
								'Em Arte e Cultura, ela chegou a **47** em 2018 e caiu também, mas menos: em 2024, foram **31** concluintes a cada 100 ingressantes.'
						},
						{
							texto:
								'Desde 2017, a área fica acima da média. Em 2024, o contraste é maior no Sudeste (**33**, contra 27 nos cursos em geral) e no Nordeste; no Norte, as duas relações empatam em 25.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'concluintes-raca',
					grafico: 'BolhasComparadas',
					formatoDados: '{ data: { scope, category, share }[] }, share entre 0 e 1: grupo = Arte e Cultura, referência = todos os cursos',
					props: {
						title: 'Quem conclui Arte e Cultura é mais branco que a média',
						subtitle: 'Concluintes de cursos superiores por cor ou raça, em %, 2024',
						source: FONTE_SUPERIOR,
						scopeLabels: { grupo: 'Arte e Cultura', referencia: 'Todos os cursos' },
						categoryLabel: 'Cor ou raça'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Entre os concluintes de Arte e Cultura, **52%** se declaram brancos e 25% pardos. **53%** estão no Sudeste, e São Paulo sozinho forma 3 em cada 10.'
						},
						{
							etapa: 1,
							texto: 'No conjunto dos cursos, os brancos são 46% e os pardos, **30%**.'
						},
						{
							etapa: 2,
							texto:
								'Nas instituições públicas, porém, as ações afirmativas pesam: **57%** dos concluintes de Arte e Cultura ingressaram por cotas, sobretudo de escola pública e de cor ou raça.'
						}
					]
				}
			],
			painel: [
				{
					id: 'concluintes-regiao',
					grafico: 'LinhasAntesDepois',
					formatoDados: '{ data: { label, before, after }[] }: concluintes a cada 100 ingressantes; before = todos os cursos, after = Arte e Cultura',
					props: {
						title: 'Arte e Cultura superam a média nas cinco regiões',
						subtitle: 'Concluintes a cada 100 ingressantes, nos cursos em geral e em Arte e Cultura, por macrorregião, 2024',
						source: FONTE_SUPERIOR,
						beforeLabel: 'Todos os cursos',
						afterLabel: 'Arte e Cultura',
						sort: 'none',
						categoryLabel: 'Macrorregião',
						formatValue: inteiro,
						formatChange: (v: number) => `${v >= 0 ? '+' : '−'}${inteiro(Math.abs(v))}`,
						formatTick: inteiro
					}
				}
			]
		}
	],
	destaque: {
		grafico: 'vagas',
		texto:
			'As vagas de graduação em Arte e Cultura cresceram **171,5%** entre 2015 e 2024, sobretudo a distância, mas seguem em torno de **4,4%** do total de vagas.'
	},
	fechamento: {
		titulo: 'Agenda para o Plano Nacional de Cultura',
		paragrafos: [
			'Os dados deste eixo mostram que a presença de Artes já é amplamente registrada na educação básica e que a oferta de formação superior cresceu nos últimos anos. Mas presença não significa condições adequadas de oferta, e as oportunidades seguem distribuídas de forma desigual entre territórios, modalidades, instituições e grupos sociais.',
			'Escolas indígenas e quilombolas registram o componente de Artes, mas os dados não permitem saber em que medida conteúdos, materiais e práticas incorporam línguas, conhecimentos e expressões culturais próprias. O desafio até 2036 não é apenas ampliar escolas, cursos ou vagas: é assegurar uma formação em arte e cultura regular, qualificada, territorialmente equilibrada, diversa e acessível.',
			'Para acompanhar esses avanços, é preciso medir a carga horária e a continuidade das aulas de Artes, a permanência e a conclusão dos estudantes, a passagem da formação para o trabalho no campo cultural e a participação de mestres, mestras e espaços culturais em processos educativos.'
		]
	},
	glossario: glossarioEixo4,
	fontes:
		'Censo Escolar e Censo da Educação Superior (Inep); REGIC (IBGE); Pesquisa Hábitos Culturais, 6ª edição (Fundação Itaú/Datafolha).'
};
