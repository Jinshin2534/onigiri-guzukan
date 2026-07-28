# 具ズカン（onigiri-guzukan）

おにぎりの具材の図鑑。タグで絞り込み、決められないときは「今日のおにぎり」で1件抽選する。

## 開発

```bash
pnpm install
pnpm dev     # http://localhost:5340
pnpm test    # Vitest
pnpm build
```

## 構成

- `src/lib/` — 純粋関数（rng / filter / search / pick / validate / urlState）。DOM に触れない
- `src/data/` — 具材データ（fillings.js）と固定語彙（vocab.js）
- `src/art/` — おにぎりSVGの生成。土台（onigiri.js）＋汎用パーツ（shapes.js）＋専用形（special.js）
- `src/ui/` — DOM描画。絞り込みの判断は持たない
- `src/app.js` — 配線。`window.__app` をヘッドレス検証用に公開

## 具材を足す

`src/data/fillings.js` に1件足すだけ。タグは `src/data/vocab.js` の語彙に限られ、
`src/data/fillings.test.js` が語彙違反・id重複・存在しない shape を検出する。

絵柄が足りないときは `src/art/shapes.js` にパーツを1つ足す。個性の強い具は
`src/art/special.js` に専用形を書き、データからは `special:<名前>` で参照する。

## 状態

保存機能はない。絞り込み条件は URL のハッシュに載るので、リロードと共有には耐える。
