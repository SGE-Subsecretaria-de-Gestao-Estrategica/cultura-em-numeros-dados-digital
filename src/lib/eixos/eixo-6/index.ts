import type { TabelaBarrasColuna } from 'sniic-design-system';
import { milhoes, pctPontos, reaisMil, reaisMilVariacao } from '../../format.ts';
import type { EixoConfig } from '../types.ts';
import { capaEixo6 } from './capa.ts';
import { glossarioEixo6 } from './glossario.ts';

const FONTE_PNAD = 'Fonte: PNAD Contínua e SIIC/IBGE.';
const FONTE_RAIS = 'Fonte: RAIS.';

/**
 * O mapa usa o mesmo formatador para as UFs e para a referência: as UFs saem
 * arredondadas, como no PDF, e a média nacional com uma casa. Mantenha igual
 * ao `reference` de `informalidade-uf.json` (gerado por `npm run dados:eixo-6`).
 */
const INFORMALIDADE_MEDIA_BR = 40.606;
const pctUf = (v: number) => pctPontos(v === INFORMALIDADE_MEDIA_BR ? 1 : 0)(v);

const colunasPorte: TabelaBarrasColuna[] = [
	{ label: 'Estabelecimentos', format: pctPontos(1), stepLabel: 'Quanto cada porte soma dos estabelecimentos' },
	{ label: 'Trabalhadores', format: pctPontos(1), stepLabel: 'Quanto cada porte soma dos trabalhadores' },
	{ label: 'Renda média', format: reaisMil(1), stepLabel: 'A renda média em cada porte' }
];

/**
 * Eixo 6 — narrativa digital a partir da publicação Cultura em Números 2026.
 *
 * As quatro perguntas do impresso, um arco: um setor que pesa na economia
 * (cap. 1) e emprega cada vez mais, mas com informalidade acima da média
 * (cap. 2), renda desigual (cap. 3) e emprego concentrado em poucas grandes
 * empresas (cap. 4).
 */
export const eixo6: EixoConfig = {
	numero: 6,
	titulo: 'Economia Criativa, Economia Solidária, Trabalho, Emprego, Renda e Proteção Social',
	pillarId: 6,
	capa: capaEixo6,
	abertura: [
		'A economia criativa reúne atividades e práticas conectadas ao conhecimento, à criatividade, ao patrimônio e à inovação. Presente em diferentes segmentos da economia, ela gera trabalho e renda, dinamiza territórios e agrega valor por meio da criação, da produção, da circulação de bens e serviços, da formação e da preservação de saberes.',
		'Esse potencial econômico convive, entretanto, com desafios importantes. Parte expressiva do trabalho cultural e criativo ainda permanece pouco visível, e persistem desigualdades relacionadas à formalização, à remuneração, à proteção social e às oportunidades entre trabalhadores e territórios. Reconhecer a economia criativa como dimensão do desenvolvimento significa, portanto, observar ao mesmo tempo sua capacidade de gerar riqueza e as condições em que esse trabalho acontece.',
		'Os dados reunidos nesta publicação ajudam a dimensionar esse cenário e oferecem um ponto de partida para acompanhar os objetivos do Plano Nacional de Cultura até 2036. Eles mostram um setor economicamente relevante e em expansão, mas também evidenciam informalidade elevada e desigualdades persistentes.'
	],
	achadosSemForma: true,
	achados: [
		{
			titulo: 'A economia criativa movimenta até 3,6% do PIB brasileiro',
			itens: [
				{
					destaque: '**3,1%** a **3,6%** do PIB',
					complemento: '(R$ 280 a R$ 393 bilhões)',
					texto:
						'segundo estimativas da participação da economia criativa na economia brasileira (Itaú Cultural, 2020 e Firjan, 2023).'
				},
				{
					destaque: '**1,1%** do PIB em 2023',
					complemento: '(R$ 114,9 bilhões)',
					texto: 'segundo estimativa da participação do setor cultural na economia brasileira (Athias e Hallak Neto, 2026).'
				}
			]
		},
		{
			titulo: 'O trabalho na economia criativa cresce',
			itens: [
				{ destaque: '**5,9 milhões** de trabalhadores', texto: 'formais e informais em 2024.' },
				{ destaque: '**+13,7%** de crescimento', texto: 'dos vínculos de trabalho (2015–2024).' },
				{ destaque: '**+3,1%** de crescimento', texto: 'da massa salarial (2024–2025).' }
			]
		},
		{
			titulo: 'A remuneração na economia criativa superou em 25% a média nacional em 2025',
			itens: [
				{
					destaque: '**R$ 5.093**',
					texto: 'é o salário médio mensal dos trabalhadores formais da economia criativa em 2025.'
				},
				{ destaque: '**25%** acima', texto: 'da remuneração média do trabalhador brasileiro em 2025.' },
				{
					destaque: 'Sul e Sudeste',
					texto: 'concentram tanto os maiores salários quanto a maior parte dos empregos formais da economia criativa.'
				}
			]
		},
		{
			titulo: 'As desigualdades salariais são expressivas',
			itens: [
				{ destaque: 'Homens recebem **39,1%** a mais', texto: 'que mulheres, em média, em 2025.' },
				{ destaque: 'Pessoas negras recebem **40,2%** menos', texto: 'que pessoas brancas, em média.' },
				{
					destaque: 'Com ensino superior, **3,3 vezes** mais',
					texto: 'que trabalhadores com ensino médio completo ou superior incompleto.'
				},
				{
					destaque: 'Intermitentes recebem **75,5%** menos',
					texto: 'que os demais vínculos formais da economia criativa.'
				}
			]
		},
		{
			titulo: 'A informalidade é maior na economia criativa que no conjunto da economia',
			itens: [
				{
					destaque: '**44,6%** de informalidade',
					texto: 'em 2024. Durante todo o período de 2015 a 2024, a taxa ficou acima da média nacional.'
				},
				{
					destaque: 'Norte e Nordeste',
					texto: 'concentram, em geral, as maiores taxas de informalidade, tanto nos estados quanto nas capitais.'
				}
			]
		}
	],
	capitulos: [
		{
			numero: 1,
			pergunta: 'Qual o peso da economia criativa e da cultura na economia brasileira?',
			resumo:
				'A economia criativa responde por uma fatia estimada entre 3,1% e 3,6% do PIB brasileiro. Restrita ao campo cultural, a participação estimada é de 1,1%. As diferenças refletem o escopo das atividades consideradas, os critérios de mensuração e as fontes de dados.',
			secoes: [
				{
					tipo: 'texto',
					titulo: 'Como a economia criativa e a cultura são medidas?',
					paragrafos: [
						'A economia criativa movimenta empresas, trabalhadores, tecnologias, serviços, direitos autorais e cadeias de produção, circulação e consumo. Medi-la exige definir onde começam e terminam as atividades criativas: algumas medições incluem tecnologia da informação, publicidade, arquitetura, design e moda; outras se concentram em um núcleo cultural mais restrito. Os resultados são perspectivas complementares, e não concorrentes.',
						'A Firjan acompanha o PIB criativo desde 2008, com base no emprego formal da RAIS, e estimou 3,6% do PIB em 2023 (R$ 393,3 bilhões). O Observatório Itaú Cultural, que capta também a informalidade, estimou 3,1% em 2020. Com um recorte restrito às atividades culturais, Athias e Hallak Neto (IBGE) estimaram 1,1% do PIB em 2023 (R$ 114,9 bilhões). No mundo, a UNCTAD estima a economia criativa em 3,1% do PIB.',
						'As estimativas da Firjan e do Itaú Cultural convergem ao indicar aumento da participação da economia criativa nos anos mais recentes. Já a economia da cultura cresceu em termos nominais entre 2013 e 2023, mas em ritmo menor que o conjunto da economia.'
					],
					destaque: { valor: '3,1% a 3,6%', legenda: 'do PIB brasileiro é a participação estimada da economia criativa' },
					semForma: true
				},
				{
					tipo: 'texto',
					titulo: 'Como a economia criativa se movimenta?',
					paragrafos: [
						'O emprego formal e a massa salarial permitem acompanhar o setor mês a mês. Em relação a 2024, a economia criativa encerrou 2025 com mais vínculos de trabalho e maior massa salarial real, mas com desempenho inferior ao do conjunto da economia.',
						'Entre dezembro de 2024 e abril de 2026, os vínculos de trabalho na economia criativa cresceram 2,2%, contra 4,3% no Brasil. A massa salarial real do setor recuou 0,3% nos meses mais recentes, enquanto a do Brasil aumentou 1,3%.'
					],
					destaque: { valor: '+2,2%', legenda: 'de vínculos de trabalho na economia criativa entre dezembro de 2024 e abril de 2026, contra 4,3% no Brasil' },
					semForma: true
				}
			]
		},
		{
			numero: 2,
			pergunta: 'Quantas pessoas trabalham na economia criativa?',
			resumo:
				'Em 2024, a economia criativa reunia cerca de 5,9 milhões de trabalhadores, mais do que setores tradicionais como a agropecuária e a indústria extrativa. Mas 44,6% deles estavam na informalidade, sobretudo no Norte e no Nordeste, e a maior participação no total de ocupados se dá no Sul e no Sudeste.',
			secoes: [
				{
					tipo: 'texto',
					titulo: 'Uma força de trabalho de 5,9 milhões',
					paragrafos: [
						'Em 2024, a economia criativa reunia cerca de 5,9 milhões de trabalhadores, formais e informais. A pandemia derrubou o número para 4,8 milhões em 2020 e 2021, mas a retomada levou o setor ao maior patamar da década.',
						'O setor também ganha espaço no mercado de trabalho: desde 2021, sua participação no total de vínculos sobe de forma gradual, de 5,50% para 5,79%. E o emprego formal, com carteira assinada ou vínculo estatutário, cresce mais que o de setores tradicionais.'
					],
					destaque: { valor: '5,9 milhões', legenda: 'de trabalhadores formais e informais na economia criativa em 2024' },
					semForma: true
				},
				{
					tipo: 'grafico',
					id: 'trabalhadores-setores',
					grafico: 'LinhasComparadas',
					formatoDados:
						'{ data: { group, year, value }[] }, com value em vínculos formais; grupos: Economia criativa, Construção civil, Agropecuária, Indústria extrativa',
					props: {
						title: 'A economia criativa emprega mais que a agropecuária',
						subtitle: 'Trabalhadores formais na economia criativa e em outros setores, 2016–2025',
						source: 'Fonte: RAIS e SIIC/IBGE. A partir de 2022, a RAIS passa a vir do eSocial (quebra de série).',
						featured: 'Economia criativa',
						breakYear: 2022,
						valueLabel: 'Trabalhadores formais',
						othersLabel: 'Outros setores (nomeados no gráfico)',
						formatValue: milhoes(2),
						height: 340
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Em 2025, a economia criativa tinha **1,94 milhão** de trabalhadores formais. Entre 2016 e 2021, o número ficou perto de 1,5 milhão; desde 2022, cresce ano a ano.'
						},
						{
							etapa: 1,
							destaque: 'Agropecuária',
							texto:
								'É mais que a agropecuária, com cerca de **108 mil** postos a mais, e **6,7 vezes** o emprego formal da indústria extrativa. A construção civil segue maior: a economia criativa equivale a **64%** dela.'
						},
						{
							etapa: 2,
							texto:
								'Em 2022, a RAIS passa a vir do eSocial, o que quebra a série: a comparação com os anos anteriores pede cautela.'
						},
						{
							etapa: 3,
							texto:
								'Uma força de trabalho que cresce. Os próximos capítulos mostram em que condições esse trabalho acontece.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'E os trabalhadores intermitentes?',
					paragrafos: [
						'O trabalho intermitente, criado pela Reforma Trabalhista de 2017, é formal: garante carteira assinada e direitos. Mas o trabalhador só é convocado, e pago, quando há demanda. Por isso, compartilha com a informalidade a instabilidade da jornada e da renda.',
						'Em 2025, os intermitentes eram 2% da força de trabalho formal da economia criativa, mais que o dobro da participação dessa modalidade no conjunto da economia.'
					],
					destaque: {
						valor: 'R$ 1.256',
						legenda: 'era a renda média dos intermitentes, menos de 1/4 do rendimento médio da economia criativa'
					},
					semForma: true
				},
				{
					tipo: 'grafico',
					id: 'informalidade',
					grafico: 'LinhasDiferenca',
					formatoDados: '{ data: { group, year, value }[] }, com value entre 0 e 1; o primeiro grupo é o destaque, o segundo a referência',
					props: {
						title: 'A informalidade é maior na economia criativa',
						subtitle: 'Taxa de informalidade na economia criativa e no total da economia, 2015–2024',
						source: FONTE_PNAD,
						featured: 'Economia criativa',
						baseline: 'Média do Brasil',
						measureLabel: 'Taxa de informalidade',
						gapIntro: 'A taxa de informalidade na economia criativa superou a média no Brasil em…',
						height: 320
					},
					passos: [
						{
							texto:
								'No conjunto da economia brasileira, a taxa de informalidade oscilou entre **38,7%** e **41,5%** de 2015 a 2024.'
						},
						{
							texto:
								'Na economia criativa, ela foi mais alta em todos os anos da série. Em 2024, chegou a **44,6%**: cerca de **2,61 milhões** de postos de trabalho na informalidade.'
						},
						{
							texto:
								'A distância chegou a **4,2 pontos percentuais** em 2017, estreitou-se nos anos seguintes e voltou a se abrir nos anos mais recentes.'
						},
						{
							texto: 'Em 2024, a informalidade da economia criativa estava **4 pontos** acima da média nacional.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'informalidade-uf',
					grafico: 'MapaHexagonal',
					formatoDados: '{ values: { uf, a, b }[], reference }, em %: a = estado, b = capital',
					// No desktop, o mapa encolhe até caber na tela; a legenda vai para o
					// pé da coluna de texto (veja `legenda` em GRAFICOS).
					caberNaTela: true,
					props: {
						title: 'Norte e Nordeste concentram a informalidade',
						subtitle: 'Taxa de informalidade da economia criativa no estado e na capital, comparada à média da economia brasileira, 2024',
						source: FONTE_PNAD,
						aLabel: 'No estado',
						bLabel: 'Na capital',
						referenceLabel: 'Média da economia brasileira',
						formatValue: pctUf,
						emphasizedRegions: ['Norte', 'Nordeste'],
						textoLegenda: {
							totalText: 'Taxa de informalidade da economia criativa (%)',
							excessLabel: 'Em vermelho:',
							excessText: 'Quanto a informalidade da economia criativa supera a média brasileira',
							referenceText: 'de informalidade média do conjunto da economia brasileira',
							aText: 'Informalidade da economia criativa no estado',
							bText: 'Informalidade da economia criativa na capital'
						}
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Entre os estados, a informalidade da economia criativa vai de **30%**, em Santa Catarina, a **77%**, em Roraima.'
						},
						{
							etapa: 1,
							texto:
								'Nas capitais, o desenho se repete, com uma exceção: Manaus tem a menor taxa entre todas as capitais, **29%**.'
						},
						{
							etapa: 2,
							texto:
								'Em **18 estados**, a taxa superou a média da economia brasileira, de **40,6%**. A parte em vermelho mostra o tamanho dessa diferença.'
						},
						{
							etapa: 3,
							texto:
								'No Norte estão as maiores taxas: Roraima (**77%**), Pará (**74%**) e Tocantins (**71%**).'
						},
						{
							etapa: 4,
							texto:
								'Norte e Nordeste ocupam as **15 primeiras** posições do ranking nacional. No Nordeste, o Maranhão chega a **68%**.'
						},
						{
							etapa: 7,
							texto:
								'No Sul, as três taxas estaduais ficam abaixo da média nacional; a menor é a de Santa Catarina, **30%**.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Onde estão os trabalhadores da economia criativa?',
					paragrafos: [
						'Apesar da presença em todo o país, os trabalhadores da economia criativa se concentram no eixo Sul-Sudeste. Só sete estados superam a média brasileira, de 5,8% dos ocupados. Nas capitais, Florianópolis tem quase o dobro da média nacional, e Manaus, com 9,4% da força de trabalho no setor, é a terceira capital com maior proporção.',
						'No emprego formal, mais de 80% dos vínculos estão em metrópoles e capitais regionais, e só as metrópoles reúnem 60%. Mas municípios pequenos também se destacam: em Pereiro (CE), são 719 ocupações na economia criativa a cada mil; em Laranjal Paulista (SP), 266; em Jaguariúna (SP), 244.'
					],
					destaque: { valor: '80%', legenda: 'dos vínculos formais da economia criativa estão em metrópoles e capitais regionais' },
					semForma: true
				},
				{
					tipo: 'texto',
					titulo: 'Quem são e onde atuam os trabalhadores formais?',
					paragrafos: [
						'A escolaridade é o principal diferencial: 41% dos trabalhadores formais da economia criativa têm ensino superior completo, contra 28% no mercado formal brasileiro. A força de trabalho também é mais jovem: 79,6% têm de 15 a 44 anos, contra 66% no total. Na distribuição por sexo e na participação de pessoas com deficiência, o perfil se parece com o do conjunto dos trabalhadores formais.',
						'O emprego formal se concentra nos setores que dão suporte à produção cultural. O domínio Equipamentos e materiais de apoio, que reúne a fabricação e a manutenção de eletrônicos, informática, áudio e vídeo e instrumentos musicais, tem mais de 1 milhão de trabalhadores, mais da metade do total. Em seguida vêm Mídias audiovisuais e interativas, Design e serviços criativos e Livro e imprensa.'
					],
					destaque: { valor: '1 milhão', legenda: 'de trabalhadores formais no domínio Equipamentos e materiais de apoio, mais da metade do setor' },
					semForma: true
				}
			],
			painel: [
				{
					id: 'trabalhadores',
					grafico: 'LinhaParticipacao',
					formatoDados: '{ data: { year, value, share }[] }, com share entre 0 e 1',
					props: {
						title: 'A economia criativa emprega 5,9 milhões de pessoas',
						subtitle: 'Trabalhadores formais e informais na economia criativa e participação no total de vínculos, 2015–2024',
						source: FONTE_PNAD,
						seriesLabel: 'Economia criativa',
						valueLabel: 'Trabalhadores',
						shareLabel: 'Participação no total de vínculos de trabalho',
						shareIntro: 'No total de vínculos de trabalho do Brasil, esses trabalhadores representam…',
						shareSuffix: 'do total de vínculos',
						height: 380
					}
				}
			]
		},
		{
			numero: 3,
			pergunta: 'Dá para viver do trabalho criativo?',
			resumo:
				'Os trabalhadores formais do setor ganham, em média, mais que a média nacional, mas a renda varia muito com a escolaridade, o sexo, a cor ou raça e o território.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'salario-setores',
					grafico: 'LinhasComparadas',
					formatoDados:
						'{ data: { group, year, value }[] }, com value em reais; grupos: Economia criativa, Média do Brasil, Indústria extrativa, Construção civil, Agropecuária',
					props: {
						title: 'A economia criativa paga acima da média',
						subtitle: 'Salário médio do trabalhador formal da economia criativa, do Brasil e de outros setores, 2016–2025',
						source: 'Fonte: RAIS e SIIC/IBGE.',
						featured: 'Economia criativa',
						breakYear: 2022,
						valueLabel: 'Salário médio',
						othersLabel: 'Média do Brasil e outros setores (nomeados no gráfico)',
						formatValue: (v: number) => reaisMil(1)(v / 1000),
						height: 340
					},
					passos: [
						{
							texto:
								'Em 2025, o salário médio do trabalhador formal da economia criativa foi de **R$ 5.093**, **25%** acima da média do trabalhador brasileiro.'
						},
						{
							texto:
								'O setor paga mais que setores tradicionais, como a agropecuária e a construção civil, e fica abaixo da indústria extrativa.'
						},
						{
							texto:
								'Em 2022, a transição da RAIS para o eSocial quebra a série: a comparação com os anos anteriores pede cautela.'
						},
						{
							texto:
								'A média, porém, esconde diferenças grandes entre trabalhadores de territórios, perfis e áreas diferentes.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Quem ganha o quê',
					paragrafos: [
						'A escolaridade é o fator que mais pesa: quem tem ensino superior completo recebe, em média, 3,3 vezes o que recebe quem tem ensino médio completo ou superior incompleto, e quem tem pós-graduação, quase oito vezes. A remuneração também mais que dobra entre a juventude e a fase adulta.',
						'As diferenças de cor ou raça são expressivas: pessoas negras recebem, em média, 40,2% menos que pessoas brancas. Homens ganham 39,1% mais que mulheres e recebem mais em quase todos os domínios; a maior diferença está em Equipamentos e materiais de apoio (37,1%), e a única exceção é Apresentações artísticas e celebrações, em que mulheres recebem 5,7% a mais.',
						'Nos territórios, os maiores salários estão no Sul e no Sudeste, e os menores, no Norte e no Nordeste. O salário médio nas metrópoles, de R$ 6.445, é R$ 4.188 maior que nos centros de zona.'
					],
					destaque: {
						valor: '40,2%',
						legenda: 'a menos recebem, em média, pessoas negras (pretas e pardas) em relação a pessoas brancas'
					}
				},
				{
					tipo: 'grafico',
					id: 'remuneracao-dominio',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em milhares de reais',
					props: {
						title: 'Equipamentos e audiovisual pagam mais que a média do setor',
						subtitle: 'Remuneração média do trabalhador formal da economia criativa, por domínio cultural, 2025',
						source: `${FONTE_RAIS} Valores deflacionados a preços de 2024.`,
						formatValue: reaisMil(1),
						valueLabel: 'Remuneração média',
						categoryLabel: 'Domínio cultural'
					},
					passos: [
						{
							etapa: 0,
							destaque: 'Equipamentos e materiais de apoio',
							texto:
								'A renda também muda muito entre os domínios. Equipamentos e materiais de apoio, que reúne mais da metade dos trabalhadores formais do setor, paga a maior média: **R$ 6,2 mil**.'
						},
						{
							etapa: 1,
							destaque: 'Mídias audiovisuais e interativas',
							texto:
								'Mídias audiovisuais e interativas vêm em seguida, com **R$ 5,3 mil**. Os demais domínios ficam abaixo da média do setor, de R$ 5,1 mil.'
						},
						{
							etapa: 1,
							destaque: 'Educação e Capacitação',
							texto:
								'Educação e capacitação (**R$ 2,4 mil**) e esportes e recreação (R$ 2,5 mil) pagam as menores médias: menos de 40% do que se ganha no domínio de equipamentos.'
						}
					]
				}
			],
			painel: [
				{
					id: 'salario-sexo-dominio',
					grafico: 'LinhasAntesDepois',
					formatoDados: '{ data: { label, before, after }[] }, em milhares de reais: before = mulheres, after = homens',
					props: {
						title: 'Homens ganham mais em quase todos os domínios',
						subtitle: 'Remuneração média de mulheres e homens na economia criativa, por domínio cultural, 2025',
						source: FONTE_RAIS,
						beforeLabel: 'Mulheres',
						afterLabel: 'Homens',
						sort: 'after',
						categoryLabel: 'Domínio cultural',
						formatValue: reaisMil(1),
						formatChange: reaisMilVariacao(1),
						formatTick: reaisMil(0)
					}
				}
			]
		},
		{
			numero: 4,
			pergunta: 'Quem emprega os trabalhadores formais da economia criativa?',
			resumo:
				'Embora a maioria dos estabelecimentos seja formada por micro e pequenas empresas, são as grandes empresas, apenas 1% dos estabelecimentos, que concentram a maior parte dos postos de trabalho e pagam os maiores salários. 97% dos trabalhadores formais do setor atuam em empresas, 2% em organizações sem fins lucrativos e 0,4% na administração pública.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'porte-empresas',
					grafico: 'TabelaBarras',
					formatoDados: '{ rows: { label, note?, values: [estabelecimentos %, trabalhadores %, renda em R$ mil] }[] }',
					props: {
						title: 'Poucas grandes empresas, a maior parte do emprego',
						subtitle: 'Estabelecimentos, trabalhadores e renda média da economia criativa por porte da empresa, 2025',
						source: FONTE_RAIS,
						columns: colunasPorte,
						rowLabel: 'Porte'
					},
					passos: [
						{
							texto:
								'Micro e pequenas empresas são **97,7%** dos estabelecimentos da economia criativa. Só as microempresas, com até 9 funcionários, são **85,3%**.'
						},
						{
							texto:
								'Mas as grandes empresas, apenas **1%** dos estabelecimentos, concentram **40,2%** dos trabalhadores.'
						},
						{
							texto:
								'E pagam mais: **R$ 7,7 mil** em média, **três vezes** a remuneração das microempresas.'
						},
						{
							texto:
								'Ainda assim, micro e pequenas empresas respondem juntas por **metade** dos postos de trabalho do setor. A estrutura acompanha a do conjunto da economia brasileira, também dominada por microempresas (83%), segundo o Cempre/IBGE.'
						}
					]
				}
			],
			painel: [
				{
					id: 'dominios',
					grafico: 'TabelaBarras',
					formatoDados: '{ rows: { label, values: [trabalhadores em mil, % dos trabalhadores, renda em R$ mil] }[] }',
					props: {
						title: 'Equipamentos e materiais de apoio emprega mais da metade',
						subtitle: 'Trabalhadores formais e renda média da economia criativa por domínio cultural, 2025',
						source: `${FONTE_RAIS} Renda deflacionada a preços de 2024.`,
						rowLabel: 'Domínio cultural',
						columns: [
							{ label: 'Trabalhadores', format: (v: number) => `${v.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} mil` },
							{ label: 'Participação', format: pctPontos(1) },
							{ label: 'Renda média', format: reaisMil(1) }
						]
					}
				}
			]
		}
	],
	destaque: {
		grafico: 'trabalhadores-setores',
		texto:
			'A economia criativa apresentou crescimento contínuo do emprego formal ao longo de todo o período analisado.',
		titulo: 'Em 2025, o total de vínculos formais na economia criativa foi 6,7 vezes maior que o da indústria extrativa',
		subtitulo: 'Número de trabalhadores formais na economia criativa e em outros setores, 2016–2025'
	},
	fechamento: {
		titulo: 'Agenda para o Plano Nacional de Cultura',
		paragrafos: [
			'Os dados deste eixo mostram uma economia criativa relevante para o país, mas marcada por informalidade elevada, desigualdades de renda e concentração territorial.',
			'Avançar nos objetivos do Plano Nacional de Cultura até 2036 exige, em primeiro lugar, ampliar a formalização e a proteção social dos trabalhadores da cultura, com atenção ao Norte, ao Nordeste e às formas de trabalho mais instáveis.',
			'É igualmente necessário enfrentar as diferenças de remuneração por sexo, cor ou raça e território, incorporando esses recortes às políticas de fomento e de qualificação, desconcentrar as oportunidades para além do eixo Sul-Sudeste e das metrópoles e fortalecer os micro e pequenos empreendimentos, que reúnem a maior parte dos estabelecimentos do setor.',
			'Para acompanhar esses avanços, é preciso consolidar a medição da economia criativa, com uma conta-satélite da cultura, o monitoramento periódico do trabalho e da renda e a produção de dados sobre as ocupações informais.'
		]
	},
	glossario: glossarioEixo6,
	pdf: 'https://drive.google.com/file/d/17Ywrq4QvgPumdQSKDIA1Maf3jCtp1uht/view',
	fontes:
		'RAIS e Caged (MTE); PNAD Contínua, SIIC, REGIC e CEMPRE (IBGE); Firjan (2025); Observatório Itaú Cultural (2023); Athias e Hallak Neto (2026).'
};
