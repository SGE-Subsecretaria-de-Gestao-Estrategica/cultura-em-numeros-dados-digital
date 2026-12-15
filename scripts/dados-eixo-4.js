/**
 * Gera os JSON dos gráficos do Eixo 4 a partir dos produtos finais do
 * repositório de dados (`cultura-em-numeros-eixo-4/analytics/outputs/csv`).
 *
 * Uso:
 *   npm run dados:eixo-4
 *   npm run dados:eixo-4 -- /outro/caminho/para/csv
 *
 * Sem argumento, procura o repositório de dados ao lado deste
 * (`../cultura-em-numeros-eixo-4`). As tabelas usam `;` como separador, ponto
 * decimal e proporções entre 0 e 1, em três pastas: `censo_escolar`,
 * `censo_superior` e `sedap_mais`.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tabelas = resolve(process.argv[2] ?? resolve(raiz, '../cultura-em-numeros-eixo-4/analytics/outputs/csv'));
const destino = resolve(raiz, 'static/data/eixo-4');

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
/** Proporção (0–1) → pontos percentuais com uma casa. */
const pct = (v, contexto) => arred(num(v, contexto) * 100, 1);

/** A única linha que atende ao filtro; falha se não houver exatamente uma. */
function uma(linhas, filtro, contexto) {
	const achadas = linhas.filter(filtro);
	if (achadas.length !== 1) throw new Error(`Esperava uma linha em ${contexto}, achei ${achadas.length}`);
	return achadas[0];
}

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

// 4.1 — escolas de Ensino Fundamental ou Médio com turmas de Artes, por UF.
gravar('artes-uf', 'Tabela 4.1 do Eixo 4 (Censo Escolar/Inep 2025).', {
	values: ler('censo_escolar/4.1.csv').map((r) => ({ uf: r.uf, value: pct(r.pct_artes, `4.1 ${r.uf}`) }))
});

// 4.2 a 4.5 — o mesmo indicador por rede, etapa, localização e localização
// diferenciada; a referência é o Brasil (4.2).
{
	const t42 = ler('censo_escolar/4.2.csv');
	const brasil = pct(uma(t42, (r) => r.tipo_recorte === 'Brasil', '4.2 Brasil').pct_artes, '4.2 Brasil');
	const REDES = ['Estadual', 'Municipal', 'Federal', 'Privada'];
	const rede = ler('censo_escolar/4.3.csv').sort((a, b) => REDES.indexOf(a.dependencia) - REDES.indexOf(b.dependencia));
	const data = [
		...rede.map((r) => ({ group: 'Rede', label: r.dependencia, value: pct(r.pct_artes, `4.3 ${r.dependencia}`) })),
		// A Educação Infantil, organizada por campos de experiências, fica de fora.
		...ler('censo_escolar/4.4.csv')
			.filter((r) => r.nivel_ensino !== 'Educação Infantil')
			.sort((a, b) => a.nivel_ensino.localeCompare(b.nivel_ensino))
			.map((r) => ({ group: 'Etapa', label: r.nivel_ensino, value: pct(r.pct_artes, `4.4 ${r.nivel_ensino}`) })),
		...t42
			.filter((r) => r.tipo_recorte === 'Localização')
			.map((r) => ({ group: 'Localização', label: r.recorte_territorial, value: pct(r.pct_artes, `4.2 ${r.recorte_territorial}`) })),
		...ler('censo_escolar/4.5.csv')
			.filter((r) => r.localizacao_diferenciada !== 'Não diferenciada')
			.map((r) => ({
				group: 'Localização diferenciada',
				label: r.localizacao_diferenciada,
				value: pct(r.pct_artes, `4.5 ${r.localizacao_diferenciada}`)
			}))
	];
	gravar('artes-recortes', `Tabelas 4.2 a 4.5 do Eixo 4 (Censo Escolar/Inep 2025). Brasil: ${brasil}%.`, { data });
}

// 4.9 — escolas com espaços para as práticas artísticas, em %.
{
	const NOMES = {
		'Sala de Leitura': 'Sala de leitura',
		'Sala Multiuso': 'Sala multiuso',
		'Ateliê de Artes': 'Ateliê de artes',
		'Sala de Música/Coral': 'Sala de música ou coral',
		'Estúdio de Dança': 'Estúdio de dança',
		'Estúdio de Gravação': 'Estúdio de gravação'
	};
	gravar('espacos', 'Tabela 4.9 do Eixo 4 (Censo Escolar/Inep 2025): % das escolas regulares.', {
		data: ler('censo_escolar/4.9.csv').map((r) => ({
			label: NOMES[r.espaco_cultural] ?? r.espaco_cultural,
			value: pct(r.pct_com_espaco, `4.9 ${r.espaco_cultural}`)
		}))
	});
}

// 4.11 — materiais sobre diversidade cultural (os materiais artísticos e os
// instrumentos musicais da mesma tabela vão para o texto).
gravar('materiais-diversidade', 'Tabela 4.11 do Eixo 4 (Censo Escolar/Inep 2025): % das escolas com cada material.', {
	data: ler('censo_escolar/4.11.csv')
		.filter((r) => r.material_pedagogico.startsWith('Material '))
		.map((r) => ({ label: r.material_pedagogico, value: pct(r.pct_com_material, `4.11 ${r.material_pedagogico}`) }))
		.sort((a, b) => b.value - a.value)
});

// 4.12 — docentes de Artes com formação específica, por UF (2023).
gravar('docentes-formacao-uf', 'Tabela 4.12 do Eixo 4 (Censo Escolar/Inep 2023, via Sedap+). Brasil: 8,2%.', {
	values: ler('sedap_mais/4.12.csv').map((r) => ({
		uf: r.sigla_uf,
		value: pct(r.pct_docentes_artes_licenciatura_arte, `4.12 ${r.sigla_uf}`)
	}))
});

// 4.15 — docentes em turmas de Artes, em % das funções docentes, por UF.
gravar('docentes-uf', 'Tabela 4.15 do Eixo 4 (Censo Escolar/Inep 2025).', {
	values: ler('censo_escolar/4.15.csv').map((r) => ({ uf: r.uf, value: pct(r.pct_docentes_artes, `4.15 ${r.uf}`) }))
});

// 4.13 — docentes por cor ou raça: grupo = Artes, referência = todos.
{
	const ORDEM = ['Preta ou Parda', 'Branca', 'Não declarada', 'Indígena', 'Amarela'];
	const NOMES = { 'Preta ou Parda': 'Preta ou parda' };
	const linhas = ler('sedap_mais/4.13.csv').filter((r) => r.dimensao === 'cor_raca');
	const data = ORDEM.flatMap((c) =>
		[
			['grupo', 'artes'],
			['referencia', 'todos']
		].map(([scope, perfil]) => ({
			scope,
			category: NOMES[c] ?? c,
			share: arred(num(uma(linhas, (r) => r.categoria === c && r.perfil_docente === perfil, `4.13 ${c}`).pct_total, '4.13'), 4)
		}))
	);
	gravar('docentes-raca', 'Tabela 4.13 do Eixo 4 (Censo Escolar/Inep 2023, via Sedap+).', { data });
}

// 4.16 — cursos de licenciatura em Artes (artes visuais, dança, música e
// teatro) por UF, no último ano da tabela.
{
	const linhas = ler('censo_superior/4.16.csv');
	const ultimo = String(Math.max(...linhas.map((r) => num(r.ano, '4.16 ano'))));
	const porUf = new Map();
	for (const r of linhas.filter((r) => r.ano === ultimo))
		porUf.set(r.uf, (porUf.get(r.uf) ?? 0) + num(r.qt_curso, `4.16 ${r.uf} ${r.categoria}`));
	if (porUf.size !== 27) throw new Error(`4.16: esperava 27 UFs em ${ultimo}, achei ${porUf.size}`);
	gravar(
		'licenciaturas-uf',
		`Tabela 4.16 do Eixo 4 (Censo da Educação Superior/Inep ${ultimo}): licenciaturas em artes visuais, dança, música e teatro.`,
		{ values: [...porUf].map(([uf, value]) => ({ uf, value })) }
	);
}

// 4.18 — vagas em Arte e Cultura e participação no total de vagas.
gravar('vagas', 'Tabela 4.18 do Eixo 4 (Censo da Educação Superior/Inep).', {
	data: ler('censo_superior/4.18.csv').map((r) => ({
		year: num(r.ano, '4.18 ano'),
		value: num(r.num_vagas_arte_cultura, `4.18 ${r.ano}`),
		share: arred(num(r.pct_vagas_arte_cultura, `4.18 ${r.ano}`), 5)
	}))
});

// 4.19 — vagas em Arte e Cultura, em % das vagas de graduação da UF (2024).
gravar('vagas-uf', 'Tabela 4.19 do Eixo 4 (Censo da Educação Superior/Inep 2024).', {
	values: ler('censo_superior/4.19.csv').map((r) => ({ uf: r.uf, value: pct(r.pct_vagas_arte_cultura, `4.19 ${r.uf}`) }))
});

// 4.20 — mediana do tempo até o curso mais próximo, por UF. O DF, com um só
// município, tem tempo nulo e fica de fora.
gravar(
	'tempo-curso',
	'Tabela 4.20 do Eixo 4 (Censo da Educação Superior/Inep 2024; REGIC/IBGE): mediana, em minutos. O DF, com um só município, fica de fora.',
	{
		values: ler('censo_superior/4.20.csv')
			.filter((r) => r.nivel_recorte === 'uf' && r.recorte !== 'DF')
			.map((r) => ({ uf: r.recorte, value: num(r.mediana_minutos, `4.20 ${r.recorte}`) }))
	}
);

// 4.21 — cursos de Arte e Cultura por área, em %.
gravar('cursos-area', 'Tabela 4.21 do Eixo 4 (Censo da Educação Superior/Inep 2024; todos os graus).', {
	data: ler('censo_superior/4.21.csv').map((r) => ({
		label: r.nome.replace(' (vestuário, calçados e couro)', ''),
		value: pct(r.percentual_total_arte_cultura, `4.21 ${r.nome}`)
	}))
});

// 4.23 — vagas por modalidade: grupo = 2024, referência = 2015.
{
	const linhas = ler('censo_superior/4.23.csv');
	const NOMES = { Presencial: 'Presencial', EaD: 'A distância' };
	const data = [
		['grupo', '2024'],
		['referencia', '2015']
	].flatMap(([scope, ano]) =>
		['Presencial', 'EaD'].map((m) => ({
			scope,
			category: NOMES[m],
			share: arred(num(uma(linhas, (r) => r.ano === ano && r.modalidade === m, `4.23 ${ano} ${m}`).participacao_vagas, '4.23'), 4)
		}))
	);
	gravar('ead', 'Tabela 4.23 do Eixo 4 (Censo da Educação Superior/Inep): participação de cada modalidade nas vagas.', { data });
}

// 4.24 — concluintes por ingressante: série do Brasil e regiões em 2024.
{
	const linhas = ler('censo_superior/4.24.csv');
	const RECORTES = { 'Arte e Cultura': 'Arte e Cultura', 'Total de cursos': 'Total da educação superior' };
	const brasil = linhas.filter((r) => r.nivel_territorial === 'Brasil');
	gravar('concluintes-ingressantes', 'Tabela 4.24 do Eixo 4 (Censo da Educação Superior/Inep): concluintes por ingressante no mesmo ano.', {
		data: ['Arte e Cultura', 'Total de cursos'].flatMap((recorte) =>
			brasil
				.filter((r) => r.recorte === recorte)
				.map((r) => ({
					group: RECORTES[recorte],
					year: num(r.ano, '4.24 ano'),
					value: arred(num(r.percentual_concluintes_ingressantes, `4.24 ${r.ano}`), 4)
				}))
		)
	});

	const ultimo = String(Math.max(...linhas.map((r) => num(r.ano, '4.24 ano'))));
	const regioes = linhas.filter((r) => r.nivel_territorial === 'Macrorregião' && r.ano === ultimo);
	const porCem = (regiao, recorte) =>
		arred(num(uma(regioes, (r) => r.macrorregiao === regiao && r.recorte === recorte, `4.24 ${regiao}`).percentual_concluintes_ingressantes, '4.24') * 100, 1);
	gravar(
		'concluintes-regiao',
		`Tabela 4.24 do Eixo 4 (Censo da Educação Superior/Inep ${ultimo}): concluintes a cada 100 ingressantes; antes = todos os cursos, depois = Arte e Cultura.`,
		{
			data: ['Sudeste', 'Nordeste', 'Sul', 'Centro-Oeste', 'Norte'].map((reg) => ({
				label: reg,
				before: porCem(reg, 'Total de cursos'),
				after: porCem(reg, 'Arte e Cultura')
			}))
		}
	);
}

// 4.25 — concluintes por cor ou raça: grupo = Arte e Cultura, referência = todos.
{
	const NOMES = {
		branca: 'Branca',
		parda: 'Parda',
		nao_declarado: 'Não declarada',
		preta: 'Preta',
		amarela: 'Amarela',
		indigena: 'Indígena'
	};
	const linhas = ler('censo_superior/4.25.csv').filter((r) => r.dimensao === 'cor_raca');
	const data = Object.keys(NOMES).flatMap((c) =>
		[
			['grupo', 'arte_cultura'],
			['referencia', 'total_cursos']
		].map(([scope, recorte]) => ({
			scope,
			category: NOMES[c],
			share: arred(num(uma(linhas, (r) => r.categoria === c && r.recorte === recorte, `4.25 ${c}`).percentual_concluintes, '4.25'), 4)
		}))
	);
	gravar('concluintes-raca', 'Tabela 4.25 do Eixo 4 (Censo da Educação Superior/Inep 2024).', { data });
}
