import { createRng } from '../lib/rng.js';
import { SHAPES } from './shapes.js';
import { SPECIAL } from './special.js';

export const SHAPE_IDS = [
  ...Object.keys(SHAPES),
  ...Object.keys(SPECIAL).map((k) => `special:${k}`),
];

const RICE = '#fdfcf7';
const RICE_SHADE = '#eee7d6';
const NORI = '#2d3b32';

/** 三角の白飯＋海苔の土台を描き、その上に具を重ねた完結したSVGを返す */
export function renderOnigiri({ shape, colors, seed }) {
  const rng = createRng(seed);
  const filling = renderShape(shape, colors, rng);

  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M50 12 L88 78 Q90 86 82 86 L18 86 Q10 86 12 78 Z" fill="${RICE}" stroke="${RICE_SHADE}" stroke-width="2" stroke-linejoin="round" />
  <path d="M22 86 Q10 86 12 78 L20 64 L20 86 Z" fill="${RICE_SHADE}" opacity="0.5" />
  <rect x="20" y="66" width="60" height="20" fill="${NORI}" />
  <path d="M20 66 L80 66 L80 70 Q50 76 20 70 Z" fill="${NORI}" />
  ${filling}
</svg>`;
}

function renderShape(shape, colors, rng) {
  if (shape.startsWith('special:')) {
    const fn = SPECIAL[shape.slice('special:'.length)];
    if (!fn) throw new Error(`未知の shape です: ${shape}`);
    return fn(colors, rng);
  }
  const fn = SHAPES[shape];
  if (!fn) throw new Error(`未知の shape です: ${shape}`);
  return fn(colors, rng);
}
