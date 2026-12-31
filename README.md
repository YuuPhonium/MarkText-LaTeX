# MarkText LaTeX

**简体中文** · [English](README.en.md)

基于 [MarkText 0.24.0](https://github.com/marktext/marktext/releases/tag/v0.24.0) 的 Windows 桌面版。保留本地 Markdown 文件和原有编辑方式，增加公式命令补全、参数跳转和标题栏路径操作。

**[下载 Windows x64 版](https://github.com/MengYaNanGit/MarkText-LaTeX/releases/latest)** · [上游项目](https://github.com/marktext/marktext) · [上游文档](README.upstream.md) · [MIT 许可证](LICENSE)

A Windows fork of MarkText with local LaTeX command suggestions, Tab navigation through arguments and one-click file path actions.

## 快速开始

1. 从 Releases 下载文件名以 `win-x64.zip` 结尾的压缩包，解压整个文件夹。
2. 运行 `MarkText LaTeX.exe`。可以将它固定到任务栏或创建桌面快捷方式。
3. 按 `Ctrl + Alt + N` 新建公式块。输入 `\fr`，按 `Tab`，输入 `x+1`，再按 `Tab` 输入 `y`。

这时文档中会得到 `\frac{x+1}{y}`。分子里也可以继续输入 `\sq`，用 Tab 插入平方根。

## 公式编辑

普通编辑和源码模式（`Ctrl + E`）共用一份本地词表。首个版本提供 285 个候选项，包含中文说明和 KaTeX 示例。补全过程无需联网，无需额外安装 TeX。

| 操作 | 按键 |
| --- | --- |
| 插入行内公式 | `Ctrl + Shift + M` |
| 插入独立公式 | `Ctrl + Alt + N` |
| 在公式里显示候选 | 输入半角 `\` |
| 浏览候选 | `↑`、`↓` 或滚轮 |
| 接受候选 | `Tab`、`Enter` 或鼠标单击 |
| 跳到下一个或上一个参数 | `Tab`、`Shift + Tab` |
| 关闭提示、退出参数跳转 | `Esc` |

Tab 在最后一个参数处会将光标移到命令之后。参数位置只在编辑时记录，保存的文件仍然是普通 Markdown。正文、列表和代码块保留原来的按键行为。

## 标题栏

使用 Windows 自定义标题栏时，把鼠标停在已保存文件的路径上可查看完整位置。单击复制完整路径，右键在资源管理器中选中文件。两侧空白区域可以拖动窗口。新笔记需要先保存一次。

## 版本和数据

这是独立维护的非官方构建，当前提供未签名的 Windows x64 便携包。程序设置默认保存在 `%APPDATA%\MarkText LaTeX`。可以与原版共存。为避免写入冲突，不要同时用两个窗口修改同一个文件。

更新时请先保存笔记、退出程序，再将新版本解压到新目录。不要单独移动可执行文件。增强版从本仓库的 Releases 分发，原版自动更新不适用于此构建。

## 从源码构建

在 Windows x64 上准备 Node.js 24 和 pnpm 10.33.4。为复用与 Electron 版本匹配的原生模块，先解压 [上游 0.24.0 Windows x64 ZIP](https://github.com/marktext/marktext/releases/download/v0.24.0/marktext-win-x64-0.24.0.zip) 或本项目的 0.24.0 x64 包。将 `MARKTEXT_BASE` 指向包含可执行文件和 `resources` 的目录。

```powershell
$env:MARKTEXT_BASE = 'C:\Tools\MarkText'
pnpm --filter "marktext..." --filter marktext-monorepo --filter muya-e2e install --frozen-lockfile --ignore-scripts
pnpm run typecheck
pnpm -C packages/desktop exec vitest run test/unit/specs/latex-completion.spec.ts test/unit/specs/latex-tab-stops.spec.ts test/unit/specs/title-bar-file-path.spec.ts
pnpm run build:latex:win
```

脚本会编译主进程、预加载脚本和编辑界面，并在 `dist/latex-*/MarkText LaTeX` 下生成独立程序。只需要分发该文件夹。原生模块和运行时来自指定的基础包，构建过程不会修改它。

- [命令词表](packages/desktop/src/renderer/src/latex/catalog.ts) 收录命令、显示示例和参数位置。
- [编辑器适配](packages/desktop/src/renderer/src/latex/editors.ts) 连接 Muya 与 CodeMirror。
- [标题栏按钮](packages/desktop/src/renderer/src/components/titleBar/filePathButton.vue) 使用已有剪贴板和文件定位接口。
- [Windows 打包脚本](scripts/package-latex-win.mjs) 生成独立版目录。

## 致谢

感谢 Luo Ran 和 MarkText 贡献者。此分支遵循上游 [MIT 许可证](LICENSE)。欢迎通过 [Pull Requests](https://github.com/MengYaNanGit/MarkText-LaTeX/pulls) 提交改进。
