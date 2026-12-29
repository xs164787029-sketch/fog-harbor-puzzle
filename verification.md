# 需求、验收动作与证据

## 验收入口

从项目根目录运行 `node tests/check.cjs`。检查失败时会打印步骤、期望与实际值，进程返回非零退出码。[浏览器验收页](tests/index.html) 加载与参考游戏相同的显示、绘制及规则脚本，点击“运行全部测试”可复核下列 T 和 B 组。P 编号见 [试玩方案](playtest.md)。

## 验收对照表

| 需求 | 如何验证 | 达标条件 | 实测证据 |
| --- | --- | --- | --- |
| R1 场景、素材、起始框架 | 单独打开两工程，T01、B01、B04 | 起始工程显示初始港景与待实现提示。参考工程两班分别为 4、5 泊位和同数的船、电报；Canvas 有真实绘制 | [需求](requirements.md) · [起始](starter/index.html) · [成品](solution/index.html) · [初始画面](evidence/overview.png) |
| R2 选船、换位、撤销、边界 | T02、T03、T08、B02、P01–02 | 取消与非法输入不改船序。移位、替换、换位、撤销不重复船只，1,200 次固定种子动作保持不变量 | [命令行实测](evidence/check.log) |
| R2 键鼠、班次保留与锁定 | T04–05、B03–05、P04–09 | 换位后回车核对，切换保留两班进度，过关锁定，重置只清空当前班 | [交互验收](evidence/browser-tests.png) · [试玩记录](development.md) |
| R3 教学关 | T04、T06、P03–04 | 24 种逐条及最终结果均与独立判定器一致。仅 CDAB 成立。删单条的解数依次为 3、2、2、2 | [冲突 02](evidence/training-conflict.png) · [通过](evidence/training-cleared.png) |
| R3 夜航关 | T05、T07、P05–08 | 120 种逐条与独立判定器一致。仅 BAECD 成立。删单条的解数为 3、2、6、5、5 | [冲突 04](evidence/night-conflict.png) · [通过](evidence/night-cleared.png) |
| R4 未满、冲突、修正与重玩 | T01、T04–05、B01–05、P01–09 | 未满不计次，冲突不误判，修正后旧标记消失。ACBED 的 01、02、03、05 同时报错。重置后次数为 0 | [浏览器实测](evidence/browser-tests.png) |
| R4 环境与验证器 | 按 README 重跑命令行与浏览器验收 | 无第三方依赖。正常命令返回 0。仅在演示故障模式对主关 ABCDE 翻转第一个判定，T07 报告期望与实测不符并返回 1 | [运行说明](README.md) · [通过日志](evidence/check.log) · [预期失败日志](evidence/negative.log) |
| R5 权利与来源 | 核对文件清单、素材实现与许可 | 无第三方素材依赖、凭据和个人数据。具备明确的模型训练、评测与改写授权 | [来源表与许可](RIGHTS.md) · [AI 辅助记录](development.md) |

## 验收时需区分的两个结果

游戏中出现冲突是预期行为。例如 DCAB 显示第 02 封冲突，说明游戏正确拒绝了错误排列。正常测试日志中该项应为 PASS。

负对照命令 `node tests/check.cjs --demonstrate-failure` 则故意在内存副本中翻转一位规则结果。它必须失败，用于证实测试器可以发现真实偏差。该命令不会写入源码，也不会改变下一次正常运行。
