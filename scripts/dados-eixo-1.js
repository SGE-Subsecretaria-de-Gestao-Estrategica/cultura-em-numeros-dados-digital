/**
 * Gera os JSON dos gráficos de orçamento do Eixo 1 a partir do repositório de
 * dados (`cultura-em-numeros-eixo-1`).
 *
 * Uso:
 *   npm run dados:eixo-1
 *   npm run dados:eixo-1 -- /outro/caminho/para/cultura-em-numeros-eixo-1
 *
 * Sem argumento, procura o repositório de dados ao lado deste
 * (`../cultura-em-numeros-eixo-1`). Os gráficos do Sistema Nacional de Cultura
 * (adesão e conselhos) não têm tabela no repositório: seus JSON foram
 * transcritos do PDF e não são tocados aqui.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { eixo1Cores } from 'sniic-design-system';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repositorio = resolve(process.argv[2] ?? resolve(raiz, '../cultura-em-numeros-eixo-1'));
const destino = resolve(raiz, 'static/data/eixo-1');

function lerTexto(caminho) {
	try {
		return readFileSync(caminho, 'utf-8').replace(/^﻿/, '');
	} catch {
		throw new Error(`Arquivo não encontrado: ${caminho}`);
	}
}

/**
 * Acha um arquivo pelo começo do nome: os nomes das tabelas municipais têm
 * acentos, que o macOS pode guardar decompostos.
 */
function acharArquivo(pasta, prefixo) {
	const nome = readdirSync(pasta).find((n) => n.startsWith(prefixo));
	if (!nome) throw new Error(`Nenhum arquivo ${prefixo}* em ${pasta}`);
	return resolve(pasta, nome);
}

/** CSV com `;` e campos entre aspas, como os que o R exporta. */
function lerCsv(caminho) {
	const [cabecalho, ...linhas] = lerTexto(caminho).trim().split(/\r?\n/);
	const campos = (linha) => linha.split(';').map((c) => c.replace(/^"|"$/g, ''));
	const nomes = campos(cabecalho);
	return linhas.map((linha) => {
		const valores = campos(linha);
		return Object.fromEntries(nomes.map((c, i) => [c, valores[i] ?? '']));
	});
}

/** Converte um campo numérico; falha se estiver vazio ou inválido. */
function num(valor, contexto) {
	const n = Number(valor);
	if (valor === '' || valor === undefined || !Number.isFinite(n))
		throw new Error(`Valor inválido (${contexto}): "${valor}"`);
	return n;
}

const arred = (v, casas) => Number(v.toFixed(casas));

function gravar(id, nota, props) {
	const arquivo = { status: 'oficial', nota, props };
	writeFileSync(resolve(destino, `${id}.json`), JSON.stringify(arquivo, null, 1) + '\n');
	console.log(`✓ ${id}.json`);
}

// Investimento federal por fonte, em valores nominais, como a matriz de
// bolhas do impresso: uma linha por fonte, uma coluna por ano de 2006 a 2025,
// com a participação de cada fonte no total do ano. A execução direta da
// União junta o MinC e, em 2019–2022, Cidadania/Turismo; Lei do Audiovisual é
// o incentivo da Ancine.
{
	const federal = JSON.parse(lerTexto(resolve(repositorio, 'data-vis/src/data/federal-por-fonte.json')));
	const INICIO = 2006;
	const indireto = 'Fomento indireto · teto captado';
	const direto = 'Fomento direto · valores empenhados';
	const FONTES = [
		{ label: 'Lei Rouanet', group: indireto, color: eixo1Cores.sniic.azul, colunas: ['Lei Rouanet'] },
		{ label: 'Lei do Audiovisual', group: indireto, color: eixo1Cores.sniic.azul, colunas: ['Incentivo (ANCINE)'] },
		{ label: 'Fundo Setorial do Audiovisual', group: direto, color: eixo1Cores.sniic.rosa, colunas: ['FSA (UO 74912)'] },
		{ label: 'Lei Paulo Gustavo (LPG)', group: direto, color: eixo1Cores.sniic.rosa, colunas: ['Lei Paulo Gustavo'] },
		{
			label: 'Política Nacional Aldir Blanc (PNAB)',
			group: direto,
			color: eixo1Cores.sniic.rosa,
			colunas: ['PNAB (UO 73120)']
		},
		{ label: 'Lei Aldir Blanc (LAB)', group: direto, color: eixo1Cores.sniic.rosa, colunas: ['Lei Aldir Blanc 1'] },
		{
			label: 'Execução direta da União',
			note: 'MinC e, em 2019–2022, Cidadania/Turismo',
			group: direto,
			color: eixo1Cores.sniic.vermelho,
			colunas: ['Ministério da Cultura (Órgão 42000)', 'Outros Órgãos (Cidadania/Turismo)']
		}
	];
	const conhecidas = FONTES.flatMap((f) => f.colunas);
	for (const chave of federal.keys)
		if (!conhecidas.includes(chave)) throw new Error(`federal-por-fonte: fonte sem destino "${chave}"`);
	const anos = federal.nominal.filter((linha) => Number(linha.label) >= INICIO);
	const valor = (fonte, linha) =>
		fonte.colunas.reduce((s, c) => s + num(linha[c], `${c} ${linha.label}`), 0) / 1e9;
	const totais = anos.map((linha) => FONTES.reduce((s, f) => s + valor(f, linha), 0));
	const rows = FONTES.map(({ colunas, ...fonte }) => {
		const values = anos.map((linha) => valor({ colunas }, linha));
		return {
			...fonte,
			values: values.map((v) => arred(v, 3)),
			shares: values.map((v, i) => (v > 0 ? arred((v / totais[i]) * 100, 1) : null))
		};
	});
	gravar(
		'federal-fontes',
		'federal-por-fonte.json (nominal) do repositório do Eixo 1: SIOP, SALIC e Ancine. Em bilhões de reais correntes; shares em % do total do ano.',
		{ columns: anos.map((linha) => linha.label), rows }
	);
}

// Municípios por faixa de destinação da RCL à cultura, 2019–2025: contagens
// por faixa; o gráfico converte cada ano em participação.
{
	const pasta = resolve(repositorio, 'eixo1/orcamento/data/processed/municipal');
	const linhas = lerCsv(acharArquivo(pasta, 'Indicador_3_Niveis_Investimento'));
	const FAIXAS = {
		'1. Até 0,5%': 'ate05',
		'2. Entre 0,5% e 1,0%': 'de05a1',
		'3. Entre 1,0% e 2,0%': 'de1a2',
		'4. Mais de 2,0%': 'mais2'
	};
	const porFaixa = new Map(linhas.map((l) => [l.nivel_invest_cat, l]));
	for (const faixa of Object.keys(FAIXAS))
		if (!porFaixa.has(faixa)) throw new Error(`Indicador 3: falta a faixa "${faixa}"`);
	const anos = Object.keys(linhas[0]).filter((c) => /^\d{4}$/.test(c));
	const data = anos.map((ano) => ({
		label: ano,
		values: Object.fromEntries(
			Object.entries(FAIXAS).map(([faixa, chave]) => [chave, num(porFaixa.get(faixa)[ano], `Indicador 3 ${faixa} ${ano}`)])
		)
	}));
	gravar(
		'municipios-rcl',
		'Indicador_3_Niveis_Investimento_Série_Histórica.csv do repositório do Eixo 1 (MSC/SICONFI): municípios em cada faixa de destinação da RCL à cultura.',
		{ data }
	);
}

// Agentes territoriais de cultura por UF (painel), dos registros do PNCC.
{
	const agentes = JSON.parse(lerTexto(resolve(repositorio, 'data-vis/src/data/agentes-territoriais.json')));
	const data = agentes.ufs
		.map((u) => ({ label: u.uf, value: num(u.valor, `agentes ${u.uf}`) }))
		.sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
	const soma = data.reduce((s, d) => s + d.value, 0);
	if (data.length !== 27 || soma !== agentes.total)
		throw new Error(`agentes-territoriais: ${data.length} UFs somando ${soma}, esperado 27 e ${agentes.total}`);
	gravar(
		'agentes-territoriais',
		'agentes-territoriais.json do repositório do Eixo 1 (registros do PNCC/MinC, até julho de 2026).',
		{ data }
	);
}

// Gasto próprio de cada estado em cultura como % da sua Receita Corrente
// Líquida, 2019–2024, com a regra de `prepara-dados-eixo1.py`: numerador em
// valores nominais (a RCL também é nominal), e um estado sem linha de recurso
// próprio no ano gastou zero, não "não se sabe".
{
	const ANOS = [2019, 2020, 2021, 2022, 2023, 2024];
	const ORDEM_REGIOES = ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'];
	const REGIAO = {
		AC: 'Norte', AM: 'Norte', AP: 'Norte', PA: 'Norte', RO: 'Norte', RR: 'Norte', TO: 'Norte',
		AL: 'Nordeste', BA: 'Nordeste', CE: 'Nordeste', MA: 'Nordeste', PB: 'Nordeste', PE: 'Nordeste',
		PI: 'Nordeste', RN: 'Nordeste', SE: 'Nordeste',
		DF: 'Centro-Oeste', GO: 'Centro-Oeste', MS: 'Centro-Oeste', MT: 'Centro-Oeste',
		ES: 'Sudeste', MG: 'Sudeste', RJ: 'Sudeste', SP: 'Sudeste',
		PR: 'Sul', RS: 'Sul', SC: 'Sul'
	};
	const bruto = resolve(repositorio, 'eixo1/orcamento/data/raw/estadual');

	// A RCL dos últimos 12 meses. O SICONFI mistura notações no mesmo arquivo,
	// inclusive a científica com vírgula decimal (`2,29658E+11`).
	const rcl = new Map();
	for (const ano of ANOS) {
		const porUf = new Map();
		const texto = readFileSync(resolve(bruto, `RCL_${ano}_Estados.csv`), 'latin1');
		for (const linha of texto.split(/\r?\n/)) {
			const c = linha.split(';');
			if (c.length < 8 || !c[4].toUpperCase().includes('TOTAL')) continue;
			if (!c[5].toUpperCase().startsWith('RECEITA CORRENTE LÍQUIDA (III)')) continue;
			const valor = Number(c[7].replace(',', '.'));
			if (Number.isFinite(valor) && valor > 0) porUf.set(c[2], Math.max(porUf.get(c[2]) ?? 0, valor));
		}
		rcl.set(ano, porUf);
	}

	const proprio = new Map();
	for (const l of lerCsv(resolve(repositorio, 'eixo1/orcamento/data/processed/estadual/estadual_final.csv'))) {
		if (!l.origem.startsWith('Recurso Próprio')) continue;
		proprio.set(`${l.exercicio} ${l.uf}`, num(l.valor_nominal_final.replace(',', '.'), `estadual ${l.exercicio} ${l.uf}`));
	}

	const rows = Object.keys(REGIAO)
		.sort((a, b) => ORDEM_REGIOES.indexOf(REGIAO[a]) - ORDEM_REGIOES.indexOf(REGIAO[b]) || a.localeCompare(b))
		.map((uf) => ({
			label: uf,
			note: REGIAO[uf],
			values: ANOS.map((ano) => {
				const base = rcl.get(ano).get(uf);
				if (!base) throw new Error(`RCL estadual: falta ${uf} em ${ano}`);
				return arred((100 * (proprio.get(`${ano} ${uf}`) ?? 0)) / base, 2);
			})
		}));
	gravar(
		'estados-rcl',
		'estadual_final.csv (recurso próprio, valores nominais) e RCL_<ano>_Estados.csv (SICONFI) do repositório do Eixo 1: gasto próprio em cultura como % da RCL do estado.',
		{ columns: ANOS.map(String), rows }
	);
}
