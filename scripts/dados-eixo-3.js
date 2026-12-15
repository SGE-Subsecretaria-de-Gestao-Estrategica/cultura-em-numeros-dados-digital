/**
 * Gera os JSON dos gráficos do Eixo 3 a partir das tabelas dos gráficos do
 * repositório de dados (`cultura-em-numeros-eixo-3/analytics/reports/capitulo-3/graficos`).
 *
 * Uso:
 *   npm run dados:eixo-3
 *   npm run dados:eixo-3 -- /outro/caminho/para/graficos
 *
 * Sem argumento, procura o repositório de dados ao lado deste
 * (`../cultura-em-numeros-eixo-3`). As tabelas usam `;` como separador, ponto
 * decimal e proporções entre 0 e 1.
 *
 * Os gráficos de museus (Cadastro Nacional de Museus) ainda não têm tabela no
 * repositório: seus JSON seguem transcritos do arquivo diagramado e este
 * script não os toca.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tabelas = resolve(
	process.argv[2] ?? resolve(raiz, '../cultura-em-numeros-eixo-3/analytics/reports/capitulo-3/graficos')
);
const destino = resolve(raiz, 'static/data/eixo-3');

/** Lê um CSV das tabelas como lista de objetos, com os campos em texto. */
function ler(nome) {
	const caminho = resolve(tabelas, nome);
	let texto;
	try {
		texto = readFileSync(caminho, 'utf-8');
	} catch {
		throw new Error(`Tabela não encontrada: ${caminho}`);
	}
	const [cabecalho, ...linhas] = texto.replace(/^﻿/, '').trim().split(/\r?\n/);
	const campos = cabecalho.split(';');
	return linhas.map((linha) => {
		const valores = linha.split(';');
		return Object.fromEntries(campos.map((c, i) => [c, valores[i] ?? '']));
	});
}

/** Converte um campo numérico; falha se estiver vazio ou inválido. */
function num(valor, contexto) {
	const n = Number(valor);
	if (valor === '' || !Number.isFinite(n)) throw new Error(`Valor inválido (${contexto}): "${valor}"`);
	return n;
}

const arred = (v, casas) => Number(v.toFixed(casas));

/**
 * Grava o JSON de um gráfico. As props que não são dados (`breaks` dos mapas)
 * vêm do arquivo atual, para o script não mexer nas classes escolhidas.
 */
function gravar(id, nota, props) {
	const caminho = resolve(destino, `${id}.json`);
	let anterior = {};
	try {
		anterior = JSON.parse(readFileSync(caminho, 'utf-8')).props ?? {};
	} catch {
		// arquivo novo
	}
	const arquivo = { status: 'oficial', nota, props: { ...anterior, ...props } };
	writeFileSync(caminho, JSON.stringify(arquivo, null, 1) + '\n');
	console.log(`✓ ${id}.json`);
}

const barras = (linhas, rotulo, valor) =>
	linhas.map((r) => ({ label: rotulo(r), value: num(valor(r), `${rotulo(r)}`) }));

/** `Culturas de Matriz Africana` → `Culturas de matriz africana`. */
const frase = (t) => t.charAt(0) + t.slice(1).toLowerCase();

// 3.1 — mestras e mestres premiados por edital.
gravar(
	'mestres-editais',
	'Gráfico 3.1 do Eixo 3 (Rede de Mestres, MinC/SCDC).',
	{ data: barras(ler('grafico_3_1.csv'), (r) => r.edital, (r) => r.premiados) }
);

// 3.2 — valor do prêmio individual corrigido pelo IPCA até dez. 2025, em R$ mil.
gravar('mestres-premio', 'Gráfico 3.2 do Eixo 3 (Rede de Mestres; IPCA/IBGE): valor corrigido até dezembro de 2025, em R$ mil.', {
	data: ler('grafico_3_2.csv')
		.filter((r) => r.tipo_valor === 'real_dez2025')
		.map((r) => ({
			group: 'Valor corrigido',
			year: num(r.edital, '3.2 edital'),
			value: arred(num(r.valor_reais, `3.2 ${r.edital}`) / 1000, 1)
		}))
});

// 3.3 — premiados por 100 mil habitantes, recalculado com duas casas.
gravar('mestres-uf', 'Gráfico 3.3 do Eixo 3 (Rede de Mestres; Censo Demográfico 2022). Média nacional: 0,41.', {
	values: ler('grafico_3_3.csv').map((r) => ({
		uf: r.uf,
		value: arred((num(r.mestres_premiados, `3.3 ${r.uf}`) / num(r.populacao_censo_2022, `3.3 ${r.uf}`)) * 1e5, 2)
	}))
});

// 3.7 — projetos do INRC por ano de início, de 2000 em diante (anos sem
// projeto entram como zero). O projeto de 1976 fica fora da série.
{
	const porAno = new Map(ler('grafico_3_7.csv').map((r) => [num(r.ano_inicio, '3.7 ano'), num(r.projetos, '3.7')]));
	const ultimo = Math.max(...porAno.keys());
	const data = [];
	for (let ano = 2000; ano <= ultimo; ano++) data.push({ group: 'Projetos iniciados', year: ano, value: porAno.get(ano) ?? 0 });
	gravar('inrc-projetos', 'Gráfico 3.7 do Eixo 3 (Iphan, INRC). O projeto iniciado em 1976 fica fora da série.', { data });
}

// 3.12 — bens imateriais registrados por ano.
gravar('registros-ano', 'Gráfico 3.12 do Eixo 3 (Iphan, Bem Brasileiro); 2026 até outubro.', {
	data: ler('grafico_3_12.csv').map((r) => ({
		group: 'Bens registrados',
		year: num(r.ano_registro, '3.12 ano'),
		value: num(r.bens_registrados, `3.12 ${r.ano_registro}`)
	}))
});

// 3.14 — bens registrados com ocorrência em cada região (um bem pode ocorrer
// em mais de uma).
gravar('registros-regiao', 'Gráfico 3.14 do Eixo 3 (Iphan, Bem Brasileiro). Um bem pode ocorrer em mais de uma região.', {
	data: barras(
		ler('grafico_3_14.csv').filter((r) => r.abrangencia === 'Com ocorrência na região'),
		(r) => r.regiao,
		(r) => r.bens
	)
});

// 3.15 — ações de salvaguarda por tipologia, com nomes encurtados para caber
// ao lado das barras.
{
	const CURTOS = {
		'Produtos, eventos e serviços para a divulgação do bem registrado': 'Divulgação do bem registrado',
		'Cooperação institucional para a salvaguarda de bens registrados': 'Cooperação institucional',
		'Gestão participativa de planos e ações para bens registrados': 'Gestão participativa de planos e ações',
		'Produção de conhecimentos sobre o bem registrado': 'Produção de conhecimento',
		'Ações de transmissão de saberes': 'Transmissão de saberes',
		'Ações educativas sobre o bem registrado': 'Ações educativas',
		'Fomento a projetos e valorização de trajetórias de detentores': 'Fomento a projetos e trajetórias de detentores',
		'Espaços físicos de referência destinados à prática do bem cultural': 'Espaços físicos de referência',
		'Formação e assessoria para detentores sobre a Gestão Cultural': 'Formação em gestão cultural para detentores',
		'Implementação de iniciativas para ampliação de mercado e fortalecimento de cadeias produtivas':
			'Ampliação de mercado e cadeias produtivas',
		'Atenção e defesa de direitos culturais coletivos': 'Defesa de direitos culturais coletivos'
	};
	gravar('salvaguarda-tipologia', 'Gráfico 3.15 do Eixo 3 (Iphan, Bem Brasileiro).', {
		data: barras(ler('grafico_3_15.csv'), (r) => CURTOS[r.tipologia] ?? r.tipologia, (r) => r.acoes)
	});
}

// 3.17 — bens tombados por década de inscrição.
gravar('tombados-decada', 'Gráfico 3.17 do Eixo 3 (Iphan, processos de tombamento). Bens sem ano de inscrição ficam de fora.', {
	data: barras(ler('grafico_3_17.csv'), (r) => r.decada.replace('-', '–'), (r) => r.bens_tombados)
});

// 3.18 — bens tombados por UF.
gravar('tombados-uf', 'Gráfico 3.18 do Eixo 3 (Iphan, processos de tombamento; posição de maio de 2026).', {
	values: ler('grafico_3_18.csv').map((r) => ({ uf: r.uf, value: num(r.bens_tombados, `3.18 ${r.uf}`) }))
});

// 3.19 — bens tombados por classificação.
gravar('tombados-classificacao', 'Gráfico 3.19 do Eixo 3 (Iphan, processos de tombamento).', {
	data: barras(ler('grafico_3_19.csv'), (r) => r.classificacao, (r) => r.bens_tombados)
});

// 3.22 — falantes fluentes entre crianças (antes) e idosos (depois), em %, na
// ordem da tabela (da menor fluência das crianças à maior).
{
	const linguas = new Map();
	for (const r of ler('grafico_3_22.csv')) {
		const l = linguas.get(r.lingua) ?? { label: r.lingua };
		const v = arred(num(r.percentual_fluentes, `3.22 ${r.lingua}`) * 100, 1);
		if (r.faixa_etaria === 'Crianças') l.before = v;
		else if (r.faixa_etaria === 'Idosos') l.after = v;
		else throw new Error(`Faixa etária desconhecida em 3.22: "${r.faixa_etaria}"`);
		linguas.set(r.lingua, l);
	}
	gravar('linguas-fluencia', 'Gráfico 3.22 do Eixo 3 (Iphan, INDL): % de falantes fluentes entre crianças (antes) e idosos (depois).', {
		data: [...linguas.values()]
	});
}

// 3.32 — atuação e vínculos dos Pontos de Memória, em %.
gravar('pontos-memoria-atuacao', 'Gráfico 3.32 do Eixo 3 (Ibram, Cadastro de Pontos de Memória): % dos 528 pontos.', {
	data: barras(ler('grafico_3_32.csv'), (r) => r.caracteristica, (r) => arred(num(r.percentual, '3.32') * 100, 1))
});

// Cultura Viva — Pontos e Pontões por ação estruturante ligada ao patrimônio.
gravar(
	'pontos-acoes',
	'Cadastro Nacional de Pontos e Pontões de Cultura (MinC/SCDC), entre os 10.470 que informaram as ações; um ponto pode ter mais de uma.',
	{ data: barras(ler('grafico_cadastro_cultura_viva_acoes_estruturantes.csv'), (r) => frase(r.acao_estruturante), (r) => r.pontos) }
);

// Cultura Viva — territórios de atuação dos Pontos e Pontões.
gravar(
	'pontos-territorios',
	'Cadastro Nacional de Pontos e Pontões de Cultura (MinC/SCDC), entre os 8.025 com perfil atual; um ponto pode atuar em mais de um território.',
	{ data: barras(ler('grafico_cadastro_cultura_viva_territorios.csv'), (r) => r.territorio, (r) => r.organizacoes) }
);

// 3.9 — projetos do INRC por UF.
gravar('inrc-uf', 'Gráfico 3.9 do Eixo 3 (Iphan, INRC). Oito projetos sem informação de localização ficam de fora.', {
	values: ler('grafico_3_9.csv').map((r) => ({ uf: r.uf, value: num(r.projetos, `3.9 ${r.uf}`) }))
});

// Bens imateriais registrados por livro de registro.
gravar('registros-livro', 'Tabela de bens registrados por livro do Eixo 3 (Iphan, Bem Brasileiro).', {
	data: barras(ler('grafico_bens_registrados_livro.csv'), (r) => r.livro, (r) => r.bens_registrados)
});

// 3.21 — línguas por grau de vitalidade, do mais forte ao extinto (a ordem da
// escala, e não a do tamanho).
gravar('linguas-vitalidade', 'Gráfico 3.21 do Eixo 3 (Iphan, INDL): 22 línguas avaliadas.', {
	data: barras(
		[...ler('grafico_3_21.csv')].sort((a, b) => parseInt(b.grau) - parseInt(a.grau)),
		(r) => r.grau.replace(/^\d+\.\s*/, ''),
		(r) => r.linguas
	)
});

// 3.23 — instituições que promovem as línguas inventariadas, por tipo.
gravar('linguas-instituicoes', 'Gráfico 3.23 do Eixo 3 (Iphan, INDL). Três instituições sem tipo informado ficam de fora.', {
	data: barras(ler('grafico_3_23.csv'), (r) => r.tipo, (r) => r.instituicoes)
});

// 3.29 — Pontos de Memória por macrorregião.
gravar('pontos-memoria-regiao', 'Gráfico 3.29 do Eixo 3 (Ibram, Cadastro de Pontos de Memória).', {
	data: barras(ler('grafico_3_29.csv'), (r) => r.regiao, (r) => r.pontos_de_memoria)
});

// Cultura Viva — povos e comunidades tradicionais entre o público dos Pontos,
// em % dos 915 que informaram.
gravar(
	'pontos-publico-pct',
	'Cadastro Nacional de Pontos e Pontões de Cultura (MinC/SCDC): % dos 915 que declaram povos ou comunidades tradicionais entre os participantes; um ponto pode declarar mais de um.',
	{
		data: barras(
			ler('grafico_cadastro_cultura_viva_participacao_pct.csv'),
			(r) => (r.segmento.startsWith('Comunidades de terreiro') ? 'Terreiros e povos de matriz africana' : r.segmento),
			(r) => arred(num(r.percentual, `participação ${r.segmento}`) * 100, 1)
		)
	}
);
