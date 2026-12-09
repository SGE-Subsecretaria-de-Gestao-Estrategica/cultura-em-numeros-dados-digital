import { eixo1Cores } from 'sniic-design-system';
import { bilhoes, pctPontos } from '../../format.ts';
import type { EixoConfig } from '../types.ts';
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
 * Seis gráficos, todos de formas que o PDF usa, e um arco: o financiamento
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
			titulo: 'Estados e municípios ampliaram o investimento em cultura',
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
					grafico: 'FitasRanqueadas',
					// 23 anos: no desktop, o gráfico precisa da largura extra.
					largo: true,
					// No celular, 23 colunas não comportam um total em cada uma.
					valoresSoNoDestaque: true,
					// E os anos se embaralham no eixo: lá, somados de três em três
					// (2003–04, 05–07… 23–25), o que deixa 2023–2025 numa coluna só.
					agruparNoCelular: 3,
					propsCelular: {
						subtitle:
							'Investimento federal em cultura por fonte de recurso, em reais correntes, somado a cada três anos, 2003–2025'
					},
					formatoDados:
						'{ data: { label, values: { execucao, rouanet, audiovisual, fsa, lab, lpg, pnab } }[] }, em bilhões de reais correntes',
					props: {
						title: 'Com a LPG e a PNAB, 2023 teve o maior investimento federal da série',
						subtitle: 'Investimento federal em cultura por fonte de recurso, em reais correntes, 2003–2025',
						source:
							'Fonte: SIOP, SALIC e Ancine. Valores empenhados para financiamento direto e teto captado para financiamento indireto. Execução direta da União: MinC (2003–2018 e 2023–2025) e Cidadania/Turismo (2019–2022).',
						keys: ['execucao', 'pnab', 'lpg', 'lab', 'rouanet', 'audiovisual', 'fsa'],
						labels: {
							execucao: 'Execução direta da União',
							pnab: 'Política Nacional Aldir Blanc (PNAB)',
							lpg: 'Lei Paulo Gustavo (LPG)',
							lab: 'Lei Aldir Blanc (LAB)',
							rouanet: 'Lei Rouanet',
							audiovisual: 'Lei do Audiovisual',
							fsa: 'Fundo Setorial do Audiovisual'
						},
						colors: [
							eixo1Cores.rampaRosa[3],
							eixo1Cores.rampaAzul[2],
							eixo1Cores.rampaAzul[3],
							eixo1Cores.rampaAzul[1],
							eixo1Cores.rampaVermelha[2],
							eixo1Cores.rampaVermelha[3],
							eixo1Cores.rampaVermelha[1]
						],
						formatValue: bilhoes(1),
						valueLabels: 'ends',
						plotHeight: 300
					},
					passos: [
						{
							etapa: 0,
							valores: ['2003'],
							texto:
								'Em duas décadas, o investimento federal em cultura passou de **R$ 275 milhões**, em 2003, para algo entre **R$ 3 e 4 bilhões** por ano na década de 2010, em valores nominais.'
						},
						{
							etapa: 0,
							destaque: 'rouanet',
							valores: ['2019'],
							texto:
								'Nesse período, o financiamento se apoiou na execução direta da União e nos incentivos fiscais. Em 2019, a Lei Rouanet sozinha somou **R$ 1,5 bilhão**, **42%** do total.'
						},
						{
							etapa: 0,
							destaque: 'lab',
							valores: ['2020'],
							texto:
								'Em 2020, a Lei Aldir Blanc repassou **R$ 3 bilhões** a estados e municípios para socorrer o setor na pandemia.'
						},
						{
							etapa: 1,
							destaque: 'lpg',
							valores: ['2023'],
							texto:
								'Em 2023, a Lei Paulo Gustavo (**R$ 3,9 bilhões**) e a PNAB (**R$ 3 bilhões**) levaram o investimento federal ao maior valor da série: **R$ 12,6 bilhões**. Entre 2023 e 2025, foram **R$ 27,4 bilhões**.'
						},
						{
							etapa: 1,
							destaque: 'pnab',
							valores: ['2025'],
							texto:
								'A PNAB garante repasses anuais: em 2025, foram **R$ 2,3 bilhões**, **26%** do total. Os recursos passaram a se distribuir entre mais fontes, e o financiamento federal ficou mais diversificado.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Quanto isso pesa no orçamento?',
					paragrafos: [
						'Mesmo no novo patamar, a cultura ocupa uma parcela pequena da Receita Corrente Líquida da União: em torno de 0,3% na maior parte da série, com picos de 0,6% em 2020 e 0,5% em 2023.',
						'Os repasses também ampliaram o investimento dos estados, e seus recursos próprios cresceram junto: passaram de R$ 4,9 bilhões, em 2023, para R$ 7 bilhões, em 2025, em valores nominais.'
					],
					destaque: { valor: '0,36%', legenda: 'da Receita Corrente Líquida da União foi para a cultura em 2025' },
					semForma: true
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
								'A partir de 2022, o quadro se inverte. Em 2025, **39,5%** dos municípios, 1.891, destinaram mais de 2% da RCL à cultura, contra **18,9%** em 2019.'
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
						'Para aderir ao SNC, o ente precisa de três componentes, o CPF da Cultura: um Conselho de Política Cultural, para a participação e o controle social; um Plano de Cultura, com diretrizes e metas; e um Fundo de Cultura, para financiar as políticas. A adesão plena exige ainda a lei do sistema de cultura local.',
						'Nos municípios, mais da metade (54%, ou 3.025) tem adesão sem o CPF da Cultura implementado. O Plano é o componente mais raro: existe em 28% dos municípios aderentes.'
					],
					destaque: {
						valor: '15%',
						legenda: 'dos municípios chegaram ao estágio mais avançado: CPF implementado e lei do sistema local'
					}
				},
				{
					tipo: 'grafico',
					id: 'adesao-uf',
					grafico: 'MapaHexagonalCategorico',
					formatoDados: '{ values: { uf, category }[] }, com uf em sigla e category entre as de `categories`',
					caberNaTela: true,
					props: {
						title: 'O Nordeste concentra os estados no estágio mais avançado',
						subtitle: 'Situação da adesão dos estados e do Distrito Federal ao Sistema Nacional de Cultura, agosto de 2026',
						source: FONTE_SNC,
						categories: ESTAGIOS_ADESAO,
						categoryLabel: 'Situação da adesão',
						regionGap: 0.15
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Todos os estados e o DF aderiram ao SNC. Dez deles, porém, ainda não têm o CPF da Cultura implementado, entre eles **São Paulo**, **Minas Gerais** e **Rio Grande do Sul**.'
						},
						{
							etapa: 1,
							texto: 'Piauí, Goiás e Espírito Santo têm Conselho, Plano e Fundo, mas ainda não a lei estadual do sistema.'
						},
						{
							etapa: 2,
							texto:
								'**14** UFs, **52%**, chegaram ao estágio mais avançado. É bem mais que nos municípios, onde só 15% chegaram lá.'
						},
						{
							etapa: 2,
							destaque: 'Nordeste',
							texto:
								'O Nordeste concentra esses estados: são **sete**. No Norte, só Rondônia; no Sudeste, só o Rio de Janeiro.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Nos municípios, o Sul na frente',
					paragrafos: [
						'A implementação varia muito entre as regiões. No Sul, 62% dos municípios têm Conselho, 59,9% têm Fundo e 51,4% têm Plano de Cultura. No Norte, são 27,1%, 27,3% e 6,7%.',
						'O Nordeste tem o maior número de municípios com Conselho (680) e com Fundo (639), mas só 8,4% reúnem os três componentes. E a maior parte das estruturas é recente: entre 2022 e 2025 foram criados 56% dos conselhos, 58% dos fundos e 62% dos planos municipais registrados, no ciclo da LPG e da PNAB.'
					],
					destaque: {
						valor: '42,7%',
						legenda: 'dos municípios do Sul têm o CPF da Cultura completo, mais de duas vezes e meia a média nacional (16,5%)'
					},
					semForma: true
				}
			],
			painel: [
				{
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
								'Em 2026, **79,5%** são paritários. Mas ter um conselho não garante que ele funcione: só **12,1%** se reuniram ao menos uma vez entre 2025 e 2026.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Conferências e Comitês de Cultura',
					paragrafos: [
						'As conferências municipais e estaduais de 2023 e 2024 reuniram mais de 104 mil pessoas, e 44% dos municípios participaram, realizando conferências ou enviando delegados. Em quase todos os estados, a sociedade civil teve mais representantes que o poder público, numa razão média próxima de 2 para 1.',
						'Na 4ª Conferência Nacional de Cultura, em 2024, 57,2% dos delegados se declararam pretos ou pardos. E, desde 2024, as ações dos Comitês de Cultura mobilizaram 71 mil pessoas em 374 municípios, com 596 agentes territoriais em todos os estados.'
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
	fontes:
		'SIOP, SALIC e Ancine; MSC/SICONFI (Tesouro Nacional); Plataforma do SNC (MinC); MUNIC (IBGE); Relatórios das Conferências de Cultura; Registros do PNCC (MinC).'
};
