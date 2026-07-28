const el = (tag, attrs) =>
  `<${tag} ${Object.entries(attrs)
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ')} />`;

const pickColor = (colors, rng) => colors[rng.int(colors.length)];

/** 切り身・ほぐし身: 不定形の薄片を散らす */
function flake(colors, rng) {
  let out = '';
  for (let i = 0; i < 7; i++) {
    const x = 32 + rng.next() * 34;
    const y = 42 + rng.next() * 24;
    const w = 6 + rng.next() * 8;
    const h = 3 + rng.next() * 4;
    const rot = -30 + rng.next() * 60;
    out += el('rect', {
      x: x.toFixed(1), y: y.toFixed(1),
      width: w.toFixed(1), height: h.toFixed(1),
      rx: 2, fill: pickColor(colors, rng),
      transform: `rotate(${rot.toFixed(1)} ${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)})`,
    });
  }
  return out;
}

/** 粒・そぼろ: 小さい円を密に散らす */
function grain(colors, rng) {
  let out = '';
  for (let i = 0; i < 26; i++) {
    out += el('circle', {
      cx: (33 + rng.next() * 34).toFixed(1),
      cy: (43 + rng.next() * 24).toFixed(1),
      r: (1.2 + rng.next() * 1.4).toFixed(1),
      fill: pickColor(colors, rng),
    });
  }
  return out;
}

/** 葉物: 大きめの楕円を数枚重ねる */
function leaf(colors, rng) {
  let out = '';
  for (let i = 0; i < 4; i++) {
    const cx = 38 + rng.next() * 24;
    const cy = 46 + rng.next() * 16;
    const rot = -40 + rng.next() * 80;
    out += el('ellipse', {
      cx: cx.toFixed(1), cy: cy.toFixed(1),
      rx: (9 + rng.next() * 4).toFixed(1), ry: (4 + rng.next() * 2).toFixed(1),
      fill: pickColor(colors, rng),
      transform: `rotate(${rot.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`,
    });
  }
  return out;
}

/** 角切り: 小さい正方形を並べる */
function cube(colors, rng) {
  let out = '';
  for (let i = 0; i < 9; i++) {
    const s = 5 + rng.next() * 3;
    const x = 34 + rng.next() * 30;
    const y = 44 + rng.next() * 20;
    out += el('rect', {
      x: x.toFixed(1), y: y.toFixed(1),
      width: s.toFixed(1), height: s.toFixed(1),
      rx: 1, fill: pickColor(colors, rng),
      transform: `rotate(${(rng.next() * 30 - 15).toFixed(1)} ${(x + s / 2).toFixed(1)} ${(y + s / 2).toFixed(1)})`,
    });
  }
  return out;
}

/** 丸い塊: 大きい円を数個 */
function round(colors, rng) {
  let out = '';
  for (let i = 0; i < 3; i++) {
    out += el('circle', {
      cx: (40 + rng.next() * 20).toFixed(1),
      cy: (48 + rng.next() * 14).toFixed(1),
      r: (6 + rng.next() * 3).toFixed(1),
      fill: pickColor(colors, rng),
    });
  }
  return out;
}

/** 細切り: 細長い帯を斜めに並べる */
function strip(colors, rng) {
  let out = '';
  for (let i = 0; i < 8; i++) {
    const x = 33 + rng.next() * 32;
    const y = 42 + rng.next() * 22;
    const rot = -55 + rng.next() * 110;
    out += el('rect', {
      x: x.toFixed(1), y: y.toFixed(1),
      width: (12 + rng.next() * 6).toFixed(1), height: 2,
      rx: 1, fill: pickColor(colors, rng),
      transform: `rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`,
    });
  }
  return out;
}

/** とろみ・液だれ: 中央の塊から下へ垂れる */
function ooze(colors, rng) {
  const base = pickColor(colors, rng);
  let out = el('ellipse', { cx: 50, cy: 52, rx: 15, ry: 9, fill: base });
  for (let i = 0; i < 4; i++) {
    const x = 40 + rng.next() * 20;
    out += el('rect', {
      x: x.toFixed(1), y: 56,
      width: (3 + rng.next() * 3).toFixed(1),
      height: (5 + rng.next() * 9).toFixed(1),
      rx: 2, fill: pickColor(colors, rng),
    });
  }
  return out;
}

/** シート状: 大きめの角丸矩形を少し傾けて重ねる */
function sheet(colors, rng) {
  let out = '';
  for (let i = 0; i < 2; i++) {
    const x = 34 + rng.next() * 8;
    const y = 44 + rng.next() * 6;
    out += el('rect', {
      x: x.toFixed(1), y: y.toFixed(1), width: 26, height: 16, rx: 2,
      fill: pickColor(colors, rng),
      transform: `rotate(${(rng.next() * 16 - 8).toFixed(1)} 50 52)`,
    });
  }
  return out;
}

/** 液体を吸ったご飯（混ぜ込み系）: 薄く色を散らす */
function mixed(colors, rng) {
  let out = '';
  for (let i = 0; i < 34; i++) {
    out += el('ellipse', {
      cx: (28 + rng.next() * 44).toFixed(1),
      cy: (38 + rng.next() * 32).toFixed(1),
      rx: (1.5 + rng.next() * 1.5).toFixed(1), ry: 1.2,
      fill: pickColor(colors, rng), opacity: 0.85,
    });
  }
  return out;
}

/** 揚げ物: ざらついた輪郭の塊 */
function fried(colors, rng) {
  const base = pickColor(colors, rng);
  let out = el('rect', { x: 36, y: 44, width: 28, height: 20, rx: 6, fill: base });
  for (let i = 0; i < 16; i++) {
    out += el('circle', {
      cx: (36 + rng.next() * 28).toFixed(1),
      cy: (44 + rng.next() * 20).toFixed(1),
      r: (1 + rng.next() * 1.6).toFixed(1),
      fill: pickColor(colors, rng), opacity: 0.7,
    });
  }
  return out;
}

/** 巻き・渦: 同心円 */
function swirl(colors, rng) {
  let out = '';
  for (let i = 3; i >= 0; i--) {
    out += el('circle', {
      cx: 50, cy: 53, r: 4 + i * 3,
      fill: colors[i % colors.length],
    });
  }
  return out;
}

export const SHAPES = {
  flake, grain, leaf, cube, round, strip, ooze, sheet, mixed, fried, swirl,
};
