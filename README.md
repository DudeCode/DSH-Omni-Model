# DSH Omni Model

![插件版本](https://img.shields.io/badge/version-0.1.0-blue) ![DSH 适配版本](https://img.shields.io/badge/DSH-0.2.2--rc.5-5865F2)

DSH 模型选择增强插件。把分散在各个渠道中的同一模型聚合到一起，按「公司 → 模型 → 渠道」快速查找与切换。

![DSH Omni Model 界面预览](docs/images/model-selector.png)

## 更清爽的模型选择

接入的渠道越多，模型列表里的重复名称就越多。Omni Model 将同一基础型号收进一行，把渠道、倍率和日期等信息留在二级菜单。找模型时少翻几页，换渠道时也有清楚的入口。

- **同型号聚合**：同一模型在多个渠道中只占一个一级条目，显示可选渠道数量。
- **公司筛选**：点击 OpenAI、Anthropic · Claude、Google · Gemini、DeepSeek 等按钮，快速缩小范围。
- **模型搜索**：支持模型名称与公司名称，筛选后继续搜索。
- **侧边渠道菜单**：悬停或点击模型展开，点击渠道完成切换；当前选择显示勾选标记。
- **完整渠道信息**：保留原始条目名称，菜单随最长文字调整宽度，并适应窗口边界。
- **目录自动更新**：参考 OpenRouter 标准模型目录，每 6 小时按需更新，离线时使用缓存。

## 一个模型，多种渠道

```text
GLM 5.2
  ├─ 渠道 A · GLM 5.2
  ├─ 渠道 B · GLM-5.2-ArkTS-SPARK
  └─ 渠道 C · GLM 5.2 · 0.59×
```

一级列表聚合基础型号，二级列表保留每个渠道的原始名称与入口。日期快照和渠道附加后缀可归到同一型号，Pro、Flash、FlashX 等型号差异继续区分。

## 安装

当前版本通过本地插件包安装，客户端文件已包含在项目中，无需编译。

将项目下载到本地后，用实际路径替换下方目录：


```powershell
dsh plugin --profile desktop add "D:/Plugins/dsh-omni-model"
```

安装完成后重新启动 DSH Desktop。手动安装、更新与卸载见 [安装说明](docs/installation.md)。

## 版本与兼容性

| 项目 | 版本 / 状态 |
| --- | --- |
| 插件版本 | **0.1.0** |
| 当前适配的 DSH 版本 | **0.2.2-rc.5** |
| 已使用环境 | Windows · DSH Desktop |
| 其他 DSH 版本与平台 | 尚未验证 |

版本号以 [包清单](package.json) 为准。当前兼容记录仅覆盖上述 DSH 版本，暂不声明最低兼容版本或更广的版本范围。

## 使用

点击会话输入框旁的模型按钮，选择公司或搜索模型，随后在侧边菜单点击目标渠道即可。

仅展示 DSH 中已配置的模型。标准名称来自 [OpenRouter Models API](https://openrouter.ai/api/v1/models)，未匹配的模型仍会保留。切换使用原始模型 ID，名称整理只影响菜单展示。
