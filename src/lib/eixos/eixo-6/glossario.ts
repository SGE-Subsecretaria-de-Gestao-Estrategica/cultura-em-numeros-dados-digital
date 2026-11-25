import type { TermoGlossario } from '../types.ts';

/**
 * Glossário do Eixo 6, a partir do texto da publicação (eixo6.pdf: boxes
 * metodológicos e notas de rodapé) e da documentação do repositório do eixo.
 *
 * Rascunho: as definições ainda passam pela revisão da equipe do eixo.
 */
export const glossarioEixo6: TermoGlossario[] = [
	{
		termo: 'Cadastro Central de Empresas',
		sigla: 'CEMPRE',
		definicao:
			'Cadastro do IBGE com as empresas e organizações formais do país. Serve de referência para comparar o porte dos estabelecimentos da economia criativa com o do conjunto da economia.'
	},
	{
		termo: 'Cadastro Geral de Empregados e Desempregados',
		sigla: 'Caged',
		definicao:
			'Registro administrativo do Ministério do Trabalho e Emprego com as admissões e os desligamentos mensais de trabalhadores contratados pela CLT, declarados pelos empregadores via eSocial. Mostra a movimentação do emprego formal mês a mês.'
	},
	{
		termo: 'Classificação Nacional de Atividades Econômicas',
		sigla: 'CNAE',
		definicao:
			'Classificação oficial que identifica a atividade econômica de cada empresa ou estabelecimento. A publicação delimita a economia criativa por um recorte de 72 atividades da CNAE.'
	},
	{
		termo: 'Consolidação das Leis do Trabalho',
		sigla: 'CLT',
		definicao:
			'Conjunto de normas que regula o emprego com carteira assinada no setor privado. O vínculo celetista garante direitos trabalhistas e previdenciários.'
	},
	{
		termo: 'Conta-satélite da cultura',
		definicao:
			'Extensão das contas nacionais que delimita as atividades culturais e mede o seu peso na economia (PIB ou VAB) de forma comparável no tempo e entre países. O Brasil ainda não tem uma conta-satélite da cultura consolidada.'
	},
	{
		termo: 'Domínios culturais',
		definicao:
			'Grupos em que a matriz do SIIC/IBGE organiza as atividades da economia criativa: Patrimônio natural e cultural; Apresentações artísticas e celebrações; Artes visuais e artesanato; Livro e imprensa; Mídias audiovisuais e interativas; Design e serviços criativos; Educação e capacitação; Esportes e recreação; e Equipamentos e materiais de apoio.'
	},
	{
		termo: 'Economia criativa',
		definicao:
			'Conjunto de atividades que envolvem a criação, a produção, a distribuição e o consumo de bens e serviços cujo principal valor está na criatividade e no conteúdo simbólico. Não há uma definição única. Nesta publicação, segue a matriz do SIIC/IBGE, alinhada às diretrizes da UNESCO, que inclui desde a produção cultural até a infraestrutura, os serviços de apoio e as cadeias produtivas associadas.'
	},
	{
		termo: 'Economia da cultura',
		definicao:
			'Recorte mais restrito que a economia criativa, concentrado nas atividades culturais. Exclui atividades consideradas periféricas, ambíguas ou de apoio, como tecnologia da informação, engenharia, construção e segmentos amplos de moda e gastronomia. É o recorte de Athias e Hallak Neto (2026), que estima 1,1% do PIB em 2023.'
	},
	{
		termo: 'Economia da Cultura e das Indústrias Criativas',
		sigla: 'Ecic',
		definicao:
			'Recorte usado pelo Observatório Itaú Cultural para medir o PIB do setor pela ótica da renda, com dados de 2012 a 2020. Inclui a informalidade, captada pela PNAD Contínua.'
	},
	{
		termo: 'Economia solidária',
		definicao:
			'Atividades econômicas organizadas de forma coletiva e autogestionária, como cooperativas, associações e grupos de produção, em que os próprios trabalhadores decidem e repartem os resultados. Faz parte do título do eixo, mas ainda não há dados sobre ela nesta edição.'
	},
	{
		termo: 'eSocial',
		definicao:
			'Sistema do governo federal em que os empregadores declaram as informações trabalhistas, previdenciárias e fiscais dos seus trabalhadores. Hoje alimenta a RAIS e o Caged.'
	},
	{
		termo: 'Federação das Indústrias do Estado do Rio de Janeiro',
		sigla: 'Firjan',
		definicao:
			'Entidade que acompanha a economia criativa no Brasil desde 2008, com a série histórica mais longa sobre o tema. Usa um recorte amplo, de 13 segmentos (incluindo tecnologia da informação, pesquisa e desenvolvimento e biotecnologia), e só o mercado formal, a partir da RAIS. Estima 3,6% do PIB em 2023.'
	},
	{
		termo: 'Hierarquia urbana',
		definicao:
			'Posição de cada município na rede urbana, segundo a REGIC. Do topo para a base: metrópoles (15), capitais regionais (97), centros sub-regionais (352), centros de zona (398) e centros locais (4.037), cuja influência se restringe, em geral, ao próprio território.'
	},
	{
		termo: 'Informalidade',
		definicao:
			'Trabalho sem vínculo formal: empregados sem carteira assinada, trabalhadores por conta própria e empregadores sem CNPJ, entre outros. A taxa de informalidade é a parcela dos ocupados nessa situação. Os informais ficam fora das bases administrativas, como a RAIS, e não há dados sobre a sua renda.'
	},
	{
		termo: 'Massa salarial real',
		definicao:
			'Soma das remunerações de todos os trabalhadores formais de um setor, corrigida pela inflação (IPCA). Cresce quando aumentam os empregos, os salários ou os dois.'
	},
	{
		termo: 'Natureza jurídica',
		definicao:
			'Tipo de organização do empregador: entidades empresariais, entidades sem fins lucrativos ou administração pública. Na economia criativa, 97% dos trabalhadores formais estão em entidades empresariais.'
	},
	{
		termo: 'Observatório Itaú Cultural',
		definicao:
			'Centro de estudos do Itaú Cultural que passou a medir a Economia da Cultura e das Indústrias Criativas (Ecic) em 2023, combinando RAIS, PNAD Contínua, pesquisas do IBGE, Ecad e Lei Rouanet. Estima 3,1% do PIB em 2020.'
	},
	{
		termo: 'Pesquisa Nacional por Amostra de Domicílios Contínua',
		sigla: 'PNAD Contínua',
		definicao:
			'Pesquisa amostral do IBGE feita nos domicílios. Mostra quantas pessoas trabalham, com emprego formal ou informal, e é a fonte das taxas de informalidade. Como conta as pessoas de forma diferente da RAIS, os números das duas fontes não coincidem.'
	},
	{
		termo: 'Pessoa com deficiência',
		sigla: 'PcD',
		definicao:
			'Trabalhador com impedimento de longo prazo de natureza física, mental, intelectual ou sensorial, conforme declarado pelo empregador na RAIS.'
	},
	{
		termo: 'População negra',
		definicao:
			'Conjunto das pessoas que se autodeclaram pretas ou pardas, conforme o quesito cor ou raça do IBGE e o Estatuto da Igualdade Racial (Lei nº 12.288/2010).'
	},
	{
		termo: 'Pontos percentuais',
		sigla: 'pp',
		definicao:
			'Diferença entre duas porcentagens. Uma informalidade de 44,6% contra uma média de 40,6% fica 4 pontos percentuais acima, e não 4%.'
	},
	{
		termo: 'Porte da empresa',
		definicao:
			'Classificação dos estabelecimentos pelo número de empregados: microempresa (até 9), pequena (de 10 a 49), média (de 50 a 99) e grande (100 ou mais).'
	},
	{
		termo: 'Produto Interno Bruto',
		sigla: 'PIB',
		definicao: 'Valor total dos bens e serviços finais produzidos em um território num período.'
	},
	{
		termo: 'Quebra da RAIS',
		definicao:
			'Ruptura na série histórica da RAIS causada pela migração para o eSocial, que gerou um aumento artificial de vínculos em 2022. A comparação com os anos anteriores é possível, mas pede cautela.'
	},
	{
		termo: 'Regiões de Influência das Cidades',
		sigla: 'REGIC',
		definicao:
			'Estudo do IBGE (edição de 2018) que classifica os municípios pela posição na rede urbana. Diferente do porte populacional, adota um critério funcional: a oferta de bens e serviços, as funções de gestão e a capacidade de atrair pessoas e atividades de outras localidades.'
	},
	{
		termo: 'Relação Anual de Informações Sociais',
		sigla: 'RAIS',
		definicao:
			'Registro administrativo anual do Ministério do Trabalho e Emprego com os vínculos formais de trabalho (celetistas, servidores estatutários e outros), a remuneração e o perfil dos trabalhadores, declarados pelos empregadores via eSocial. Abrange vínculos que não entram no Caged.'
	},
	{
		termo: 'Remuneração média',
		definicao:
			'Salário médio mensal dos vínculos formais, em reais. Nesta publicação, considera só os trabalhadores formais, porque não há informação sobre a renda dos informais.'
	},
	{
		termo: 'Sistema de Informações e Indicadores Culturais',
		sigla: 'SIIC/IBGE',
		definicao:
			'Publicação do IBGE com indicadores sobre o setor cultural. Sua matriz de atividades é a referência desta publicação para delimitar a economia criativa e estimar os trabalhadores formais e informais do setor.'
	},
	{
		termo: 'Trabalho intermitente',
		definicao:
			'Modalidade de trabalho formal criada pela Reforma Trabalhista de 2017. Garante carteira assinada e direitos, mas o trabalhador só é convocado, e pago, quando há demanda. Por isso, compartilha com a informalidade a instabilidade da jornada e da renda.'
	},
	{
		termo: 'Conferência das Nações Unidas sobre Comércio e Desenvolvimento',
		sigla: 'UNCTAD',
		definicao: 'Órgão da ONU que estima o peso da economia criativa no mundo: 3,1% do PIB mundial, segundo dados recentes.'
	},
	{
		termo: 'Valor Adicionado Bruto',
		sigla: 'VAB',
		definicao:
			'Riqueza efetivamente gerada pelas atividades econômicas, antes da inclusão dos impostos sobre produtos. É a medida usada por Athias e Hallak Neto (2026), com equivalência em relação ao PIB.'
	},
	{
		termo: 'Vínculo de trabalho',
		definicao:
			'Relação de emprego entre um trabalhador e um empregador. Uma mesma pessoa pode ter mais de um vínculo; por isso a RAIS conta vínculos (ou postos de trabalho), e não pessoas.'
	}
];
