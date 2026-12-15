import { capaEixo1 } from './eixos/eixo-1/capa.ts';
import { CORES_SNIIC } from './tema.ts';

/**
 * As flores da capa da página inicial: os mesmos traçados das capas dos eixos,
 * nas cores do SNIIC, num arranjo próprio que sai pelas bordas direita e de
 * baixo da capa. Cada flor é um molde (um traçado do impresso, com o centro e
 * o diâmetro dele) levado a um centro e a um diâmetro num quadro de 1000 × 1000.
 */
type Molde = { d: string; cx: number; cy: number; diametro: number };

const [roxa, , , rosa, azul, contorno] = capaEixo1.formas;

/** Pétalas finas e miolo pequeno. */
const FINA: Molde = { d: roxa.d, cx: 1707, cy: 995, diametro: 841 };
/** Pétalas largas e miolo grande. */
const LARGA: Molde = { d: rosa.d, cx: 807, cy: 2693, diametro: 2216 };
/** Pétalas compridas, que afinam no meio. */
const COMPRIDA: Molde = { d: azul.d, cx: 300, cy: 2459, diametro: 1507 };
/** O mesmo desenho da comprida, para o contorno. */
const CONTORNO: Molde = { d: contorno.d, cx: 44, cy: 1605, diametro: 994 };

export type FlorCapa = {
	d: string;
	transform: string;
	fill?: string;
	stroke?: string;
	strokeWidth?: number;
};

function flor(
	molde: Molde,
	x: number,
	y: number,
	diametro: number,
	cor: { fill?: string; stroke?: string; strokeWidth?: number }
): FlorCapa {
	const escala = diametro / molde.diametro;
	return {
		d: molde.d,
		transform: `translate(${x} ${y}) scale(${escala}) translate(${-molde.cx} ${-molde.cy})`,
		...cor
	};
}

/** Da mais funda para a mais à frente. */
export const FLORES_CAPA: FlorCapa[] = [
	flor(CONTORNO, 250, 560, 380, { stroke: CORES_SNIIC.amarelo, strokeWidth: 30 }),
	flor(FINA, 900, 400, 520, { fill: CORES_SNIIC.vermelho }),
	flor(LARGA, 580, 880, 780, { fill: CORES_SNIIC.laranja }),
	flor(FINA, 470, 300, 300, { fill: CORES_SNIIC.amarelo }),
	flor(COMPRIDA, 1000, 940, 560, { fill: CORES_SNIIC.verdeEscuro }),
	flor(COMPRIDA, 140, 900, 330, { fill: CORES_SNIIC.verde }),
	flor(FINA, 720, 110, 170, { fill: '#f0f2f1' })
];
