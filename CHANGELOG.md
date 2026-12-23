# Changelog

## 0.2.0

- Expand to **12 classic Typora Markdown themes** (`Lapis`, `Phycat`, `OrangeHeart`, `Vue`, `Pie`, `GitHub`, `Bear`, `Drake`, `Academic / LaTeX`, `Newsprint`, `VLOOK`, and `Claude Minimal`).
- Add **13 editorial color palettes** (including Claude Desktop default & Typora Lapis Blue) and **8 CJK/Latin typography stacks** with live `⌥⌘M` switcher dialog.
- Automatically synchronize code block framing and syntax style with the active Typora theme (removing redundant manual code-theme toggling).
- Add real-time theme preference sync with companion workbench plugin `siyuan-plugin-carrot-home` and harden shell rules against third-party plugin interference.

## 0.1.12

- Restore Typora's exact H1–H6 font families, 17px-root size scale, weights, colors, rules and spacing in the SiYuan adapter.
- Return level-four headings to regular CooperZhengKai with a one-pixel guide rule, and render level-five and level-six headings as smaller muted UI labels.
- Shorten the user-facing plugin label to Kami Markdown while preserving the internal plugin ID for upgrade compatibility.

## 0.1.11

- Keep the native full-code copy action visible in the upper-right corner of every editable code block.
- Restore readable Markdown fence tokens such as bold, emphasis, links and inline-code markers on the accepted dark code panel.
- Remove framed display-math borders from inline formulas and automatically number display formulas within each document.

## 0.1.10

- Refresh marketplace metadata and preview artwork so the first community release matches the accepted heading, tag and code-panel styles.

## 0.1.9

- Render inline tags as subtle blue capsules with a translucent background, fine outline and accessible hover state.
- Keep the accepted heading hierarchy and Esther macOS code-panel palette unchanged.

## 0.1.8

- Match the macOS code panel palette from Esther Design System: ink-blue body text, purple keywords, blue functions, green strings and orange numbers, with the gray-blue comment tone lifted to a readable contrast.

## 0.1.7

- Unify all six Markdown heading levels with the established level-two blue so hierarchy is expressed by typography and spacing instead of large color jumps.

## 0.1.6

- Use LXGW WenKai throughout the scoped Markdown theme, excluding monospace code content.
- Keep level-six headings at the body text size and level-five headings slightly larger.

## 0.1.5

- Replace only fenced-code syntax colors with the GitHub Dark palette while preserving the existing macOS frame, typography, spacing and background.

## 0.1.4

- Increase fenced-code size, weight and line height for sustained reading.
- Replace low-contrast inherited syntax colors with a complete accessible highlight palette, including JSON attributes.
- Improve the contrast of code titles and language labels while preserving the macOS window treatment.

## 0.1.3

- Use the Markdown body typeface for fifth- and sixth-level headings instead of the UI sans stack.
- Strengthen fourth-level headings with darker text, heavier weight and a clearer two-pixel guide rule.
- Keep the editor canvas and print output on a pure white paper background.

## 0.1.2

- Expand the fixed 720px writing column to a responsive layout capped at 1180px.
- Remove inherited box shadow, text shadow and filters from inline code.

## 0.1.1

- Remove SiYuan's inherited secondary bar from blockquotes and keep a single fine guide rule.
- Render editor tables with real table layout so columns fill the available width.
- Replace yellow table surfaces with white body cells and a neutral-gray header.
- Remove the red-circle annotation mapping from the SiYuan adapter.

## 0.1.0

- Preserve the local Typora Kami CSS as an unchanged source asset.
- Adapt Kami selectors to SiYuan Protyle without restyling the application shell.
- Change only the writing-paper background from `#fff8ed` to `#ffffff`.
