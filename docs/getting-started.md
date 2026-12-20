# THEM Hardware 快速上手

## 核对 I²C 传感器连接

准备好包含器件型号和网络标号的原理图页、对应封装的数据手册及版本。在新会话里选择 THEM Hardware，附上相关文件或路径。以下三个请求可以分别使用。

### 1. 原理图功能引脚分析

> 检查这张原理图的 I²C 连接，列出引脚、电源域、上拉和待确认项。

参考入口 [schematic-pinmap-analyzer](../skills/schematic-pinmap-analyzer/SKILL.md)

### 2. 芯片资料查找

> 按芯片完整料号核对数据手册、勘误和 SDK 来源，注明版本。

参考入口 [chip-resource-finder](../skills/chip-resource-finder/SKILL.md)

### 3. 芯片驱动手册解析

> 从我提供的芯片手册提取复位时序和寄存器默认值，每项附页码。

参考入口 [chip-driver-manual](../skills/chip-driver-manual/SKILL.md)

## 核对第一个示例

按网络列出引脚、供电域、上拉依据和待测项；每个结论带手册页码或原理图位置。

抽查 SDA 与 SCL 的引脚编号及上拉电源。图中缺少阻值时应标为待确认。

需要能辨认料号和网络名的原始资料。查询厂商网站需网络权限，离线可直接提供 PDF 页和版本。

[全部技能](skills.md) · [协作和依赖](../README.md)
