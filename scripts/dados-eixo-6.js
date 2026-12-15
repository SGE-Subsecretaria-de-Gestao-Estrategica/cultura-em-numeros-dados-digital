/**
 * Gera os JSON dos gráficos do Eixo 6 a partir das tabelas finais do
 * repositório de dados (`cultura-em-numeros-eixo-6/analytics/outputs/tables`).
 *
 * Uso:
 *   npm run dados:eixo-6
 *   npm run dados:eixo-6 -- /outro/caminho/para/tables
 *
 * Sem argumento, procura o repositório de dados ao lado deste
 * (`../cultura-em-numeros-eixo-6`). As tabelas usam `;` como separador, ponto
 * decimal e proporções entre 0 e 1; os salários estão a preços de 2024.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tabelas = resolve(process.argv[2] ?? resolve(raiz, '../cultura-em-numeros-eixo-6/analytics/outputs/tables'));
const destino = resolve(raiz, 'static/data/eixo-6');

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

function gravar(id, nota, props) {
	const arquivo = { status: 'oficial', nota, props };
	writeFileSync(resolve(destino, `${id}.json`), JSON.stringify(arquivo, null, 1) + '\n');
	console.log(`✓ ${id}.json`);
}

/** Nomes dos grupos nas tabelas → nomes usados nos gráficos. */
const GRUPOS = {
	'Economia Criativa': 'Economia criativa',
	Brasil: 'Média do Brasil',
	Agricultura: 'Agropecuária',
	'Indústria extrativa': 'Indústria extrativa',
	'Construção Civil': 'Construção civil'
};
const grupo = (g) => {
	if (!(g in GRUPOS)) throw new Error(`Grupo desconhecido: "${g}"`);
	return GRUPOS[g];
};

// 6.5 + 6.6 — trabalhadores formais e informais e participação no total.
// Apesar do nome, `total_vinculos_informais_estimado` é o total estimado
// (formais + informais). 2025 ainda vem vazio e fica de fora.
{
	const participacao = new Map(ler('6.6.csv').map((r) => [r.ano, r.pct_participacao]));
	const data = ler('6.5.csv')
		.filter((r) => r.total_vinculos_informais_estimado !== '')
		.map((r) => ({
			year: num(r.ano, '6.5 ano'),
			value: num(r.total_vinculos_informais_estimado, `6.5 ${r.ano}`),
			share: num(participacao.get(r.ano) ?? '', `6.6 ${r.ano}`)
		}));
	gravar('trabalhadores', 'Tabelas 6.5 e 6.6 do Eixo 6 (PNAD Contínua e SIIC/IBGE).', { data });
}

// 6.8 — taxa de informalidade: o primeiro grupo é o destaque.
{
	const linhas = ler('6.8.csv').map((r) => ({
		group: grupo(r.grupo),
		year: num(r.ano, '6.8 ano'),
		value: num(r.taxa_informalidade, `6.8 ${r.grupo} ${r.ano}`)
	}));
	const data = [
		...linhas.filter((d) => d.group === 'Economia criativa'),
		...linhas.filter((d) => d.group === 'Média do Brasil')
	];
	gravar('informalidade', 'Tabela 6.8 do Eixo 6 (PNAD Contínua e SIIC/IBGE).', { data });
}

// 6.9.1 + 6.9.2 — informalidade por estado (a) e capital (b), em %. A média
// de referência é a do Brasil em 2024 (6.8). Tudo com três casas: com uma, a
// capital do Acre (40,605%) empataria com a média (40,606%) e o formatador do
// mapa a confundiria com ela (`INFORMALIDADE_MEDIA_BR` em `eixo-6/index.ts`).
{
	// Ordem do mapa: por região, como no PDF.
	const UFS = 'RR AP PA AM AC TO RO MA CE RN PB AL PE PI SE BA DF MT GO MS MG ES RJ SP PR SC RS'.split(' ');
	const CODIGO_UF = {
		11: 'RO', 12: 'AC', 13: 'AM', 14: 'RR', 15: 'PA', 16: 'AP', 17: 'TO',
		21: 'MA', 22: 'PI', 23: 'CE', 24: 'RN', 25: 'PB', 26: 'PE', 27: 'AL', 28: 'SE', 29: 'BA',
		31: 'MG', 32: 'ES', 33: 'RJ', 35: 'SP', 41: 'PR', 42: 'SC', 43: 'RS',
		50: 'MS', 51: 'MT', 52: 'GO', 53: 'DF'
	};
	const pct = (v, contexto) => arred(num(v, contexto) * 100, 3);

	const estado = new Map(ler('6.9.1.csv').map((r) => [r.uf, pct(r.pct_informal, `6.9.1 ${r.uf}`)]));
	const capital = new Map(
		ler('6.9.2.csv').map((r) => [CODIGO_UF[r.cod_ibge.slice(0, 2)], pct(r.pct_informal, `6.9.2 ${r.cod_ibge}`)])
	);
	const brasil2024 = ler('6.8.csv').find((r) => r.grupo === 'Brasil' && r.ano === '2024');
	if (!brasil2024) throw new Error('6.8: falta a taxa do Brasil em 2024');

	const values = UFS.map((uf) => {
		if (!estado.has(uf)) throw new Error(`6.9.1: falta a UF ${uf}`);
		// No DF, estado e capital (Brasília) coincidem: só há o valor a.
		const b = uf === 'DF' ? null : capital.get(uf);
		if (b === undefined) throw new Error(`6.9.2: falta a capital de ${uf}`);
		return { uf, a: estado.get(uf), b };
	});
	gravar(
		'informalidade-uf',
		'Tabelas 6.9.1 (estados) e 6.9.2 (capitais) do Eixo 6, com a média do Brasil da 6.8 (PNAD Contínua e SIIC/IBGE). No DF, estado e capital coincidem: só há o valor a.',
		{ reference: pct(brasil2024.taxa_informalidade, '6.8 Brasil 2024'), values }
	);
}

// 6.17 — salário médio por setor, em reais de 2024.
{
	const ORDEM = ['Economia criativa', 'Média do Brasil', 'Indústria extrativa', 'Construção civil', 'Agropecuária'];
	const data = ler('6.17.csv')
		.map((r) => ({
			group: grupo(r.grupo),
			year: num(r.ano, '6.17 ano'),
			value: arred(num(r.media_salarial_deflacionada, `6.17 ${r.grupo} ${r.ano}`), 2)
		}))
		.sort((x, y) => ORDEM.indexOf(x.group) - ORDEM.indexOf(y.group) || x.year - y.year);
	gravar('salario-setores', 'Tabela 6.17 do Eixo 6 (RAIS e SIIC/IBGE). Valores deflacionados a preços de 2024.', {
		data
	});
}

// 6.20 — salário de mulheres (before) e homens (after) por domínio, em R$ mil.
{
	const dominios = new Map();
	for (const r of ler('6.20.csv')) {
		// Só a primeira letra maiúscula, como nos demais rótulos.
		const label = r.dominio_cultural.charAt(0) + r.dominio_cultural.slice(1).toLowerCase();
		const d = dominios.get(label) ?? { label };
		const chave = { Feminino: 'before', Masculino: 'after' }[r.sexo];
		if (!chave) throw new Error(`6.20: sexo desconhecido "${r.sexo}"`);
		d[chave] = arred(num(r.media_salarial_deflacionada_2024, `6.20 ${label} ${r.sexo}`) / 1000, 3);
		dominios.set(label, d);
	}
	const data = [...dominios.values()];
	for (const d of data) if (d.before === undefined || d.after === undefined) throw new Error(`6.20: falta um sexo em ${d.label}`);
	gravar('salario-sexo-dominio', 'Tabela 6.20 do Eixo 6 (RAIS 2025). Valores deflacionados a preços de 2024.', { data });
}

// 6.27 + 6.28_6.29 — estabelecimentos (%), trabalhadores (%) e renda (R$ mil) por porte.
{
	const PORTES = [
		['Microempresa', 'até 9 funcionários'],
		['Pequena Empresa', '10 a 49 funcionários'],
		['Média Empresa', '50 a 99 funcionários'],
		['Grande Empresa', '100 ou mais funcionários']
	];
	// Em 6.27 o porte vem com a faixa entre parênteses: "Microempresa (Até 9)".
	const estabelecimentos = new Map(
		ler('6.27.csv').map((r) => [r.categoria_porte.replace(/\s*\(.*\)$/, ''), r.pct_participacao])
	);
	const vinculos = new Map(ler('6.28_6.29.csv').map((r) => [r.categoria_porte, r]));
	const totalVinculos = [...vinculos.values()].reduce((s, r) => s + num(r.num_vinculos, '6.28 vínculos'), 0);

	const rows = PORTES.map(([porte, note]) => {
		const v = vinculos.get(porte);
		if (!v || !estabelecimentos.has(porte)) throw new Error(`6.27/6.28: falta o porte ${porte}`);
		return {
			label: porte.charAt(0) + porte.slice(1).toLowerCase(),
			note,
			values: [
				arred(num(estabelecimentos.get(porte), `6.27 ${porte}`) * 100, 2),
				arred((num(v.num_vinculos, `6.28 ${porte}`) / totalVinculos) * 100, 2),
				arred(num(v.media_salarial_deflacionada_2024, `6.29 ${porte}`) / 1000, 3)
			]
		};
	});
	gravar(
		'porte-empresas',
		'Tabelas 6.27 (estabelecimentos) e 6.28_6.29 (trabalhadores e renda) do Eixo 6 (RAIS 2025). Renda deflacionada a preços de 2024.',
		{ rows }
	);
}

// 6.7 — trabalhadores formais por setor (painel). 2015 vem vazio na economia
// criativa e os demais setores começam em 2016: a série começa em 2016.
{
	const ORDEM = ['Economia criativa', 'Construção civil', 'Agropecuária', 'Indústria extrativa'];
	const data = ler('6.7.csv')
		.filter((r) => r.total_vinculos_rais !== '')
		.map((r) => ({
			group: grupo(r.grupo),
			year: num(r.ano, '6.7 ano'),
			value: num(r.total_vinculos_rais, `6.7 ${r.grupo} ${r.ano}`)
		}))
		.sort((x, y) => ORDEM.indexOf(x.group) - ORDEM.indexOf(y.group) || x.year - y.year);
	gravar('trabalhadores-setores', 'Tabela 6.7 do Eixo 6 (RAIS e SIIC/IBGE): vínculos formais.', { data });
}

// 6.25_6.26 — trabalhadores (mil), participação (%) e renda (R$ mil) por domínio (painel).
{
	const linhas = ler('6.25_6.26.csv');
	const total = linhas.reduce((s, r) => s + num(r.num_vinculos, `6.25 ${r.dominio_cultural}`), 0);
	const rows = linhas
		.map((r) => {
			const vinculos = num(r.num_vinculos, `6.25 ${r.dominio_cultural}`);
			return {
				label: r.dominio_cultural.charAt(0) + r.dominio_cultural.slice(1).toLowerCase(),
				values: [
					arred(vinculos / 1000, 1),
					arred((vinculos / total) * 100, 2),
					arred(num(r.media_salarial_deflacionada_2024, `6.26 ${r.dominio_cultural}`) / 1000, 3)
				]
			};
		})
		.sort((a, b) => b.values[0] - a.values[0]);
	gravar(
		'dominios',
		'Tabela 6.25_6.26 do Eixo 6 (RAIS 2025): vínculos formais e renda média por domínio cultural. Renda deflacionada a preços de 2024.',
		{ rows }
	);
}

// 6.26 — renda média por domínio cultural, em R$ mil, do maior ao menor.
gravar(
	'remuneracao-dominio',
	'Tabela 6.25_6.26 do Eixo 6 (RAIS 2025): renda média dos vínculos formais por domínio cultural. Deflacionada a preços de 2024.',
	{
		data: ler('6.25_6.26.csv')
			.map((r) => ({
				label: r.dominio_cultural,
				value: arred(num(r.media_salarial_deflacionada_2024, `6.26 ${r.dominio_cultural}`) / 1000, 3)
			}))
			.sort((a, b) => b.value - a.value)
	}
);
