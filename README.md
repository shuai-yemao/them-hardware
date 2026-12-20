# THEM Hardware

**当前版本 1.1.0** · [自动发布与恢复](docs/release.md)

THEM Hardware 管理嵌入式硬件资料、芯片驱动依据、硬件方案与原理图分析。插件 ID 为 `them-hardware`，包含 6 个 Skills。

| Skill | 功能 |
|---|---|
| `chip-driver-manual` | 从芯片手册、SDK 和寄存器资料提取驱动参数。 |
| `chip-resource-finder` | 查找并核实芯片手册、SDK、例程和勘误。 |
| `prd-to-hardware-solution` | 将 PRD 转为硬件架构、器件选型与验证方案。 |
| `schematic-pinmap-analyzer` | 从原理图提取引脚、电平及驱动约束。 |
| `parsed-chip-datasheet` | 在已解析的芯片资料中定位具体事实。 |`n| `hardware-solution` | 设计嵌入式硬件方案并输出验证计划。 |

安装：`codex plugin marketplace add shuai-yemao/them-hardware`，再安装 `them-hardware@them-hardware`。Cursor 可将仓库放入本地插件目录。Skill ID 与迁移前保持一致；各 Skill 的正文和随附资源原样保留。

本仓库在 `develop` 分支建立；公开远端为 `shuai-yemao/them-hardware`。

## Core Skill commands

Cursor: /use-hardware-prd-to-hardware-solution, /use-hardware-schematic-pinmap-analyzer, /use-hardware-chip-resource-finder

Codex: invoke $prd-to-hardware-solution, $schematic-pinmap-analyzer, $chip-resource-finder

