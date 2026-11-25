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

// Investimento federal por fonte, em valores nominais, com as fontes do
// gráfico do PDF: a execução direta da União junta o MinC e, em 2019–2022,
// Cidadania/Turismo; Lei do Audiovisual é o incentivo da Ancine.
{
	const federal = JSON.parse(lerTexto(resolve(repositorio, 'data-vis/src/data/federal-por-fonte.json')));
	const FONTES = {
		execucao: ['Ministério da Cultura (Órgão 42000)', 'Outros Órgãos (Cidadania/Turismo)'],
		rouanet: ['Lei Rouanet'],
		audiovisual: ['Incentivo (ANCINE)'],
		fsa: ['FSA (UO 74912)'],
		lab: ['Lei Aldir Blanc 1'],
		lpg: ['Lei Paulo Gustavo'],
		pnab: ['PNAB (UO 73120)']
	};
	const conhecidas = Object.values(FONTES).flat();
	for (const chave of federal.keys)
		if (!conhecidas.includes(chave)) throw new Error(`federal-por-fonte: fonte sem destino "${chave}"`);
	const data = federal.nominal.map((linha) => ({
		label: linha.label,
		values: Object.fromEntries(
			Object.entries(FONTES).map(([chave, colunas]) => [
				chave,
				arred(colunas.reduce((s, c) => s + num(linha[c], `${c} ${linha.label}`), 0) / 1e9, 3)
			])
		)
	}));
	gravar(
		'federal-fontes',
		'federal-por-fonte.json (nominal) do repositório do Eixo 1: SIOP, SALIC e Ancine. Em bilhões de reais correntes.',
		{ data }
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
