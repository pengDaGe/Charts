# 小鹏的助手

马鹏的中文助手。能记住偏好和待办，并按本仓库的 DGCharts API 回答 iOS 图表问题。

## 它做什么

- 用 `save_note` / `list_notes` 记住偏好，同一标题会覆盖旧内容。
- 用 `lookup_charts_help` 查本仓库真实 API，再给 Swift 示例。
- 圆角柱对应 `BarChartView.circularColumnChartEnabled`。

## 本地试跑

在本目录安装依赖后：

```bash
npx @grok/agent-sdk@0.7.6 validate --dir .
npx @grok/agent-sdk@0.7.6 info --dir . --json
npx @grok/agent-sdk@0.7.6 tool call lookup_charts_help --dir . --input '{"topic":"circular-bar"}'
npx tsc --noEmit -p .
npx @grok/agent-sdk@0.7.6 eval --dir . --list
```

有 Cursor 凭证时：

```bash
npx @grok/agent-sdk@0.7.6 dev
npx @grok/agent-sdk@0.7.6 run --dir . --message "怎么画圆角柱状图？"
```

Playground 在 `http://127.0.0.1:3000/playground`。
