# 安装 THEM Hardware

1. 用 `codex --version` 确认 CLI 可用。用 `codex plugin marketplace list` 核对已有来源。同名市场已存在时先看[迁移说明](migration.md)。
2. 在终端添加 Git 市场。默认分支和正式来源都是 main。

```sh
codex plugin marketplace add shuai-yemao/them-hardware --ref main
```

3. 在 Codex 插件目录搜索 THEM Hardware，确认开发者 TNSH、插件 ID `them-hardware` 和 [main 清单](https://github.com/shuai-yemao/them-hardware/blob/main/.codex-plugin/plugin.json) 的版本，选择安装。
4. 新建会话，打开[示例](getting-started.md)。应能选择 `schematic-pinmap-analyzer`。选择插件后发送示例，检查输入和输出是否对应。

## 更新

进入插件管理的「市场」页，在 THEM Hardware 所在行点击「升级」。回到已安装插件，核对版本、中文简介与 6 个注册入口。新会话仍为旧版时按[排障步骤](troubleshooting.md)检查。

需要能辨认料号和网络名的原始资料。查询厂商网站需网络权限，离线可直接提供 PDF 页和版本。
