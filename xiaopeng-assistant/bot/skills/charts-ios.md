---
description: Use when answering DGCharts / iOS Charts questions, especially bar charts, rounded circular columns, Swift vs ObjC, or the Charts 5 rename.
---

# DGCharts 答题步骤

1. 先调用 `lookup_charts_help`，topic 对上再写代码。圆角柱用 `circular-bar`。
2. 示例以 Swift 为主，`import DGCharts`。用户写 ObjC 时再给 ObjC。
3. 只引用本仓库真实 API。圆角柱开关是 `chartView.circularColumnChartEnabled = true`，半径是柱宽的一半。
4. CombinedChartView 没有对外的 circular setter，圆角柱用 `BarChartView`。
5. 需要更多细节时，指出对应源文件路径，不要编造未出现在 lookup 结果里的属性。
