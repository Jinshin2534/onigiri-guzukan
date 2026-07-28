/** 個性が強く汎用パーツでは表現できない具だけ専用形を持つ */

function umeboshi(colors) {
  const [flesh = '#c0392b', wrinkle = '#8e2c22'] = colors;
  return (
    `<circle cx="50" cy="52" r="11" fill="${flesh}" />` +
    `<path d="M44 48 Q50 54 56 48" stroke="${wrinkle}" stroke-width="1.5" fill="none" />` +
    `<path d="M44 56 Q50 50 56 56" stroke="${wrinkle}" stroke-width="1.5" fill="none" />`
  );
}

function mentaiko(colors) {
  const [skin = '#d8546b', grain = '#f0a3ae'] = colors;
  let dots = '';
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2;
    const cx = 50 + Math.cos(angle) * (4 + (i % 4)) * 1.6;
    const cy = 52 + Math.sin(angle) * (3 + (i % 3)) * 1.4;
    dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.1" fill="${grain}" />`;
  }
  return `<ellipse cx="50" cy="52" rx="14" ry="9" fill="${skin}" />${dots}`;
}

function ikura(colors) {
  const [egg = '#e8562f', shine = '#ffb28a'] = colors;
  let out = '';
  const positions = [
    [43, 47], [50, 45], [57, 48], [40, 54], [47, 53],
    [54, 54], [61, 55], [45, 60], [52, 61], [58, 61],
  ];
  for (const [cx, cy] of positions) {
    out += `<circle cx="${cx}" cy="${cy}" r="4" fill="${egg}" />`;
    out += `<circle cx="${cx - 1.2}" cy="${cy - 1.2}" r="1.1" fill="${shine}" />`;
  }
  return out;
}

function tarako(colors) {
  const [skin = '#e08a94', line = '#c96b78'] = colors;
  return (
    `<ellipse cx="46" cy="52" rx="11" ry="6" fill="${skin}" transform="rotate(-12 46 52)" />` +
    `<ellipse cx="56" cy="55" rx="10" ry="5.5" fill="${skin}" transform="rotate(10 56 55)" />` +
    `<path d="M38 52 Q46 50 54 52" stroke="${line}" stroke-width="1" fill="none" />`
  );
}

export const SPECIAL = { umeboshi, mentaiko, ikura, tarako };
