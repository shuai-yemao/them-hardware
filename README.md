# THEM Hardware

**当前版本 1.1.1** · [自动发布与恢复](docs/release.md)

从芯片手册和原理图提取引脚、电平与驱动约束。

[安装](docs/installation.md) · [快速上手](docs/getting-started.md) · [技能清单](docs/skills.md) · [迁移](docs/migration.md) · [排障](docs/troubleshooting.md) · [开发](docs/development.md) · [更新记录](CHANGELOG.md) · [MIT 许可](LICENSE)

![功能示意 · 核对 I²C 传感器连接](assets/previews/hardware.png)

按器件完整料号查找数据手册、勘误与 SDK，核对封装、引脚复用和总线时序。把原理图网络与驱动配置逐项对应，标出资料冲突、缺失页和仍需测量的电气条件。

## 在 Codex 中安装

首次添加正式市场，只需运行一次。已有旧版请先看[迁移表](docs/migration.md)。

```sh
codex plugin marketplace add shuai-yemao/them-hardware --ref main
```

在「插件 → 浏览目录」搜索 **THEM Hardware**，确认开发者 TNSH，选择「安装插件」。新建会话，选择该插件并试试下面的请求。

> 检查这张原理图的 I²C 连接，列出引脚、电源域、上拉和待确认项。

按网络列出引脚、供电域、上拉依据和待测项；每个结论带手册页码或原理图位置。

[查看 6 个技能及适用场景](docs/skills.md) · [更多示例](docs/getting-started.md)

## 依赖与协作

以下组合由你按任务选择，不会自动安装其他插件。

| 任务 | 插件 | 能力依据 | 使用条件或缺少时的处理 |
|---|---|---|---|
| 核对 I²C 传感器连接 | 本插件可独立使用 | [schematic-pinmap-analyzer](skills/schematic-pinmap-analyzer/SKILL.md) | 需要能辨认料号和网络名的原始资料。查询厂商网站需网络权限，离线可直接提供 PDF 页和版本。 |
| 把引脚映射到板级代码 | [THEM Architecture](https://github.com/shuai-yemao/them-architecture#readme)（可选） | [impl_board](https://github.com/shuai-yemao/them-architecture/blob/main/skills/impl_board/SKILL.md) | 交付引脚表，暂不生成板级绑定 |
| 交接上板验收项 | [THEM Verification](https://github.com/shuai-yemao/them-verification#readme)（可选） | [embedded-test-documentation](https://github.com/shuai-yemao/them-verification/blob/main/skills/embedded-test-documentation/SKILL.md) | 输出待测电压与信号清单，实测结果留空 |

## 更新与常见问题

**如何更新？** 在「插件 → 市场」找到 THEM Hardware，点击「升级」，新建会话核对版本和技能。

**为何仍看到旧版？** 先核对市场是否固定在 develop，再检查是否选中了旧插件。参考[安装排障](docs/troubleshooting.md)。

THEM Hardware 管理嵌入式硬件资料、芯片驱动依据、硬件方案与原理图分析。插件 ID 为 `them-hardware`，包含 6 个 Skills。

| Skill | 功能 |
|---|---|
| `chip-driver-manual` | 从芯片手册、SDK 和寄存器资料提取驱动参数。 |
| `chip-resource-finder` | 查找并核实芯片手册、SDK、例程和勘误。 |
| `prd-to-hardware-solution` | 将 PRD 转为硬件架构、器件选型与验证方案。 |
| `schematic-pinmap-analyzer` | 从原理图提取引脚、电平及驱动约束。 |
| `parsed-chip-datasheet` | 在已解析的芯片资料中定位具体事实。 |
| `hardware-solution` | 设计嵌入式硬件方案并输出验证计划。 |

Cursor 可将仓库放入本地插件目录。Skill ID 与迁移前保持一致；保留原有技能正文，补齐中文展示信息。

## 常用命令

Cursor 命令 /use-hardware-prd-to-hardware-solution, /use-hardware-schematic-pinmap-analyzer, /use-hardware-chip-resource-finder

Codex 可直接调用 $prd-to-hardware-solution, $schematic-pinmap-analyzer, $chip-resource-finder
