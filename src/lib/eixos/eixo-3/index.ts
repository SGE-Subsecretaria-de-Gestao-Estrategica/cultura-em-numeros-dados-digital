import { pctPontos } from '../../format.ts';
import type { EixoConfig } from '../types.ts';
import { glossarioEixo3 } from './glossario.ts';

const FONTE_MESTRES = 'Fonte: MinC/SCDC, Rede de Mestres (2026).';
const FONTE_INRC = 'Fonte: Iphan, Inventário Nacional de Referências Culturais (2026).';
const FONTE_BEM = 'Fonte: Iphan, Bem Brasileiro (2026).';
const FONTE_TOMBO = 'Fonte: Iphan, Lista de bens tombados e processos de tombamento (maio de 2026).';
const FONTE_INDL = 'Fonte: Iphan, Inventário Nacional da Diversidade Linguística (2026).';
const FONTE_MUSEUS = 'Fonte: Ibram, Cadastro Nacional de Museus (2026).';
const FONTE_PONTOS = 'Fonte: MinC/SCDC, Cadastro Nacional de Pontos e Pontões de Cultura (2026).';
const FONTE_PONTOS_MEMORIA = 'Fonte: Ibram, Cadastro de Pontos de Memória (2026).';

const inteiro = (v: number) => v.toLocaleString('pt-BR');
const decimal = (casas: number) => (v: number) =>
	v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

/**
 * Eixo 3 — narrativa digital a partir da publicação Cultura em Números 2026
 * (arquivo diagramado eixo-03-single.af).
 *
 * As sete perguntas do impresso, um arco: o Estado reconhece cada vez mais
 * (mestres, inventários, registros), mas o reconhecimento raramente vira
 * proteção continuada (cap. 1 e 2); a proteção material é antiga e
 * concentrada (cap. 3); línguas e museus mostram o que está em risco e o que
 * se espalhou pelo país (cap. 4 e 5); e as comunidades cuidam da própria
 * memória, com os povos e comunidades tradicionais ganhando espaço (cap. 6 e 7).
 *
 * Os números vêm transcritos do arquivo diagramado (`transcrito-pdf`).
 */
export const eixo3: EixoConfig = {
	numero: 3,
	titulo: 'Patrimônio e Memória',
	pillarId: 3,
	abertura: [
		'O Eixo 3 do Plano Nacional de Cultura trata das políticas de patrimônio e memória: o reconhecimento de quem detém e transmite saberes, a proteção dos bens culturais e o apoio à memória construída pelas próprias comunidades.',
		'Este eixo reúne dados sobre seis frentes: as mestras e os mestres reconhecidos pelo Ministério da Cultura; os bens culturais inventariados, registrados e tombados pelo Instituto do Patrimônio Histórico e Artístico Nacional (Iphan); as línguas inventariadas; os museus e seus acervos; as iniciativas comunitárias de memória; e a presença de povos e comunidades tradicionais em cada uma dessas bases.'
	],
	achadosSemForma: true,
	achados: [
		{
			titulo: 'Os prêmios a mestres e mestras alcançam todas as regiões do país',
			itens: [
				{
					destaque: '**826** mestras e mestres',
					texto: 'premiados em oito editais do Ministério da Cultura, de 2007 a 2023, com maior peso do Nordeste (37%).'
				},
				{ destaque: '**94%**', texto: 'das pessoas premiadas (772 de 826) receberam o prêmio uma única vez.' },
				{ destaque: '**250** premiados em 2023', texto: 'o maior edital da série.' }
			]
		},
		{
			titulo: 'O registro de patrimônio imaterial voltou a crescer',
			itens: [
				{ destaque: '**68** bens registrados', texto: 'como Patrimônio Cultural do Brasil, de 2002 a 2026.' },
				{ destaque: '**16** registros desde 2024', texto: 'contra 5 entre 2019 e 2023.' }
			]
		},
		{
			titulo: 'O tombamento protege patrimônios em todo o país, mas se concentra no Sudeste',
			itens: [
				{ destaque: '**1.202** bens tombados', texto: 'pelo Iphan de 1938 a 2026, em 298 municípios das 27 unidades da federação.' },
				{ destaque: '**45,5%**', texto: 'dos bens tombados estão no Sudeste.' }
			]
		},
		{
			titulo: 'Parte das línguas inventariadas pode desaparecer',
			itens: [
				{ destaque: '**9** das 22 línguas avaliadas', texto: 'estão desaparecendo ou severamente ameaçadas, todas indígenas.' },
				{ destaque: 'Em **4** línguas indígenas', texto: 'nenhuma criança fala a língua com fluência.' }
			]
		},
		{
			titulo: 'Os museus estão em todo o país',
			itens: [
				{ destaque: '**4.158** museus', texto: 'no Cadastro Nacional de Museus, em 1.489 municípios das 27 unidades da federação.' },
				{
					destaque: '**1** em cada **3**',
					texto: 'museus que responderam se declara comunitário (722 de 2.300), e 502 fazem atividades para indígenas, quilombolas ou outras comunidades tradicionais.'
				}
			]
		},
		{
			titulo: 'Oito em cada dez Pontos e Pontões de Cultura atuam com patrimônio e memória',
			itens: [
				{
					destaque: '**8.350** Pontos e Pontões',
					texto: '79,8% dos que informaram ações estruturantes, atuam com patrimônio, memória ou povos e comunidades tradicionais.'
				},
				{
					destaque: '**528** Pontos de Memória',
					texto: 'cadastrados no Ibram, em todas as UFs; 92,8% guardam acervo e 96% promovem eventos abertos ao público.'
				}
			]
		},
		{
			titulo: 'Povos e comunidades tradicionais ganham espaço nas políticas de patrimônio',
			itens: [
				{ destaque: '**11,6%**', texto: 'dos pedidos de tombamento em andamento são desses povos (48 de 414).' },
				{
					destaque: '**2.389** Pontos de Cultura',
					texto: 'atuam em territórios quilombolas, indígenas ou de outros povos e comunidades tradicionais.'
				}
			]
		}
	],
	capitulos: [
		{
			numero: 1,
			pergunta: 'Quem são os mestres e mestras reconhecidos pelo Ministério da Cultura?',
			resumo:
				'O Ministério premiou 826 mestras e mestres em oito editais, entre 2007 e 2023, em todas as UFs. Como 94% foram premiados uma única vez, o prêmio funciona como reconhecimento, e não como proteção continuada.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'mestres-editais',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: label = ano do edital, value = pessoas premiadas',
					props: {
						title: 'Os editais de premiação ficaram maiores',
						subtitle: 'Mestras e mestres premiados pelo Ministério da Cultura, por edital, 2007–2023',
						source: `${FONTE_MESTRES} Não houve edital em 2010, 2013, 2016, 2020, 2021 e 2022.`,
						sort: 'none',
						formatValue: inteiro,
						valueLabel: 'Pessoas premiadas',
						categoryLabel: 'Edital'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Entre 2007 e 2023, **826** mestras e mestres foram premiados em **881** premiações, em oito editais. A série tem interrupções: não houve edital em 2010, 2013, 2016, 2020, 2021 e 2022.'
						},
						{
							etapa: 1,
							destaque: '2012',
							texto:
								'Os quatro primeiros editais, de 2007 a 2012, premiaram em média **85** pessoas. O de 2012 foi o maior deles, com **170**.'
						},
						{
							etapa: 1,
							destaque: '2023',
							texto:
								'Os quatro seguintes, de 2017 a 2023, premiaram em média **135**. Os de 2019 e 2023 reúnem **51,4%** das premiações, e o de 2023, com **250**, é o maior da série.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'O reconhecimento se converte em proteção?',
					paragrafos: [
						'O valor do prêmio individual triplicou em termos nominais, de R$ 10 mil em 2007 para R$ 30 mil em 2023. Corrigido pela inflação, o ganho foi bem menor: de R$ 27,1 mil para R$ 32,8 mil, alta de 21%.',
						'A recorrência se concentra no edital de 2023, que premiou de novo 22 mestres de 2019 e 12 de 2012. O prêmio funciona como reconhecimento pontual e não substitui um auxílio permanente, como o previsto no Projeto de Lei nº 1.176/2011.'
					],
					destaque: { valor: '94%', legenda: 'das mestras e mestres (772 de 826) foram premiados uma única vez' }
				},
				{
					tipo: 'grafico',
					id: 'mestres-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }: premiados por 100 mil habitantes',
					caberNaTela: true,
					props: {
						title: 'Roraima, Amapá e Alagoas lideram em relação à população',
						subtitle: 'Mestras e mestres premiados a cada 100 mil habitantes, por UF, 2007–2023',
						source: `${FONTE_MESTRES} IBGE, Censo Demográfico 2022.`,
						classLabels: ['Até 0,3', 'De 0,3 a 0,5', 'De 0,5 a 1', 'Mais de 1'],
						formatValue: decimal(2),
						valueLabel: 'Premiados por 100 mil hab.'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Há mestres e mestras premiados em todas as UFs. Por macrorregião, o Nordeste reúne **306** (37%), seguido do Sudeste (216), do Norte (128), do Sul (101) e do Centro-Oeste (75).'
						},
						{
							etapa: 1,
							texto:
								'Em relação à população, a ordem muda. Roraima, Amapá e Alagoas passam de **1** premiado por 100 mil habitantes; o Norte lidera entre as regiões, com **0,74**.'
						},
						{
							etapa: 1,
							destaque: 'Sudeste',
							texto:
								'Na ponta oposta, São Paulo (**0,19**) e Amazonas (**0,20**) ficam abaixo da metade da média nacional, de **0,41**. O Sudeste tem o menor índice entre as regiões, 0,25.'
						}
					]
				}
			],
			painel: [
				{
					id: 'mestres-premio',
					grafico: 'LinhasComparadas',
					formatoDados: '{ data: { group, year, value }[] }, em R$ mil corrigidos',
					props: {
						title: 'Corrigido pela inflação, o prêmio subiu 21%',
						subtitle: 'Valor do prêmio individual para mestras e mestres, em R$ mil corrigidos pelo IPCA até dez. 2025, 2007–2023',
						source: `${FONTE_MESTRES} IBGE, IPCA (2025).`,
						featured: 'Valor corrigido',
						valueLabel: 'Prêmio individual',
						formatValue: (v: number) => `R$ ${decimal(1)(v)} mil`,
						height: 300
					}
				}
			]
		},
		{
			numero: 2,
			pergunta: 'Como bens culturais são identificados e reconhecidos no Brasil?',
			resumo:
				'O Iphan combina o inventário, que identifica referências culturais, e o registro, que reconhece bens imateriais. Hoje são 232 projetos de inventário e 68 bens registrados como Patrimônio Cultural do Brasil.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'inrc-projetos',
					grafico: 'LinhasComparadas',
					formatoDados: '{ data: { group, year, value }[] }: projetos do INRC iniciados por ano',
					largo: true,
					props: {
						title: 'O inventário teve seu auge entre 2004 e 2010',
						subtitle: 'Projetos iniciados do Inventário Nacional de Referências Culturais, por ano, 2000–2026',
						source: FONTE_INRC,
						featured: 'Projetos iniciados',
						valueLabel: 'Projetos',
						formatValue: inteiro,
						height: 300
					},
					passos: [
						{
							etapa: 0,
							texto:
								'O Inventário Nacional de Referências Culturais tem **232** projetos cadastrados. O auge foi entre 2004 e 2010, quando começaram **119** projetos.'
						},
						{
							etapa: 3,
							texto:
								'Entre 2015 e 2022, só **11** foram iniciados. A retomada vem com o edital de 2023 do Programa Nacional do Patrimônio Imaterial: **43** projetos iniciados desde então ou cadastrados a partir de 2024.'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'Inventário, registro e tombamento',
					paragrafos: [
						'No Iphan, cada instrumento tem um papel: o inventário serve para conhecer, o registro reconhece os bens imateriais e o tombamento protege os bens materiais.',
						'O registro abre caminho para a salvaguarda, feita com os detentores, e deve ser revalidado a cada dez anos. Os registros caíram depois de 2018 (5 bens entre 2019 e 2023) e voltaram em 2024: são 16 até outubro de 2026, 7 deles em 2026.'
					],
					destaque: { valor: '68', legenda: 'bens registrados como Patrimônio Cultural do Brasil, de 2002 a 2026' }
				},
				{
					tipo: 'grafico',
					id: 'registros-regiao',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: bens registrados com ocorrência em cada região',
					props: {
						title: 'O Nordeste tem quase metade dos bens registrados',
						subtitle: 'Bens imateriais registrados com ocorrência em cada macrorregião, 2026',
						source: `${FONTE_BEM} Um bem pode ocorrer em mais de uma região.`,
						formatValue: inteiro,
						valueLabel: 'Bens registrados',
						categoryLabel: 'Macrorregião'
					},
					passos: [
						{
							etapa: 0,
							destaque: 'Nordeste',
							texto:
								'O Nordeste tem **31** bens registrados com ocorrência no seu território (45,6% do total), 20 deles exclusivos da região.'
						},
						{
							etapa: 1,
							texto:
								'Norte e Sudeste têm 22 cada, o Centro-Oeste 19 e o Sul 12. Como um bem pode ocorrer em mais de uma região, a soma passa de 68.'
						},
						{
							etapa: 1,
							texto:
								'Já foram revalidados **29** bens, 28 deles desde 2021. Mas 10 bens registrados até 2016 seguem com a revalidação vencida, entre eles o carimbó, os maracatus e a Tava dos Mbyá-Guarani.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'salvaguarda-tipologia',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: ações de salvaguarda por tipologia',
					props: {
						title: 'A salvaguarda forma e divulga, mas pouco mexe nas condições de vida',
						subtitle: 'Ações de salvaguarda dos bens imateriais registrados, por tipologia, 2002–2026',
						source: FONTE_BEM,
						formatValue: inteiro,
						valueLabel: 'Ações',
						categoryLabel: 'Tipologia',
						barHeight: 20
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Foram **1.622** ações de salvaguarda para os bens registrados entre 2002 e 2026, 130 delas ainda em andamento.'
						},
						{
							etapa: 1,
							destaque: 'Formação e mobilização de detentores e parceiros',
							texto:
								'A formação e a mobilização de detentores e parceiros é a tipologia mais comum: **52,8%** das ações, seguida da divulgação e da cooperação institucional.'
						},
						{
							etapa: 1,
							destaque: 'Condições materiais de produção e reprodução',
							texto:
								'As ações que mexem com as condições de vida dos detentores são raras: apoio às condições materiais de produção (**103** ações), ampliação de mercado (36) e defesa de direitos coletivos (31). E a roda de capoeira e o ofício dos mestres de capoeira somam sozinhos 30,6% das ações.'
						}
					]
				}
			],
			painel: [
				{
					id: 'registros-ano',
					grafico: 'LinhasComparadas',
					formatoDados: '{ data: { group, year, value }[] }: bens registrados por ano',
					props: {
						title: 'O registro voltou a crescer em 2024',
						subtitle: 'Bens imateriais registrados como Patrimônio Cultural do Brasil, por ano, 2002–2026',
						source: `${FONTE_BEM} 2026 até outubro.`,
						featured: 'Bens registrados',
						valueLabel: 'Bens',
						formatValue: inteiro,
						height: 300
					}
				}
			]
		},
		{
			numero: 3,
			pergunta: 'Como o patrimônio material é protegido no Brasil?',
			resumo:
				'Desde 1938, o Iphan tombou 1.202 bens, quase dois terços deles até 1969, e quase metade no Sudeste.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'tombados-decada',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: bens tombados por década de inscrição',
					props: {
						title: 'A maior parte dos tombamentos aconteceu nas primeiras décadas',
						subtitle: 'Bens tombados pelo Iphan por década de inscrição, 1938–2026',
						source: `${FONTE_TOMBO} 15 bens sem ano de inscrição ficam de fora.`,
						sort: 'none',
						formatValue: inteiro,
						valueLabel: 'Bens tombados',
						categoryLabel: 'Década'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'O Iphan tombou **1.202** bens entre 1938 e 2026, em 298 municípios das 27 UFs. Só em 1938 e 1939 foram **272**.'
						},
						{
							etapa: 1,
							destaque: '2010–19',
							texto:
								'Quase dois terços dos tombamentos vieram até 1969. A década de 2010 teve **166**, mas 63 deles vieram de um único processo, o dos bens da imigração em Santa Catarina, inscritos em 2015.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'tombados-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }: bens tombados por UF',
					caberNaTela: true,
					props: {
						title: 'Rio de Janeiro, Minas Gerais e Bahia somam metade dos tombamentos',
						subtitle: 'Bens tombados pelo Iphan, por UF, 1938–2026',
						source: FONTE_TOMBO,
						classLabels: ['Até 10', 'De 10 a 25', 'De 25 a 100', 'Mais de 100'],
						formatValue: inteiro,
						valueLabel: 'Bens tombados'
					},
					passos: [
						{
							etapa: 0,
							texto: 'Há bens tombados em todas as UFs, mas a distribuição é muito desigual.'
						},
						{
							etapa: 1,
							texto:
								'O Sudeste concentra **547** bens tombados (45,5%), e o Nordeste, **400** (33,3%). Rio de Janeiro (226), Minas Gerais (202) e Bahia (184) somam **50,9%** do total. No Norte, são só 41.'
						},
						{
							etapa: 1,
							texto:
								'Seis cidades reúnem 34,3% dos tombamentos: Rio de Janeiro (155), Salvador (101), Ouro Preto (47), Recife (45), São Paulo (33) e Cachoeira (31).'
						}
					]
				},
				{
					tipo: 'texto',
					titulo: 'O que são os bens tombados?',
					paragrafos: [
						'Edificações, com ou sem acervo, são 66,1% dos bens tombados, e 35,9% têm no nome igreja, capela, convento ou outra construção religiosa católica. Conjuntos arquitetônicos (96) e urbanos (61) vêm em seguida.',
						'Terreiros (13), sítios arqueológicos (8) e quilombos (1) são raros. Belas Artes e Histórico são os livros mais usados, e 39,4% dos bens estão inscritos em mais de um livro.'
					],
					destaque: { valor: '66,1%', legenda: 'dos bens tombados são edificações, com ou sem acervo' },
					semForma: true
				}
			],
			painel: [
				{
					id: 'tombados-classificacao',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: bens tombados por classificação',
					props: {
						title: 'Edificações dominam os bens tombados',
						subtitle: 'Bens tombados pelo Iphan, por classificação, 1938–2026',
						source: FONTE_TOMBO,
						formatValue: inteiro,
						valueLabel: 'Bens tombados',
						categoryLabel: 'Classificação',
						barHeight: 20
					}
				}
			]
		},
		{
			numero: 4,
			pergunta: 'Quais línguas o Brasil já inventariou?',
			resumo:
				'O Inventário Nacional da Diversidade Linguística tem formulário completo para 23 línguas, 19 delas indígenas. Das 22 avaliadas, 9 estão desaparecendo ou severamente ameaçadas, todas indígenas.',
			secoes: [
				{
					tipo: 'texto',
					titulo: 'As línguas do Brasil',
					paragrafos: [
						'O Brasil tem 295 línguas indígenas, com 475 mil falantes, e 135 mil pessoas com deficiência auditiva usam Libras. O Inventário Nacional da Diversidade Linguística reconhece as línguas faladas no país há pelo menos três gerações.',
						'A base pública reúne 23 línguas com os módulos preenchidos: 19 indígenas, uma afro-brasileira (Yorùbá), duas de imigração (Hunsrückisch e Talian) e a Libras. Só 7 foram formalmente incluídas no inventário, e 13 aguardam inclusão. O esforço se concentra em Rondônia, onde são faladas 13 delas.'
					],
					destaque: { valor: '9', legenda: 'das 22 línguas avaliadas estão desaparecendo ou severamente ameaçadas; juntas, somam 470 falantes' }
				},
				{
					tipo: 'grafico',
					id: 'linguas-fluencia',
					grafico: 'LinhasAntesDepois',
					formatoDados: '{ data: { label, before, after }[] }, em %: before = crianças, after = idosos',
					props: {
						title: 'Em quatro línguas, nenhuma criança é fluente',
						subtitle: 'Falantes fluentes entre crianças e idosos nas línguas indígenas inventariadas, em %, 2026',
						source: FONTE_INDL,
						beforeLabel: 'Crianças',
						afterLabel: 'Idosos',
						sort: 'none',
						categoryLabel: 'Língua',
						formatValue: pctPontos(0),
						formatChange: (v: number) => `${v >= 0 ? '+' : '−'}${inteiro(Math.abs(v))} p.p.`,
						formatTick: pctPontos(0),
						domain: [0, 100]
					},
					passos: [
						{
							etapa: 1,
							texto:
								'Na maior parte das línguas inventariadas, os idosos ainda falam com fluência. A diferença está nas crianças: quando elas deixam de aprender a língua, a perda passa a ser questão de tempo.'
						},
						{
							etapa: 2,
							destaque: 'Latundê',
							texto:
								'Em quatro línguas indígenas nenhuma criança é fluente: Kawahiba dos Karipuna, Latundê, Sakurabiat e Oro Win. Em 10 das 23 comunidades, o português já é a primeira língua aprendida.'
						},
						{
							etapa: 2,
							destaque: 'Kalapalo',
							texto:
								'Nas línguas do Xingu (Kuikuro, Kalapalo, Matipu e Nahukwa), no Paiter e no Karo, ao contrário, a fluência é alta em todas as idades.'
						}
					]
				}
			]
		},
		{
			numero: 5,
			pergunta: 'Quantos e quais são os museus do Brasil?',
			resumo:
				'O Cadastro Nacional de Museus reúne 4.158 museus em 1.489 municípios das 27 UFs. São Paulo tem o maior número, e o Sul, a maior proporção por habitante. Um em cada três museus que responderam se declara comunitário.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'museus-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }: museus por 100 mil habitantes',
					caberNaTela: true,
					props: {
						title: 'O Sul tem quase o dobro da média de museus por habitante',
						subtitle: 'Museus do Cadastro Nacional de Museus a cada 100 mil habitantes, por UF, 2026',
						source: `${FONTE_MUSEUS} IBGE, Censo Demográfico 2022.`,
						classLabels: ['Até 1', 'De 1 a 2', 'De 2 a 3', 'Mais de 3'],
						formatValue: decimal(1),
						valueLabel: 'Museus por 100 mil hab.'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'São **4.158** museus no cadastro, 3.774 deles abertos. São Paulo tem **702**, seguido de Minas Gerais (508) e Rio Grande do Sul (504). Roraima tem apenas 3.'
						},
						{
							etapa: 1,
							destaque: 'Sul',
							texto:
								'Em relação à população, o Sul se destaca, com **3,63** museus por 100 mil habitantes, quase o dobro da média nacional (**2,05**). O Rio Grande do Sul lidera, com 4,63.'
						},
						{
							etapa: 1,
							texto: 'Os menores índices estão em Roraima (**0,47**), no Pará (0,80) e no Maranhão (0,81).'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'museus-comunitarios',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % dos museus que responderam',
					props: {
						title: 'O Nordeste tem a maior proporção de museus comunitários',
						subtitle: 'Museus que se declaram de caráter comunitário, em % dos que responderam, por macrorregião, 2026',
						source: `${FONTE_MUSEUS} 1.858 museus (44,7%) não informaram.`,
						formatValue: pctPontos(1),
						valueLabel: 'Museus comunitários (%)',
						categoryLabel: 'Macrorregião'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'**722** museus se declaram comunitários: **31,4%** dos 2.300 que responderam. A lacuna é grande: 1.858 museus não informaram.'
						},
						{
							etapa: 1,
							destaque: 'Nordeste',
							texto:
								'O Nordeste tem a maior proporção, **38,2%**. Nas demais regiões, fica entre 28% e 31%. O caráter comunitário é mais comum entre museus de território e ecomuseus (63,9%), e quase dois terços dos comunitários têm a história como temática.'
						}
					]
				}
			],
			painel: [
				{
					id: 'museus-total-uf',
					grafico: 'MapaHexagonalClasses',
					formatoDados: '{ values: { uf, value }[], breaks }: número de museus',
					props: {
						title: 'São Paulo tem o maior número de museus',
						subtitle: 'Museus no Cadastro Nacional de Museus, por UF, 2026',
						source: FONTE_MUSEUS,
						classLabels: ['Até 50', 'De 50 a 100', 'De 100 a 300', 'Mais de 300'],
						formatValue: inteiro,
						valueLabel: 'Museus'
					}
				},
				{
					id: 'museus-tematica',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: museus por temática',
					props: {
						title: 'Quase metade dos museus são de história',
						subtitle: 'Museus do Cadastro Nacional de Museus, por temática principal, 2026',
						source: FONTE_MUSEUS,
						sort: 'none',
						formatValue: inteiro,
						valueLabel: 'Museus',
						categoryLabel: 'Temática'
					}
				}
			]
		},
		{
			numero: 6,
			pergunta: 'Como as comunidades cuidam da própria memória?',
			resumo:
				'Na Política Nacional de Cultura Viva, 8 em cada 10 Pontos e Pontões que informaram suas ações atuam com patrimônio, memória ou povos tradicionais. O Ibram tem 528 Pontos de Memória, presentes em todas as UFs.',
			secoes: [
				{
					tipo: 'grafico',
					id: 'pontos-acoes',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: Pontos e Pontões por ação estruturante',
					props: {
						title: 'Conhecimentos tradicionais e memória lideram as ações dos Pontos de Cultura',
						subtitle: 'Pontos e Pontões de Cultura por ação estruturante ligada ao patrimônio, à memória e aos povos tradicionais, 2026',
						source: `${FONTE_PONTOS} Entre os 10.470 que informaram as ações; um ponto pode ter mais de uma.`,
						formatValue: inteiro,
						valueLabel: 'Pontos e Pontões',
						categoryLabel: 'Ação estruturante'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'O cadastro da Cultura Viva reúne **17.365** pontos e pontões certificados. Dos 10.470 que informaram suas ações estruturantes, **8.350** (79,8%) atuam com patrimônio, memória ou povos e comunidades tradicionais.'
						},
						{
							etapa: 1,
							destaque: 'Conhecimentos tradicionais',
							texto:
								'Conhecimentos tradicionais (**5.386**) e memória e patrimônio cultural (**5.056**) são as ações mais citadas. Os pontos se concentram no Sudeste (40,8%) e no Nordeste (30,9%).'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'pontos-memoria-atuacao',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % dos 528 Pontos de Memória',
					props: {
						title: 'Os Pontos de Memória atuam em rede, mas pouco recebem do Ibram',
						subtitle: 'Atuação e vínculos dos Pontos de Memória, em % dos pontos, 2026',
						source: FONTE_PONTOS_MEMORIA,
						formatValue: pctPontos(0),
						valueLabel: 'Pontos de Memória (%)',
						categoryLabel: 'Atuação e vínculos',
						barHeight: 20
					},
					passos: [
						{
							etapa: 0,
							texto:
								'O Ibram tem **528** Pontos de Memória cadastrados, em todas as UFs: museus comunitários, ecomuseus e centros de memória de bairros, quilombos, terreiros e aldeias. Sudeste e Nordeste concentram 72,9% deles.'
						},
						{
							etapa: 1,
							destaque: 'Faz parte de alguma rede',
							texto:
								'Quase todos promovem eventos abertos ao público (**96%**), e **68%** fazem parte de alguma rede. Mais da metade participa ativamente de conselhos.'
						},
						{
							etapa: 1,
							destaque: 'Contemplado em edital do Ibram',
							texto:
								'Mas só **1 em cada 10** já foi contemplado em edital do próprio Ibram, e 27% tiveram o acervo inventariado, embora 93% guardem acervo.'
						}
					]
				}
			]
		},
		{
			numero: 7,
			pergunta: 'Como estão os povos e comunidades tradicionais nas políticas de patrimônio?',
			resumo:
				'Eles ganharam espaço nos inventários recentes e nos pedidos de tombamento, mas a presença é desigual: 8 bens registrados de povos indígenas e 2 de quilombolas, 15 dos 1.202 bens tombados e nenhuma língua quilombola inventariada.',
			secoes: [
				{
					tipo: 'texto',
					titulo: 'Presença desigual nos instrumentos',
					paragrafos: [
						'47% dos projetos do INRC iniciados desde 2023 tratam de povos e comunidades tradicionais. No registro, são 8 bens de povos indígenas e 2 de quilombolas; no tombamento, 15 dos 1.202 bens tombados (1,2%), entre eles 13 terreiros e 2 bens quilombolas.',
						'Entre os pedidos de tombamento em andamento, a participação é maior: 48 de 414 (11,6%). Nenhum bem de povos indígenas aparece como tombado, e nenhuma língua ou falar quilombola foi inventariado.'
					],
					destaque: { valor: '11,6%', legenda: 'dos pedidos de tombamento em andamento são de povos e comunidades tradicionais' }
				},
				{
					tipo: 'grafico',
					id: 'pontos-territorios',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }: Pontos e Pontões por território de atuação',
					props: {
						title: 'Um em cada três Pontos de Cultura tem ligação com povos tradicionais',
						subtitle: 'Pontos e Pontões de Cultura por território de atuação, 2026',
						source: `${FONTE_PONTOS} Entre os 8.025 com perfil atual; um ponto pode atuar em mais de um território.`,
						formatValue: inteiro,
						valueLabel: 'Pontos e Pontões',
						categoryLabel: 'Território'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'Nas políticas de base comunitária a presença é maior: **2.590** Pontos e Pontões (32,3% dos que preencheram o perfil atual) se declaram parte de um povo tradicional, têm esses povos nas suas ações ou atuam nos seus territórios.'
						},
						{
							etapa: 1,
							destaque: 'Territórios quilombolas',
							texto:
								'A ligação mais comum é pelo território: **994** pontos atuam em territórios quilombolas, **681** em territórios indígenas e 1.826 em territórios de outros povos e comunidades tradicionais.'
						}
					]
				},
				{
					tipo: 'grafico',
					id: 'museus-pct-regiao',
					grafico: 'BarrasRanking',
					formatoDados: '{ data: { label, value }[] }, em % dos museus que informaram o público',
					props: {
						title: 'No Norte, um em cada quatro museus faz atividades para povos tradicionais',
						subtitle: 'Museus com atividades para povos e comunidades tradicionais, em % dos que informaram o público, por macrorregião, 2026',
						source: FONTE_MUSEUS,
						formatValue: pctPontos(1),
						valueLabel: 'Museus (%)',
						categoryLabel: 'Macrorregião'
					},
					passos: [
						{
							etapa: 0,
							texto:
								'**502** museus (12,1% dos 4.158) fazem atividades educativas e culturais para indígenas, quilombolas ou outras comunidades tradicionais. Entre os que informaram o público, são **15,6%**.'
						},
						{
							etapa: 1,
							destaque: 'Norte',
							texto:
								'O Norte lidera, com **24,1%**, seguido do Nordeste (21,0%). Em números absolutos, o Sudeste tem mais museus nessa situação (181). Mas só 94 museus têm um povo ou comunidade tradicional no nome.'
						}
					]
				}
			]
		}
	],
	destaque: {
		grafico: 'linguas-fluencia',
		texto:
			'Em quatro línguas indígenas inventariadas, **nenhuma criança** é fluente. Das 22 línguas avaliadas, **9** estão desaparecendo ou severamente ameaçadas, todas indígenas.'
	},
	fechamento: {
		titulo: 'Agenda para o Plano Nacional de Cultura',
		paragrafos: [
			'Os dados deste eixo mostram que o Estado brasileiro dispõe de um conjunto amplo de instrumentos de reconhecimento do patrimônio cultural, do tombamento, em uso desde 1938, ao registro de bens imateriais, aos inventários de referências culturais e de línguas e ao apoio a iniciativas comunitárias de memória.',
			'Nos últimos anos, esse reconhecimento voltou a crescer, mas nem sempre se traduz em proteção continuada: a maioria dos mestres foi premiada uma única vez, as ações de salvaguarda concentram-se em poucos bens, e os registros recentes ainda não têm planos publicados. Os povos e comunidades tradicionais ganharam espaço nos inventários e nos pedidos de tombamento, mas seguem pouco presentes entre os bens tombados e as línguas inventariadas.',
			'É preciso construir indicadores do que acontece depois do reconhecimento (a salvaguarda, a continuidade do apoio aos mestres, a conservação dos bens tombados, a transmissão das línguas), integrar os dados de estados e municípios e criar campos padronizados para identificar povos e comunidades tradicionais em todas as bases.'
		]
	},
	glossario: glossarioEixo3,
	fontes:
		'Rede de Mestres e Cadastro Nacional de Pontos e Pontões de Cultura (MinC/SCDC); INRC, Bem Brasileiro, processos de tombamento e INDL (Iphan); Cadastro Nacional de Museus e Cadastro de Pontos de Memória (Ibram); Censo Demográfico 2022 (IBGE); Fundação Cultural Palmares; Incra.'
};
