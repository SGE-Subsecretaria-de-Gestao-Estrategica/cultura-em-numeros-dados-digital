import { eixo1Cores } from 'sniic-design-system';
import { bilhoes, pctPontos } from '../../format.ts';
import type { EixoConfig } from '../types.ts';
import { capaEixo1 } from './capa.ts';
import { glossarioEixo1 } from './glossario.ts';

const FONTE_SNC = 'Fonte: Plataforma do SNC (MinC).';

/** Ordem dos estágios de adesão no mapa: do menos ao mais institucionalizado. */
const ESTAGIOS_ADESAO = [
	{ label: 'Adesão sem CPF implementado', color: eixo1Cores.rampaAzul[3], stepLabel: 'Aderiram, mas sem o CPF da Cultura' },
	{ label: 'Adesão com CPF implementado', color: eixo1Cores.rampaRosa[3], stepLabel: 'Têm Conselho, Plano e Fundo' },
	{
		label: 'Adesão com CPF implementado e lei do sistema de cultura',
		color: eixo1Cores.rampaVermelha[2],
		stepLabel: 'Têm o CPF e a lei do sistema'
	}
];

/**
 * Eixo 1 — narrativa digital a partir da publicação Cultura em Números 2026.
 *
 * Os gráficos selecionados pelos redatores do eixo, e um arco: o financiamento
 * federal mudou de patamar e de forma, e os municípios passaram a investir
 * mais (cap. 1); a adesão ao Sistema Nacional de Cultura voltou a crescer
 * (cap. 2), mas poucos têm os componentes funcionando (cap. 3), e os conselhos
 * existem mais no papel que na prática, enquanto a participação social se
 * mobiliza por outras vias (cap. 4).
 */
export const eixo1: EixoConfig = {
	numero: 1,
	titulo: 'Gestão e Participação Social',
	pillarId: 1,
	capa: capaEixo1,
	abertura: [
		'O Sistema Nacional de Cultura (SNC) passou por mudanças profundas nos últimos anos. A Lei nº 14.835/2024 regulamentou seu funcionamento e a Política Nacional Aldir Blanc passou a garantir repasses anuais da União a estados e municípios. Com isso, o financiamento federal da cultura se tornou contínuo e descentralizado, e em agosto de 2026 todas as unidades da federação e cerca de 4 mil municípios integram o SNC.',
		'Esse novo cenário exige olhar além da adesão formal ao Sistema. É preciso acompanhar a capacidade institucional dos entes, a efetividade dos conselhos e da participação social, a presença das políticas em todo o território e a qualidade dos investimentos. Este eixo reúne os dados disponíveis para acompanhar essas dimensões.'
	],
	achadosSemForma: true,
	achados: [
		{
			titulo: 'O investimento federal em cultura alcançou um novo patamar',
			itens: [
				{ destaque: '**R$ 27,4 bilhões**', texto: 'investidos pela União entre 2023 e 2025, em valores nominais.' },
				{ destaque: '**R$ 12,6 bilhões** em 2023', texto: 'o maior valor da série histórica, em valores nominais.' },
				{ destaque: 'Cerca de **0,3%**', texto: 'do orçamento federal vai para a cultura, na maior parte da série.' }
			]
		},
		{
			titulo: 'Estados e municípios ampliaram o investimento com recursos próprios em cultura',
			itens: [
				{ destaque: '**R$ 7 bilhões**', texto: 'de recursos próprios investidos pelos estados em 2025, em valores nominais.' },
				{ destaque: '**R$ 16,7 bilhões**', texto: 'de recursos próprios investidos pelos municípios em 2025, em valores nominais.' },
				{
					destaque: '**39,5%** dos municípios',
					complemento: '(1.891)',
					texto: 'destinaram mais de 2% da Receita Corrente Líquida à cultura em 2025, contra 18,9% (924) em 2019.'
				}
			]
		},
		{
			titulo: 'O SNC está presente em todos os estados e DF e em 7 de cada 10 municípios',
			itens: [
				{ destaque: '**27** UFs e **3.945** municípios', texto: 'aderiram ao sistema.' },
				{ destaque: 'Mais de **1.200**', texto: 'novas adesões municipais desde 2021.' },
				{
					destaque: 'De **64,1%** a **96,9%**',
					texto: 'a adesão cresce com o porte: dos municípios de até 20 mil habitantes (2.477) aos de mais de 100 mil (308).'
				},
				{ destaque: 'No Sul, **83%**', texto: 'dos municípios aderiram ao SNC (989), a maior adesão relativa; no Norte, apenas 58,9% (265).' }
			]
		},
		{
			titulo: 'A implementação dos componentes ainda é desigual',
			itens: [
				{
					destaque: '**23%** dos aderentes',
					texto: 'têm Conselho, Plano e Fundo de Cultura implementados conjuntamente.'
				},
				{ destaque: 'O Plano de Cultura', texto: 'é o componente menos frequente: existe em 28,3% dos municípios aderentes.' },
				{ destaque: '**2.247** municípios', texto: 'têm Conselho de Cultura instituído por lei; 79,5% deles são paritários.' },
				{
					destaque: 'Mas só **12,1%**',
					texto: 'dos Conselhos de Cultura municipais se reuniram ao menos uma vez entre 2025 e 2026.'
				}
			]
		},
		{
			titulo: 'A participação social se ampliou e se fortaleceu',
			itens: [
				{ destaque: 'Mais de **104 mil** pessoas', texto: 'nas conferências municipais e estaduais de cultura de 2023 e 2024.' },
				{
					destaque: 'Mais de **4.200** pessoas',
					texto: 'participaram da 4ª Conferência Nacional de Cultura, como delegados, observadores ou convidados.'
				},
				{ destaque: '**57,2%**', texto: 'dos delegados da 4ª Conferência Nacional de Cultura eram pessoas negras.' },
				{
					destaque: '**71 mil** pessoas',
					texto: 'em 1.124 ações de mobilização dos Comitês de Cultura, em 374 municípios.'
				}
			]
		}
	],
	capitulos: [
		{
			numero: 1,
			pergunta: 'Qual o peso da cultura no orçamento da União, dos estados e dos municípios?',
			resumo:
				'Com a Lei Paulo Gustavo e a Política Nacional Aldir Blanc, o investimento federal mudou de patamar e de forma, e os municípios passaram a destinar uma fatia maior dos seus recursos à cultura.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'federal-fontes',
					grafico: 'BolhasMatriz',
					// 20 anos: no desktop, o gráfico precisa da largura extra.
					largo: true,
					// No celular, 20 colunas não cabem: os anos se somam de cinco em
					// cinco (2006–10… 2021–25), e a participação é refeita sobre a soma.
					agruparNoCelular: 5,
					propsCelular: {
						subtitle:
							'Investimento federal em cultura por fonte de recurso, em reais correntes, somado a cada cinco anos, e participação (%) de cada fonte no total, 2006–2025'
					},
					formatoDados:
						'{ columns: anos[], rows: { label, note?, group, values[], shares[] }[] }: values em bilhões de reais correntes, shares em % do total do ano',
					props: {
						title: 'Com a LPG e a PNAB, 2023 teve o maior investimento federal da série',
						subtitle:
							'Investimento federal em cultura por fonte de recurso: valores anuais em reais correntes e participação (%) de cada fonte no total do ano, 2006–2025',
						source:
							'Fonte: SIOP, SALIC e Ancine. Valores empenhados para o fomento direto e teto captado para o fomento indireto. Execução direta da União: MinC (2006–2018 e 2023–2025) e Cidadania/Turismo (2019–2022).',
						rowLabel: 'Fonte de recurso',
						formatValue: bilhoes(1),
						formatShare: pctPontos(0),
						labelPosition: 'below',
						omitZero: true,
						// Como no impresso: incentivos fiscais em azul, repasses e fundos
						// em rosa, execução direta em vermelho.
						coresDasLinhas: {
							'Lei Rouanet': eixo1Cores.sniic.azul,
							'Lei do Audiovisual': eixo1Cores.sniic.azul,
							'Fundo Setorial do Audiovisual': eixo1Cores.sniic.rosa,
							'Lei Paulo Gustavo (LPG)': eixo1Cores.sniic.rosa,
							'Política Nacional Aldir Blanc (PNAB)': eixo1Cores.sniic.rosa,
							'Lei Aldir Blanc (LAB)': eixo1Cores.sniic.rosa,
							'Execução direta da União': eixo1Cores.sniic.vermelho
						}
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Em 2006, o investimento federal em cultura somava **R$ 1,2 bilhão**. Na década de 2010, ficou entre **R$ 3 e 4 bilhões** por ano, em valores nominais.'
						},
						{
							etapa: 1,
							destaque: 'Lei Rouanet',
							texto:
								'Nesse período, o financiamento se apoiou na execução direta da União e nos incentivos fiscais. Em 2019, a Lei Rouanet somou **R$ 1,5 bilhão**, **42%** do total.'
						},
						{
							etapa: 1,
							destaque: 'Lei Aldir Blanc (LAB)',
							texto:
								'Em 2020, a Lei Aldir Blanc repassou **R$ 3 bilhões** a estados e municípios para socorrer o setor na pandemia: **52%** do investimento federal daquele ano.'
						},
						{
							etapa: 1,
							destaque: 'Lei Paulo Gustavo (LPG)',
							texto:
								'Em 2023, a Lei Paulo Gustavo (**R$ 3,9 bilhões**) e a PNAB (**R$ 3 bilhões**) levaram o investimento federal ao maior valor da série: **R$ 12,6 bilhões**. Entre 2023 e 2025, foram **R$ 27,4 bilhões**.'
						},
						{
							etapa: 1,
							destaque: 'Política Nacional Aldir Blanc (PNAB)',
							texto:
								'A PNAB garante repasses anuais: em 2025, foram **R$ 2,3 bilhões**, **26%** dos **R$ 8,6 bilhões** investidos pela União. A Lei Rouanet segue importante, mas os recursos passaram a se distribuir entre mais fontes, e o financiamento federal ficou mais diversificado.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Quanto isso pesa no orçamento?',
					paragrafos: [
						'Mesmo no novo patamar, a cultura ocupa uma parcela pequena da Receita Corrente Líquida da União: em torno de 0,3% na maior parte da série, com picos de 0,6% em 2020 e 0,5% em 2023.',
						'Os repasses federais vieram acompanhados de mais investimento dos estados. O investimento estadual em cultura mais que dobrou entre 2019 e 2025, e os recursos próprios cresceram junto: passaram de R$ 4,9 bilhões, em 2023, para R$ 7 bilhões, em 2025, em valores nominais, 85,1% do total investido pelos estados naquele ano.'
					],
					destaque: { valor: '0,3%', legenda: 'da Receita Corrente Líquida da União vai para a cultura, na maior parte da série' },
					semForma: true
				},
				{
					tipo: 'grafico',
					id: 'estados-rcl',
					grafico: 'BolhasMatriz',
					formatoDados:
						'{ columns: anos[], rows: { label: UF, note: região, values[] }[] }: gasto próprio em cultura, em % da RCL do estado',
					props: {
						title: 'O Norte tem os maiores percentuais, e o Nordeste foi a região que mais avançou',
						subtitle:
							'Participação da cultura no orçamento dos estados: gasto com recursos próprios, em % da Receita Corrente Líquida, por UF, 2019–2024',
						source:
							'Fonte: MSC/SICONFI e BB Ágil. Recursos próprios em valores nominais, sobre a RCL do mesmo ano. Estados sem gasto próprio registrado no ano aparecem com 0%.',
						rowLabel: 'UF',
						formatValue: pctPontos(1)
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Nos estados, a cultura também ocupa uma fatia pequena do orçamento: em 2024, só três UFs destinaram mais de **1%** da Receita Corrente Líquida à cultura com recursos próprios.'
						},
						{
							etapa: 1,
							destaque: 'AM',
							texto:
								'Entre as regiões, o Norte concentrou os maiores percentuais, puxado pelo Amazonas, que quase dobrou sua participação, de **1,1%**, em 2019, para **2,1%**, em 2024, e pelo Pará, que passou de **1%** entre 2021 e 2023.'
						},
						{
							etapa: 1,
							destaque: 'SE',
							texto:
								'O Nordeste foi a região que mais avançou: Sergipe saiu de **0,3%** para **1,5%**, o Maranhão de **0,1%** para **1%**, e o Ceará, sem gasto próprio registrado até 2021, chegou a **0,7%**. Ainda assim, muitos estados da região seguem abaixo de 0,5%.'
						},
						{
							etapa: 1,
							destaque: 'PR',
							texto:
								'O Sul tem os menores percentuais e pouca variação: Paraná, Rio Grande do Sul e Santa Catarina ficaram entre **0,1%** e **0,3%** durante praticamente toda a série.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'municipios-rcl',
					grafico: 'FaixasParticipacao',
					formatoDados:
						'{ data: { label, values: { ate05, de05a1, de1a2, mais2 } }[] }: número de municípios em cada faixa; o gráfico converte em participação',
					props: {
						title: 'Cada vez mais municípios destinam mais de 2% da receita à cultura',
						subtitle:
							'Municípios por faixa de destinação da Receita Corrente Líquida à cultura, em % dos municípios analisados, 2019–2025',
						source: 'Fonte: MSC/SICONFI.',
						keys: ['ate05', 'de05a1', 'de1a2', 'mais2'],
						labels: {
							ate05: 'Até 0,5% da RCL',
							de05a1: 'Entre 0,5% e 1%',
							de1a2: 'Entre 1% e 2%',
							mais2: 'Mais de 2% da RCL'
						},
						colors: [
							eixo1Cores.rampaRosa[3],
							eixo1Cores.rampaVermelha[3],
							eixo1Cores.rampaVermelha[2],
							eixo1Cores.rampaVermelha[1]
						],
						highlights: [
							{ year: 2021, value: '56,3%', title: 'destinavam até 0,5% da RCL', note: 'no auge da pandemia' },
							{ year: 2025, value: '39,5%', title: 'destinaram mais de 2% da RCL', note: '1.891 municípios' }
						],
						orientation: 'horizontal',
						plotHeight: 240
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Em 2019, a maior parte dos municípios estava na menor faixa, de até 0,5% da Receita Corrente Líquida, e a faixa acima de 2% era a menor de todas.'
						},
						{
							etapa: 1,
							destaque: 'ate05',
							texto:
								'Na pandemia, a menor faixa engordou: em 2021, **56,3%** dos municípios destinavam até 0,5% da RCL à cultura.'
						},
						{
							etapa: 2,
							destaque: 'mais2',
							texto:
								'A partir de 2022, o quadro se inverte. Em 2025, a menor faixa caiu para **20,4%**, e **39,5%** dos municípios, 1.891, destinaram mais de 2% da RCL à cultura, contra **18,9%** em 2019.'
						},
						{
							etapa: 2,
							destaque: 'mais2',
							texto:
								'A faixa acima de 2% cresceu em todas as regiões, em ritmos diferentes. Em 2025, chegou a **53%** dos municípios no Nordeste e **45%** no Sudeste. O Centro-Oeste quase triplicou a proporção, de **12%** para **35%**; o Norte foi de **14%** para **26%**, e o Sul, de **10%** para **17%**.'
						},
						{
							etapa: 2,
							texto:
								'Quem mais investe, proporcionalmente, são os pequenos: **44,9%** dos municípios de até 20 mil habitantes passaram de 2%, contra **9,3%** dos de grande porte. E os recursos próprios seguem a principal fonte, **94%** do investimento municipal em 2025.'
						}
					]
				}
			]
		},
		{
			numero: 2,
			pergunta: 'Quem aderiu ao Sistema Nacional de Cultura?',
			resumo:
				'Todos os estados e o DF e 71% dos municípios aderiram ao SNC. Depois de uma década de quase estagnação, as adesões voltaram a crescer com os novos repasses federais.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'adesoes-municipios',
					grafico: 'LinhasComparadas',
					formatoDados: '{ data: { group, year, value }[] }; grupos: Adesões acumuladas, Novas adesões no ano',
					props: {
						title: 'Mais de 1.200 adesões municipais desde 2021',
						subtitle: 'Adesões municipais ao Sistema Nacional de Cultura, acumuladas e novas no ano, 2012–2026',
						source: `${FONTE_SNC} Dados até agosto de 2026.`,
						featured: 'Adesões acumuladas',
						othersLabel: 'Novas adesões no ano',
						valueLabel: 'Municípios',
						formatValue: (v: number) => v.toLocaleString('pt-BR'),
						height: 340
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Em 2012, o SNC entrou na Constituição. Até 2014, quase **2 mil** municípios já tinham aderido ao sistema.'
						},
						{
							etapa: 1,
							texto:
								'A primeira onda foi a maior: **1.234** novas adesões só em 2013. Depois, o ritmo caiu ao longo da década, até apenas **20** em 2019.'
						},
						{
							etapa: 3,
							texto:
								'A retomada começa em 2021 e chega ao maior patamar recente em 2023, com **381** adesões, quando vieram os repasses da LAB, da LPG e da PNAB. Em agosto de 2026, eram **3.945** municípios, **71%** do total.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'adesao-porte',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % dos municípios de cada porte',
					props: {
						title: 'A adesão cresce com o porte do município',
						subtitle: 'Municípios que aderiram ao SNC, em % do total de cada porte populacional, agosto de 2026',
						source: FONTE_SNC,
						sort: 'none',
						formatValue: pctPontos(0),
						valueLabel: 'Municípios que aderiram (%)',
						categoryLabel: 'Porte populacional'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Quase todos os municípios com mais de 100 mil habitantes aderiram ao SNC: **97%**, 308 municípios.'
						},
						{
							etapa: 1,
							destaque: 'Pequeno porte I',
							texto:
								'Entre os de até 20 mil habitantes, são **64%**. A diferença, de **32,8 pontos**, sugere que os maiores têm mais capacidade institucional para entrar no sistema.'
						},
						{
							etapa: 1,
							texto:
								'Entre as regiões, o Sul lidera, com **83%** dos municípios no SNC, seguido do Nordeste, com **74%**. O Norte tem a menor adesão: **58,9%**.'
						}
					]
				}
			]
		},
		{
			numero: 3,
			pergunta: 'Os componentes do SNC saíram do papel?',
			resumo:
				'Aderir não é implementar: menos de um quarto dos municípios aderentes têm Conselho, Plano e Fundo de Cultura funcionando juntos. Nos estados, o quadro é mais avançado.',
			secoes: [
				{
					tipo: 'texto',
					titulo: 'O CPF da Cultura',
					paragrafos: [
						'Na adesão provisória ao SNC, são exigidos no mínimo três componentes, o CPF da Cultura: um Conselho de Política Cultural, para a participação e o controle social; um Plano de Cultura, com diretrizes e metas; e um Fundo de Cultura, para financiar as políticas. A adesão plena exige ainda a lei do sistema de cultura local e, para os estados, as Comissões Intergestores Bipartite (CIBs).',
						'Nos municípios, mais da metade (54%, ou 3.025) tem adesão sem o CPF da Cultura implementado. Entre os 3.945 aderentes, 57% têm Conselho, 55% têm Fundo e 51% têm a lei do sistema local, mas só 920, 23%, têm os três componentes juntos. O Plano é o mais raro: existe em 28% dos municípios aderentes.'
					],
					destaque: {
						valor: '15%',
						legenda: 'dos municípios chegaram ao estágio mais avançado: CPF implementado e lei do sistema local'
					}
				},
				{
					tipo: 'grafico',
					id: 'componentes-regiao',
					grafico: 'TabelaBarras',
					formatoDados: '{ rows: { label, note, values: [conselho %, fundo %, plano %, CPF completo %] }[] }, em % dos municípios da região',
					props: {
						title: 'O Sul lidera em todos os componentes do SNC',
						subtitle: 'Municípios com cada componente do Sistema Nacional de Cultura, em % do total de municípios da região, 2026',
						source: `${FONTE_SNC} Dados extraídos em setembro de 2026.`,
						rowLabel: 'Região',
						columns: [
							{ label: 'Conselho', format: pctPontos(1) },
							{ label: 'Fundo', format: pctPontos(1) },
							{ label: 'Plano', format: pctPontos(1) },
							{ label: 'CPF completo', format: pctPontos(1) }
						]
					},
					passos: [
						{
							etapa: 2,
							destaque: 'Brasil',
							texto:
								'No país, **40,3%** dos municípios têm Conselho de Cultura e **38,7%** têm Fundo. Considerando todos os municípios, e não só os aderentes, o Plano existe em **20,1%**.'
						},
						{
							etapa: 3,
							destaque: 'Sul',
							texto:
								'Só **16,5%** dos municípios brasileiros têm os três componentes, o CPF da Cultura completo. No Sul, são **42,7%**, mais de duas vezes e meia a média nacional.'
						},
						{
							etapa: 4,
							destaque: 'Norte',
							texto:
								'No Norte, só **27,1%** têm Conselho e **6,7%** têm Plano. O Nordeste tem o maior número de municípios com Conselho (680) e com Fundo (639), mas só **8,4%** reúnem os três componentes.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'componentes-ano',
					grafico: 'LinhasPaineis',
					formatoDados: '{ years[], panels: { label, note, values[] }[] }: componentes criados nos municípios em cada ano',
					props: {
						title: 'Mais da metade dos conselhos e fundos da década foi criada desde 2022',
						subtitle: 'Componentes do Sistema Nacional de Cultura criados nos municípios, por ano, 2015–2025',
						source: FONTE_SNC,
						panelLabel: 'Componente',
						valueLabel: 'Componentes criados',
						formatValue: (v: number) => v.toLocaleString('pt-BR'),
						panelHeight: 72
					},
					passos: [
						{
							etapa: 1,
							texto:
								'Até 2021, a criação de componentes andou devagar: menos de **140** conselhos e fundos por ano, e menos de **90** planos.'
						},
						{
							etapa: 1,
							destaque: 'Conselhos de Cultura',
							texto:
								'Com os repasses da LPG e da PNAB, o ritmo disparou. Em 2023, foram criados **345** conselhos e **366** fundos, os maiores números da série.'
						},
						{
							etapa: 2,
							destaque: 'Planos de Cultura',
							texto:
								'Os planos, que exigem mais tempo de elaboração, vieram um ano depois: **306** em 2024. Entre 2022 e 2025 surgiram **56%** dos conselhos, **58%** dos fundos e **62%** dos planos municipais registrados.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'E nos estados?',
					paragrafos: [
						'Todos os estados e o DF aderiram ao SNC, e 17 UFs, 63%, já têm o CPF da Cultura implementado, contra 16,5% dos municípios. Destas, 14, 52%, chegaram ao estágio mais avançado: CPF da Cultura e lei do sistema estadual. Nos municípios, só 15% chegaram lá.',
						'O Nordeste concentra esses estados: são sete. No Norte, só Rondônia; no Sudeste, só o Rio de Janeiro. Dez UFs, entre elas São Paulo, Minas Gerais e Rio Grande do Sul, ainda não têm o CPF da Cultura implementado.'
					],
					destaque: {
						valor: '52%',
						legenda: 'das UFs têm CPF da Cultura e lei do sistema estadual, contra 15% dos municípios'
					},
					semForma: true
				}
			],
			painel: [
				{
					id: 'adesao-uf',
					grafico: 'MapaHexagonalCategorico',
					formatoDados: '{ values: { uf, category }[] }, com uf em sigla e category entre as de `categories`',
					props: {
						title: 'O Nordeste concentra os estados no estágio mais avançado',
						subtitle: 'Situação da adesão dos estados e do Distrito Federal ao Sistema Nacional de Cultura, agosto de 2026',
						source: FONTE_SNC,
						categories: ESTAGIOS_ADESAO,
						categoryLabel: 'Situação da adesão',
						regionGap: 0.15
					}
				}
			]
		},
		{
			numero: 4,
			pergunta: 'Como a sociedade civil participa das políticas culturais?',
			resumo:
				'Os conselhos existem em 4 de cada 10 municípios, mas poucos se reúnem. As conferências de 2023 e 2024 reuniram mais de 104 mil pessoas, e as ações dos Comitês de Cultura, 71 mil.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'conselhos-paridade',
					grafico: 'FaixasParticipacao',
					formatoDados: '{ data: { label, values: { paritarios, naoParitarios } }[] }, em % dos conselhos',
					props: {
						title: 'Um em cada cinco conselhos municipais não é paritário',
						subtitle: 'Composição dos Conselhos de Cultura municipais quanto à paridade, em %, 2014–2026',
						source: 'Fonte: MUNIC/IBGE (2014–2021) e Plataforma do SNC (2026).',
						keys: ['paritarios', 'naoParitarios'],
						labels: { paritarios: 'Paritários', naoParitarios: 'Não paritários' },
						colors: [eixo1Cores.rampaVermelha[2], eixo1Cores.rampaAzul[2]],
						highlights: [{ year: 2026, value: '79,5%', title: 'dos conselhos são paritários', note: '1.787 de 2.247' }],
						orientation: 'horizontal',
						plotHeight: 260
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Em 2026, **2.247** municípios, 40,3% do total, tinham Conselho de Cultura instituído por lei. Um conselho é paritário quando metade ou mais dos membros vem da sociedade civil.'
						},
						{
							etapa: 1,
							destaque: 'naoParitarios',
							texto:
								'Ao longo dos anos, cerca de **um quarto** dos conselhos municipais foi constituído sem paridade, com mais representantes do poder público que da sociedade civil.'
						},
						{
							etapa: 2,
							destaque: 'paritarios',
							texto:
								'Em 2026, **79,5%** são paritários, **90,6%** são exclusivos de cultura e **59,5%** são deliberativos. Mas ter um conselho não garante que ele funcione: só **12,1%** se reuniram ao menos uma vez entre 2025 e 2026.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Conferências e Comitês de Cultura',
					paragrafos: [
						'As conferências municipais e estaduais de 2023 e 2024 reuniram mais de 104 mil pessoas, e 44% dos municípios (2.450) participaram, realizando conferências ou enviando delegados. Em quase todos os estados, a sociedade civil teve mais representantes que o poder público, numa razão média próxima de 2 para 1, chegando a 5 para 1 no Distrito Federal. Amazonas e Piauí foram as exceções.',
						'A 4ª Conferência Nacional de Cultura, em março de 2024, reuniu mais de 4.200 pessoas: 1.274 delegados, 1.109 convidados e 1.836 observadores. Entre os delegados, 57,2% se declararam pretos ou pardos, 6,4% indígenas e 6,2% eram pessoas com deficiência; o Nordeste enviou a maior delegação, 34% do total.',
						'Desde abril de 2024, as 1.124 ações de mobilização dos Comitês de Cultura, conduzidas por 66 organizações da sociedade civil, reuniram 71 mil pessoas em 374 municípios. O Sudeste e o Nordeste concentraram cerca de 65% do público. E 596 agentes territoriais atuam em todos os estados.'
					],
					destaque: { valor: '104 mil', legenda: 'pessoas nas conferências municipais e estaduais de cultura de 2023 e 2024' },
					semForma: true
				}
			],
			painel: [
				{
					id: 'agentes-territoriais',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, com label em sigla de UF e value em número de agentes',
					props: {
						title: '596 agentes territoriais de cultura em todos os estados',
						subtitle: 'Agentes territoriais de cultura do Programa Nacional dos Comitês de Cultura, por UF, julho de 2026',
						source: 'Fonte: Registros do PNCC (MinC), dados até julho de 2026.',
						sort: 'none',
						formatValue: (v: number) => v.toLocaleString('pt-BR'),
						valueLabel: 'Agentes territoriais',
						categoryLabel: 'UF'
					}
				}
			]
		}
	],
	destaque: {
		grafico: 'federal-fontes',
		texto:
			'Com a Lei Paulo Gustavo e a Política Nacional Aldir Blanc, o investimento federal em cultura chegou a **R$ 12,6 bilhões** em 2023, o maior valor da série, e passou a chegar a estados e municípios por repasses anuais.'
	},
	fechamento: {
		titulo: 'Agenda para o Plano Nacional de Cultura',
		paragrafos: [
			'Os dados deste eixo mostram que a consolidação da gestão pública da cultura depende não só de mais recursos, mas da capacidade dos entes de convertê-los em políticas contínuas e estruturas efetivas. A LAB, a LPG e a PNAB ampliaram e descentralizaram o financiamento, mas a longevidade das políticas também passa pelos orçamentos próprios e pela capacidade de planejamento de estados e municípios.',
			'No SNC, a expansão das adesões convive com desigualdades territoriais na implementação dos componentes e com espaços de participação que funcionam pouco. A institucionalização formal é necessária, mas não basta para formar sistemas locais que articulem financiamento, planejamento e participação.',
			'Para acompanhar esses avanços, é preciso superar a defasagem dos registros da Plataforma do SNC, cruzar a existência dos conselhos com dados de funcionamento, qualificar a leitura do gasto para saber quanto chega de fato ao fomento e produzir informações regulares sobre o perfil e a formação de gestores e conselheiros.'
		]
	},
	glossario: glossarioEixo1,
	pdf: 'https://drive.google.com/file/d/1GceRtl51R7R6DEIKB0YFU6XiDv4TeSKp/view',
	fontes:
		'SIOP, SALIC e Ancine; MSC/SICONFI (Tesouro Nacional) e BB Ágil; Plataforma do SNC (MinC); MUNIC (IBGE); Relatórios das Conferências de Cultura; Registros do PNCC (MinC).'
};
