# Fog Harbor · Night Watch

**[Download the five-language edition (ZIP)](https://github.com/xs164787029-sketch/fog-harbor-puzzle/archive/refs/heads/main.zip)**

Extract the ZIP and open **PLAY.html** in a desktop browser. Pick a language from the globe menu at the top right. You can change languages at any point without losing a move. English opens first. No sign-in, download of additional assets or setup is required.

| Language | Open the game |
| --- | --- |
| English | Open **PLAY.html** and choose **How to play**. |
| 简体中文 | 解压后打开 **PLAY.html**，在右上角选「简体中文」，点「玩法说明」。 |
| 繁體中文 | 解壓縮後開啟 **PLAY.html**，在右上角選「繁體中文」，點「玩法說明」。 |
| 日本語 | 展開後に **PLAY.html** を開き、右上の「日本語」を選んで「遊び方」をご覧ください。 |
| Español | Descomprime el ZIP, abre **PLAY.html**, elige **Español** arriba a la derecha y pulsa **Cómo jugar**. |

![Night shift in Fog Harbor with five ships ready for a radio check](international.jpg)

## One puzzle, three independent files

Each of these files includes its own source, graphics and localized text. Open the extracted file locally. The file view on GitHub displays source code.

| File | Audience | What to do |
| --- | --- | --- |
| [PLAY.html](PLAY.html) | Players | Choose a ship and a berth. Select two docked ships to swap them. Satisfy every radio clue in both shifts. |
| [STARTER.html](STARTER.html) | Developers | Share this file alone for a blind coding task. Open **Development brief** for the controls and R1–R5. Implement `evaluate` and `action` in the script with ID `rules`, then remove `starter: true`. The starter intentionally leaves those two functions unfinished. |
| [REVIEW.html](REVIEW.html) | Reviewers | Choose **Reviewer guide** for a playthrough and the 100-point rubric. **Run all checks** resets this review page and replays both shifts in every language. Contains solutions. |

The original four-ship training puzzle and five-ship night shift use the same ship IDs A–E in every language. Only the display names change. Alternative starting languages can be selected by appending `#zh-Hans`, `#zh-Hant`, `#ja` or `#es` to the local HTML address.

## Reproducing the results

- The international edition uses native Canvas 2D and standard browser controls with no external requests. It needs JavaScript, ResizeObserver and HTML dialog support. Browser checks ran on Windows in Chromium over a loopback static preview. The local file protocol was not independently tested in that browser.
- **REVIEW.html** passed 8,349 assertions at desktop and narrow widths. This includes 8,143 rule checks and 206 control and language checks. The rule suite covers all 24 training arrangements and 120 night arrangements, with one solution per shift. The UI suite replays invalid checks, swaps, undo, language changes, conflicts, victory and reset.
- The layout was also checked with all five languages at widths of 320, 390, 616, 900 and 1280 pixels. The language selector preserves both shifts until the page reloads.
- For the modular source, run `node tests/check.cjs` from the extracted project root using Node.js 24. The original [verification matrix](verification.md) links each requirement to the test cases and evidence. The modular version and its original evidence are in Simplified Chinese. The international pages use the same rules and Canvas drawings.
- The new interface, translations, playable pages, tests and screenshot were made for this project with AI assistance. The same [source and usage terms](RIGHTS.md) apply to these additions, including permission for the commissioning party and end customer to use the material for AI training, evaluation and adaptation. No third-party asset pack or remote service is used.

[Original v1.0 ZIP](https://github.com/xs164787029-sketch/fog-harbor-puzzle/archive/0b6ab4ad6a2fea7d162a3e157bea121be9956436.zip) · [Original source at the fixed revision](https://github.com/xs164787029-sketch/fog-harbor-puzzle/tree/0b6ab4ad6a2fea7d162a3e157bea121be9956436)

---

## 雾港夜班 · 原版工程

下方是原版简体中文工程的使用说明。新版五语游戏请直接打开根目录的 **PLAY.html**，开发题和验收分别使用 **STARTER.html** 与 **REVIEW.html**。

一道中等难度的浏览器原生 Canvas 2D 推理解谜开发题。玩家是雾港值班员，先根据四封电报为教学船队排泊，再完成五船夜航。两个班次属于同一款游戏，包含独立起始工程、参考实现、可执行验收和 Agent 试玩方案。

![四船教学的初始界面](evidence/overview.png)

## 直接试玩

1. 完整解压 ZIP，保留目录层级。用桌面浏览器打开 [solution/index.html](solution/index.html)。请在本地文件夹中打开，仓库页面只显示源码。
2. 点下方船只，再点海面上的泊位。点两艘已停靠的船可以交换位置。未停靠的船移入已占用的泊位时，旧船回到待命状态。
3. 点“核对电报”查看结果。对勾表示符合，叉号表示冲突。所有电报都成立才通关。选“进入夜航”继续，或用顶部按钮切换班次。“重新排泊”清空当前班次。
4. 键盘可用 A–E 选船，1–5 选泊位，Esc 取消，Enter 核对。Tab 导航时，Enter 或空格激活焦点按钮。关闭或刷新页面会清空进度。

## 运行与复现

| 目标 | 使用方式 | 通过条件 |
| --- | --- | --- |
| 分发给答题者 | 仅提供 [需求](requirements.md) 与 [starter](starter/index.html) 整个目录 | 两种港景和船只可见，有待实现接口，起始工程无答案依赖 |
| 审阅参考解 | 打开 [solution/index.html](solution/index.html) | 鼠标或键盘可完成两班并重玩 |
| 浏览器自测 | 打开 [tests/index.html](tests/index.html)，点“运行全部测试” | 13 组通过，含 8,169 项断言。可再次运行 |
| 命令行自测 | 在本文件所在目录执行 `node tests/check.cjs` | 8 组通过，含 8,143 项断言，进程退出码 0 |
| 验证失败报告 | 执行 `node tests/check.cjs --demonstrate-failure` | 仅本次内存中的测试副本被注入一个错误，应报告 T07 的 ABCDE，退出码 1。原文件不变 |

实测环境为 Windows、Chromium 内核浏览器（报告 Chrome/159.0.0.0）和 Node.js v24.18.1。桌面浏览器须启用 JavaScript 和 Canvas 2D，具备 ResizeObserver 与现代 JavaScript 语法支持。画面采用系统中文字体。Node.js 只用于命令行验收。无需 npm、第三方包、账号、密钥或外部网络。

工程使用相对路径和传统脚本，可作为静态文件分发。受试浏览器的自动化环境限制了直接访问本地文件协议，实际图形验收通过本机回环地址加载相同静态文件。可选的等价复现方式是在本目录执行 `python -m http.server 8080 --bind 127.0.0.1`（如已安装 Python 3），再在浏览器访问 `http://127.0.0.1:8080/solution/index.html` 或 `http://127.0.0.1:8080/tests/index.html`。按 Ctrl+C 结束预览。此方式无需互联网。

## 工程导航

- [原始需求](requirements.md) 给出场景、输入约束、全部电报和目标行为，不包含通关排列。
- `starter/` 和 `solution/` 分别自带入口、样式、图形、视图与规则模块。两者均可单独拷贝。答题者只需实现起始工程 `logic.js` 的两个待办接口并去掉 `starter: true`。禁止把答案写成固定的通关字符串。
- `tests/suite.js` 用独立的字符串模式判定电报，枚举所有排列并重放操作。`tests/browser.js` 另测实际控件和画面。若评估另一份兼容实现，将本工程复制到新目录，在副本中用待测的完整工程替换 `solution/`，保留文件名、函数签名和控件标识。
- [Agent 试玩与评分](playtest.md) 和 [验收对照表](verification.md) 供评测者使用，包含谜底。盲测时不向答题者提供测试文件、参考解、评分答案或证据。
- [设计改版与实测记录](development.md) 记录开发步骤、发现的问题及修正。[来源与许可](RIGHTS.md) 列出代码、素材和训练、评测、改写权限。

