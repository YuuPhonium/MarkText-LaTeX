# MarkText LaTeX

[简体中文](https://github.com/YuuPhonium/MarkText-LaTeX#marktext-latex) · [English on the project homepage](https://github.com/YuuPhonium/MarkText-LaTeX#english)

MarkText LaTeX is an independent Windows build of [MarkText 0.24.0](https://github.com/marktext/marktext/releases/tag/v0.24.0). It keeps your notes in local Markdown files and adds LaTeX command suggestions, Tab navigation through formula arguments, and file shortcuts in the title bar.

**[Download for Windows x64](https://github.com/YuuPhonium/MarkText-LaTeX/releases/latest)** · [Upstream project](https://github.com/marktext/marktext) · [Upstream README](README.upstream.md) · [MIT license](LICENSE)

## Try a fraction

1. Download the archive ending in `win-x64.zip` from Releases. Extract the entire folder.
2. Open `MarkText LaTeX.exe`. You can pin it to the taskbar or create a desktop shortcut.
3. Press `Ctrl + Alt + N` to start a display equation. Type `\fr` and press `Tab`.
4. Type `x+1` in the numerator. Press `Tab`, type `y` in the denominator, and press `Tab` once more to move past the fraction.

The result in your Markdown file is `\frac{x+1}{y}`. You can nest commands, too. Try typing `\sq` inside the numerator and press `Tab` to insert a square root.

## Write equations

The regular editor and source mode (`Ctrl + E`) share a local catalog. The initial release includes 285 suggestions with Chinese descriptions and KaTeX previews. Completion works offline without a separate TeX installation.

| Action | Shortcut |
| --- | --- |
| Insert inline math | `Ctrl + Shift + M` |
| Insert a display equation | `Ctrl + Alt + N` |
| Show commands inside math | Type `\` |
| Browse suggestions | `↑`, `↓`, or the mouse wheel |
| Insert a suggestion outside a table or in source mode | `Tab`, `Enter`, or click |
| Insert a suggestion in a rich-text table cell | `Enter` or click |
| Move to the next or previous argument | `Tab` or `Shift + Tab` |
| Dismiss suggestions and exit argument navigation | `Esc` |

In a table cell, typing `\fr` in inline math and pressing `Tab` keeps the text and moves one cell to the right. Press `Enter` to accept the fraction instead. Then `Tab` and `Shift + Tab` move between arguments. Press `Esc` to return to cell navigation.

Tab moves past the command after the last argument. The editor tracks argument positions in memory and saves ordinary Markdown. Prose, lists, and code blocks keep their usual keyboard behavior.

## Work with file paths

In the custom Windows title bar, hover over a saved document's breadcrumb to see its full path. Click to copy the path, including the filename. Right-click to select the file in File Explorer. Drag an empty area of the title bar to move the window. Save a new note once to enable these actions.

## Install and update

The portable Windows x64 build is unsigned. It stores settings separately in `%APPDATA%\MarkText LaTeX` by default. You can keep the original MarkText installed alongside this edition. To avoid conflicting edits, close a document in one editor before opening it in the other.

To update, save your notes and quit the application. Extract the new release into a fresh directory and update your shortcut. Keep the executable with its supporting files. Get updates from this repository's Releases page. The upstream updater is disabled in this edition.

## Build from source

Use Node.js 24 and pnpm 10.33.4 on Windows x64. Extract the [upstream 0.24.0 Windows x64 archive](https://github.com/marktext/marktext/releases/download/v0.24.0/marktext-win-x64-0.24.0.zip) or this fork's 0.24.0 x64 package. Set `MARKTEXT_BASE` to the directory containing the executable and the `resources` folder. This supplies a matching Electron runtime and native modules.

Run these commands at the repository root.

```powershell
$env:MARKTEXT_BASE = 'C:\Tools\MarkText'
pnpm --filter "marktext..." --filter marktext-monorepo --filter muya-e2e install --frozen-lockfile --ignore-scripts
pnpm run typecheck
pnpm -C packages/desktop exec vitest run test/unit/specs/latex-completion.spec.ts test/unit/specs/latex-tab-stops.spec.ts test/unit/specs/title-bar-file-path.spec.ts
pnpm run build:latex:win
```

The script compiles the main process, preload code, and renderer. It leaves the base package untouched and writes a new application to `dist/latex-*/MarkText LaTeX`. Distribute only that application folder.

- [Command catalog](packages/desktop/src/renderer/src/latex/catalog.ts) defines commands, preview samples, and argument positions.
- [Editor adapters](packages/desktop/src/renderer/src/latex/editors.ts) connect Muya and CodeMirror to the completion controller.
- [Title bar button](packages/desktop/src/renderer/src/components/titleBar/filePathButton.vue) uses the existing clipboard and file location APIs.
- [Windows build script](scripts/package-latex-win.mjs) assembles the portable application.

## Credits

Thanks to Luo Ran and the MarkText contributors. This fork retains the upstream [MIT license](LICENSE). Contributions are welcome through [pull requests](https://github.com/YuuPhonium/MarkText-LaTeX/pulls).
