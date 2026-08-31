# YING Kami Markdown

This plugin adapts the local Typora `kami-work-notes.css` directly to SiYuan's WYSIWYG Markdown DOM. The source CSS is preserved unchanged at `assets/kami-work-notes.typora.css` with SHA-256 `d66237ba0ef1aadbd1d0fb5a07dc822ffe6915145e074d3b3ac63461e2c5674c`.

The main paper background changes from Kami's `#fff8ed` to white. Scoped body text uses LXGW WenKai, while heading families, sizes, weights, colors, rules and spacing retain the Typora hierarchy. The adapter also removes SiYuan's inherited second blockquote bar, uses white/neutral table surfaces, and intentionally omits the red-circle annotation mapping. SiYuan's official daylight shell is not restyled.

The writing surface uses a responsive column capped at 1180px, with safe gutters on narrower windows. Inline code is rendered as a flat, shadow-free label.

Headings use Typora's mixed-family hierarchy: STDongGuanTi for level one, CooperZhengKai for levels two and four, YanShi KuiBenKai for level three, and the Inter/PingFang UI stack for levels five and six. Because SiYuan uses a 16px root while Typora computes these headings from a 17px root, the adapter uses equivalent pixel values to preserve the rendered scale. Level four uses regular weight and a one-pixel guide rule; levels five and six are smaller, muted and unruled. The editor canvas and print output are fixed to pure white.

Fenced code retains its macOS window treatment while using larger, heavier monospace text and the purple, blue, green and orange code-panel palette from Esther Design System. A persistent upper-right action copies the complete code block, and Markdown-fence tokens remain readable on the dark panel.

Inline formulas are unframed. Display formulas are numbered sequentially within each document, with the number aligned to the right.

Inline tags use a translucent pale-blue capsule, deep-blue text and a fine outline with a restrained hover state.
