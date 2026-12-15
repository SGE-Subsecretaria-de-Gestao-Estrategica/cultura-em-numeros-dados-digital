import { milhoes, pctPontos } from '../../format.ts';
import type { EixoConfig } from '../types.ts';
import { capaEixo4 } from './capa.ts';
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
	capa: capaEixo4,
	abertura: [
		'A formação em arte e cultura ocorre na educação básica, no ensino superior e em espaços de educação não formal. Também envolve mestres e mestras, agentes, organizações culturais e comunidades que produzem, guardam e transmitem conhecimentos, práticas e memórias.',
		'Este eixo analisa a presença da arte e da cultura nos percursos formativos, as condições de oferta do ensino de arte e cultura nas escolas e a distribuição territorial dos cursos superiores do campo. Reúne informações sobre escolas, docentes, infraestrutura, materiais pedagógicos, cursos, vagas, matrículas e concluintes. Os dados permitem observar como as oportunidades de formação estão distribuídas no território e em que medida se aproximam dos objetivos do Plano Nacional de Cultura para 2026–2036.'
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
				{ destaque: 'As vagas cresceram **171,5%**', texto: 'entre 2015 e 2024.' },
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
					id: 'artes-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }, em % das escolas',
					caberNaTela: true,
					props: {
						title: 'A cobertura de Artes passa de 96% em todas as UFs',
						subtitle: 'Escolas de Ensino Fundamental ou Médio com turmas do componente curricular de Artes, em %, por UF, 2025',
						source: FONTE_ESCOLAR,
						classLabels: ['Até 98%', 'De 98% a 99%', 'De 99% a 99,5%', 'Mais de 99,5%'],
						formatValue: pctPontos(1),
						valueLabel: 'Escolas com Artes (%)'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'**98,8%** das escolas que ofertam Ensino Fundamental ou Médio registram turmas de Artes. A cobertura passa de 96% em todas as UFs.'
						},
						{
							etapa: 1,
							destaque: 'Sudeste',
							texto:
								'O Piauí lidera, com **99,8%**, e Ceará, Amazonas, Alagoas e Pará chegam a 99,6%. A menor taxa é a do Rio de Janeiro: **96%**.'
						},
						{
							etapa: 1,
							texto:
								'Entre as redes, a variação também é pequena: **99,4%** das escolas estaduais, 99,3% das municipais, 97,8% das federais e **96,6%** das privadas. Escolas rurais (99,1%) e urbanas (98,6%) ficam no mesmo patamar, e todas as tipologias de localização diferenciada, como terras indígenas e comunidades quilombolas, passam de 98%. Mas o registro não diz se as aulas dialogam com os saberes, as línguas e as culturas de cada comunidade.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Como está o ensino de Artes nas escolas indígenas?',
					paragrafos: [
						'Das 178.772 escolas de educação básica, 3.712 são indígenas, e a Região Norte reúne 65,2% delas. Amazonas, Roraima, Maranhão, Pará e Acre concentram as maiores quantidades; em Roraima, as escolas indígenas são 48% das escolas estaduais.',
						'Entre as escolas indígenas de Ensino Fundamental e Médio, 98,1% registram turmas de Artes, ante 98,8% das não indígenas. Em 24 das 26 UFs com escolas indígenas, ao menos 90% delas registram o componente; o Rio Grande do Sul tem o menor índice (79,4%). O Censo Escolar, porém, não informa as linguagens abordadas, o uso de línguas indígenas nem a participação de mestres e lideranças.'
					],
					destaque: { valor: '98,1%', legenda: 'das escolas indígenas de Ensino Fundamental e Médio registram turmas de Artes' }
				},
				{
					tipo: 'texto',
					titulo: 'Espaços, bibliotecas e materiais',
					paragrafos: [
						'Ter a disciplina não significa ter onde praticá-la. Só 6% das escolas têm ateliê de artes, e salas de música e estúdios de dança estão em menos de 3%: as atividades dependem de espaços compartilhados, como salas de leitura (31%) e salas multiuso (12%).',
						'63% das escolas não têm biblioteca, e, entre as que têm, 57% não contam com profissional de biblioteca. 46% das escolas têm materiais artísticos e 26% têm instrumentos musicais.',
						'Fora do Censo Escolar, a pesquisa Hábitos Culturais (Fundação Itaú/Datafolha) mostra que 41% das pessoas de 16 a 65 anos fizeram cursos ou atividades de formação artística durante o período escolar. A escola pública é o principal local relatado, por 69% delas.'
					],
					destaque: { valor: '63%', legenda: 'das escolas não possuem biblioteca' },
					semForma: true
				},
				{
					tipo: 'grafico',
					id: 'materiais-diversidade',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % das escolas',
					props: {
						title: 'Menos de 3% das escolas têm materiais sobre culturas indígenas e quilombolas',
						subtitle: 'Escolas com materiais pedagógicos sobre diversidade cultural e relações étnico-raciais, em %, 2025',
						source: FONTE_ESCOLAR,
						formatValue: pctPontos(1),
						valueLabel: 'Escolas (%)',
						categoryLabel: 'Material'
					},
					passos: [
						{
							etapa: 0,
							destaque: 'Material étnico-racial',
							texto:
								'E os materiais que tratam da diversidade cultural são poucos. Os voltados às relações étnico-raciais estão em **23,7%** das escolas.'
						},
						{
							etapa: 1,
							destaque: 'Material indígena',
							texto:
								'Os específicos sobre culturas indígenas (**2,3%**) e quilombolas (**1,1%**) são ainda mais raros: menos de **3%** das escolas têm materiais sobre essas culturas.'
						}
					]
				}
			],
			painel: [
				{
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
					}
				},
				{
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
								'A Resolução CNE/CEB nº 5, de agosto de 2026, determina que Artes Visuais, Dança, Música e Teatro passem a ser ministrados, progressivamente, por profissionais com licenciatura específica, com ao menos dois componentes do campo da Arte em cada ano do Ensino Fundamental e do Ensino Médio.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Qual é o perfil dos docentes que ensinam Artes?',
					paragrafos: [
						'O perfil acompanha o do professorado da educação básica, com mais mulheres: 87% dos docentes que lecionam Artes são mulheres, ante 75% no conjunto dos docentes. Há também mais pessoas pretas ou pardas que no quadro geral, mas cerca de um quarto dos registros não declara cor ou raça.',
						'A formação continuada em diversidade cultural ainda alcança poucos: em 2025, só 1,5% dos docentes da educação básica tinham formação continuada em educação afro-brasileira, e 0,4% em educação indígena.'
					],
					destaque: { valor: '87%', legenda: 'dos docentes que lecionam Artes são mulheres, ante 75% no conjunto dos docentes' },
					semForma: true
				},
				{
					tipo: 'grafico',
					id: 'licenciaturas-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }: cursos de licenciatura em Artes por UF',
					caberNaTela: true,
					props: {
						title: 'As licenciaturas em Artes se concentram no Sul e no Sudeste',
						subtitle: 'Cursos de licenciatura em Artes (artes visuais, dança, música e teatro), por UF, 2024',
						source: `${FONTE_SUPERIOR} (2024).`,
						classLabels: ['Até 5', 'De 6 a 10', 'De 11 a 20', 'Mais de 20'],
						formatValue: inteiro,
						valueLabel: 'Licenciaturas'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Formar professores de Artes depende das licenciaturas. Em 2024, eram **363** cursos de licenciatura em artes visuais, dança, música e teatro, que formaram cerca de **7 mil** pessoas.'
						},
						{
							etapa: 1,
							destaque: 'Sudeste',
							texto:
								'A oferta se concentra em poucos estados: São Paulo tem **77** cursos, seguido do Rio Grande do Sul (36), do Paraná (31) e de Minas Gerais (29). Sul e Sudeste reúnem **62%** das licenciaturas.'
						},
						{
							etapa: 1,
							destaque: 'Norte',
							texto:
								'Em nove UFs, há no máximo cinco licenciaturas, e em parte delas só um ou dois dos quatro componentes são oferecidos. Artes Visuais concentra a maior oferta, seguida de Música; Dança tem a menor. Formar professores de Arte exige ampliar a oferta e assegurar as quatro linguagens nos territórios.'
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
				},
				{
					id: 'docentes-raca',
					grafico: 'BolhasComparadas',
					formatoDados: '{ data: { scope, category, share }[] }, share entre 0 e 1: grupo = docentes de Artes, referência = todos os docentes',
					props: {
						title: 'Mais pessoas negras entre os professores de Artes',
						subtitle: 'Docentes do Ensino Fundamental e Médio por cor ou raça, em %, 2023',
						source: 'Fonte: Censo Escolar/Inep (2023).',
						scopeLabels: { grupo: 'Docentes de Artes', referencia: 'Todos os docentes' },
						categoryLabel: 'Cor ou raça'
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
								'Mas o resto do ensino superior cresceu junto: a área manteve-se em torno de **4,4%** das vagas de graduação. O crescimento veio da educação a distância: em 2024, **71%** das vagas da área eram EaD, contra 4% em 2015.'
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
						},
						{
							etapa: 1,
							texto:
								'A educação a distância ampliou o alcance potencial da graduação: em 2024, ela já compunha a oferta em quase todas as UFs, e só o Amapá tinha apenas cursos presenciais. Mas ela não substitui internet, equipamentos, acompanhamento pedagógico e infraestrutura, e não eliminou as diferenças territoriais de acesso.'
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
				},
				{
					id: 'ead',
					grafico: 'BolhasComparadas',
					formatoDados: '{ data: { scope, category, share }[] }, share entre 0 e 1: grupo = 2024, referência = 2015',
					props: {
						title: 'Sete em cada dez vagas já são a distância',
						subtitle: 'Vagas de graduação em Arte e Cultura por modalidade, em %, 2015 e 2024',
						source: FONTE_SUPERIOR,
						scopeLabels: { grupo: '2024', referencia: '2015' },
						categoryLabel: 'Modalidade'
					}
				}
			]
		},
		{
			numero: 4,
			pergunta: 'Quem conclui os cursos superiores de Arte e Cultura?',
			resumo:
				'Em Arte e Cultura, a relação entre concluintes e ingressantes supera a do conjunto da educação superior, nas cinco regiões. Os concluintes se concentram no Sudeste.',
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
								'Desde 2017, a área fica acima da média. Em 2024, a diferença foi de **4** concluintes a cada 100 ingressantes.'
						}
					]
				},
				{
					tipo: 'grafico',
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
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Nos cursos em geral, a relação fica entre **25** e **28** concluintes a cada 100 ingressantes em todas as regiões.'
						},
						{
							etapa: 1,
							destaque: 'Sudeste',
							texto:
								'Em Arte e Cultura, ela é maior nas cinco regiões. O contraste é maior no Sudeste (**33**, contra 27) e no Nordeste (**32**, contra 28).'
						},
						{
							etapa: 2,
							destaque: 'Norte',
							texto:
								'No Norte, as duas relações praticamente empatam, em **25**. E quem conclui está concentrado: **53%** dos concluintes de Arte e Cultura estão no Sudeste, e São Paulo sozinho forma 3 em cada 10; com Rio de Janeiro, Minas Gerais e Paraná, reúne quase três quintos dos concluintes do país.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Quem conclui os cursos de Arte e Cultura?',
					paragrafos: [
						'Os concluintes de Arte e Cultura são, na maioria, mulheres (61,5%) e jovens: os de até 29 anos são a maior parcela, como no conjunto da educação superior. A área tem mais pessoas brancas e menos pretas e pardas entre os concluintes que o total dos cursos.',
						'Nas instituições públicas, 57% dos concluintes de Arte e Cultura ingressaram por cotas, sobretudo pelos critérios de escola pública e de cor ou raça.'
					],
					destaque: { valor: '57%', legenda: 'dos concluintes de Arte e Cultura em instituições públicas ingressaram por cotas' },
					semForma: true
				}
			],
			painel: [
				{
					id: 'concluintes-raca',
					grafico: 'BolhasComparadas',
					formatoDados: '{ data: { scope, category, share }[] }, share entre 0 e 1: grupo = Arte e Cultura, referência = todos os cursos',
					props: {
						title: 'Quem conclui Arte e Cultura é mais branco que a média',
						subtitle: 'Concluintes de cursos superiores por cor ou raça, em %, 2024',
						source: FONTE_SUPERIOR,
						scopeLabels: { grupo: 'Arte e Cultura', referencia: 'Todos os cursos' },
						categoryLabel: 'Cor ou raça'
					}
				}
			]
		}
	],
	destaque: {
		grafico: 'docentes-formacao-uf',
		texto: 'O ensino de Artes na educação básica conta com poucos professores especializados na área.',
		titulo: 'Em 2023, apenas 8,2% dos docentes que lecionavam Artes tinham formação específica na área',
		subtitulo: 'Porcentagem de docentes que lecionam Artes no Ensino Fundamental e Médio com formação específica, 2023'
	},
	fechamento: {
		titulo: 'Agenda para o Plano Nacional de Cultura',
		paragrafos: [
			'Os dados deste eixo mostram que a presença de Artes já é amplamente registrada na educação básica e que a oferta de formação superior cresceu nos últimos anos. Mas presença não significa condições adequadas de oferta, e as oportunidades seguem distribuídas de forma desigual entre territórios, modalidades, instituições e grupos sociais.',
			'Escolas indígenas e quilombolas registram o componente de Artes, mas os dados não permitem saber em que medida conteúdos, materiais e práticas incorporam línguas, conhecimentos e expressões culturais próprias. O desafio até 2036 não é apenas ampliar escolas, cursos ou vagas: é assegurar uma formação em arte e cultura regular, qualificada, territorialmente equilibrada, diversa e acessível.',
			'É necessário avançar em indicadores que qualifiquem a formação de professores, o ensino e a aprendizagem: a carga horária e a continuidade das aulas de Artes, a permanência e a conclusão dos estudantes, a passagem da formação para o trabalho no campo cultural e a participação de mestres, mestras e espaços culturais em processos educativos.'
		]
	},
	glossario: glossarioEixo4,
	pdf: 'https://drive.google.com/file/d/1uKCURMuBHtGdQ1sa1xq83bFqLWaaTg5B/view',
	fontes:
		'Censo Escolar e Censo da Educação Superior (Inep); REGIC (IBGE); Pesquisa Hábitos Culturais, 6ª edição (Fundação Itaú/Datafolha).'
};
