/** カタカナをひらがなに落とす（「シオ」で「しおざけ」に当てるため） */
function toHiragana(s) {
  return s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

export function matchesQuery(filling, q) {
  const trimmed = (q ?? '').trim();
  if (trimmed === '') return true;
  const needle = toHiragana(trimmed);
  return (
    filling.name.includes(trimmed) ||
    filling.name.includes(needle) ||
    filling.kana.includes(needle)
  );
}
