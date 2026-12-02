export const CHART_TOPICS = [
  "install",
  "bar",
  "circular-bar",
  "line",
  "pie",
  "combined",
  "horizontal-bar",
  "radar",
  "scatter",
  "candle",
  "bubble",
  "migration",
] as const;

export type ChartTopic = (typeof CHART_TOPICS)[number];

export type ChartTopicGuide = {
  topic: ChartTopic;
  title: string;
  summary: string;
  sourceFiles: string[];
  snippet: string;
};

const GUIDES: Record<ChartTopic, ChartTopicGuide> = {
  install: {
    topic: "install",
    title: "接入 DGCharts",
    summary:
      "本仓库 5.x 模块名是 DGCharts，避免和 Apple Swift Charts 冲突。iOS/tvOS ≥ 12，macOS ≥ 10.13，Swift 5.7 / Xcode 14。Swift Package 产品名 DGCharts，源码在 Source/Charts。",
    sourceFiles: ["Package.swift", "DGCharts.podspec", "README.md"],
    snippet: `import DGCharts

// SPM: 加本仓库，选产品 DGCharts
// CocoaPods: pod 'DGCharts'
// 把 DGCharts.xcodeproj 拖进工程后，在 Frameworks 里 Embed DGCharts.framework`,
  },
  bar: {
    topic: "bar",
    title: "柱状图 BarChartView",
    summary:
      "BarChartView 继承 BarLineChartViewBase。数据用 BarChartDataEntry + BarChartDataSet + BarChartData。常用开关：drawValueAboveBarEnabled、drawBarShadowEnabled、fitBars、highlightFullBarEnabled。分组柱调用 groupBars(fromX:groupSpace:barSpace:)。",
    sourceFiles: [
      "Source/Charts/Charts/BarChartView.swift",
      "Source/Charts/Data/Implementations/Standard/BarChartDataSet.swift",
      "ChartsDemo-iOS/Swift/Demos/BarChartViewController.swift",
    ],
    snippet: `import DGCharts

let entries = (0..<7).map { i in
    BarChartDataEntry(x: Double(i), y: Double.random(in: 10...80))
}
let set = BarChartDataSet(entries: entries, label: "销量")
set.colors = [NSUIColor.systemBlue]
let data = BarChartData(dataSet: set)
data.barWidth = 0.6

chartView.fitBars = true
chartView.xAxis.labelPosition = .bottom
chartView.leftAxis.axisMinimum = 0
chartView.rightAxis.enabled = false
chartView.data = data`,
  },
  "circular-bar": {
    topic: "circular-bar",
    title: "圆角 / 圆形柱状图",
    summary:
      "本仓库在 BarChartView 上加了 circularColumnChartEnabled。打开后，BarChartRenderer 用 UIBezierPath(roundedRect:cornerRadius:) 画柱，cornerRadius = 柱宽/2，视觉上是胶囊柱，并带一层很淡的阴影。CombinedChartView 目前只有 isCircularColumnChart 只读属性，没有对外 setter；圆角柱请用 BarChartView。",
    sourceFiles: [
      "Source/Charts/Charts/BarChartView.swift",
      "Source/Charts/Renderers/BarChartRenderer.swift",
      "Source/Charts/Renderers/CombinedChartRenderer.swift",
    ],
    snippet: `import DGCharts

let entries = [
    BarChartDataEntry(x: 0, y: 32),
    BarChartDataEntry(x: 1, y: 58),
    BarChartDataEntry(x: 2, y: 41),
]
let set = BarChartDataSet(entries: entries, label: "完成量")
let data = BarChartData(dataSet: set)
data.barWidth = 0.45

chartView.circularColumnChartEnabled = true
chartView.fitBars = true
chartView.drawBarShadowEnabled = false
chartView.data = data`,
  },
  line: {
    topic: "line",
    title: "折线图 LineChartView",
    summary:
      "LineChartView + LineChartDataSet。可画折线、填充、圆点。平滑曲线用 mode = .cubicBezier。数据入口是 ChartDataEntry。",
    sourceFiles: [
      "Source/Charts/Charts/LineChartView.swift",
      "Source/Charts/Data/Implementations/Standard/LineChartDataSet.swift",
    ],
    snippet: `import DGCharts

let entries = (0..<10).map { i in
    ChartDataEntry(x: Double(i), y: sin(Double(i)))
}
let set = LineChartDataSet(entries: entries, label: "趋势")
set.mode = .cubicBezier
set.drawCirclesEnabled = true
set.drawValuesEnabled = false
chartView.data = LineChartData(dataSet: set)`,
  },
  pie: {
    topic: "pie",
    title: "饼图 PieChartView",
    summary:
      "PieChartView + PieChartDataSet。用 PieChartDataEntry(value:label:)。可设 holeRadiusPercent、drawHoleEnabled、centerText。",
    sourceFiles: [
      "Source/Charts/Charts/PieChartView.swift",
      "Source/Charts/Data/Implementations/Standard/PieChartDataSet.swift",
    ],
    snippet: `import DGCharts

let entries = [
    PieChartDataEntry(value: 40, label: "A"),
    PieChartDataEntry(value: 25, label: "B"),
    PieChartDataEntry(value: 35, label: "C"),
]
let set = PieChartDataSet(entries: entries, label: "占比")
chartView.drawHoleEnabled = true
chartView.holeRadiusPercent = 0.45
chartView.data = PieChartData(dataSet: set)`,
  },
  combined: {
    topic: "combined",
    title: "组合图 CombinedChartView",
    summary:
      "一张图同时画 bar / line / scatter / candle / bubble。数据对象是 CombinedChartData。drawOrder 控制图层前后。highlightFullBarEnabled 默认 true。圆角柱 setter 只在 BarChartView 上，不在 CombinedChartView。",
    sourceFiles: [
      "Source/Charts/Charts/CombinedChartView.swift",
      "Source/Charts/Data/Implementations/Standard/CombinedChartData.swift",
    ],
    snippet: `import DGCharts

let barSet = BarChartDataSet(entries: [
    BarChartDataEntry(x: 0, y: 20),
    BarChartDataEntry(x: 1, y: 35),
], label: "柱")
let lineSet = LineChartDataSet(entries: [
    ChartDataEntry(x: 0, y: 18),
    ChartDataEntry(x: 1, y: 40),
], label: "线")

let data = CombinedChartData()
data.barData = BarChartData(dataSet: barSet)
data.lineData = LineChartData(dataSet: lineSet)
chartView.data = data`,
  },
  "horizontal-bar": {
    topic: "horizontal-bar",
    title: "条形图 HorizontalBarChartView",
    summary:
      "HorizontalBarChartView 把柱横过来画。数据结构和 BarChartView 相同。Y 轴在底部方向上表现不同，注意 axisMinimum 和 valueFormatter。",
    sourceFiles: ["Source/Charts/Charts/HorizontalBarChartView.swift"],
    snippet: `import DGCharts

let set = BarChartDataSet(entries: [
    BarChartDataEntry(x: 0, y: 12),
    BarChartDataEntry(x: 1, y: 28),
], label: "横向")
chartView.data = BarChartData(dataSet: set)`,
  },
  radar: {
    topic: "radar",
    title: "雷达图 RadarChartView",
    summary: "RadarChartView + RadarChartDataEntry。适合多维评分。X 轴标签用 xAxis.valueFormatter。",
    sourceFiles: ["Source/Charts/Charts/RadarChartView.swift"],
    snippet: `import DGCharts

let set = RadarChartDataSet(entries: [
    RadarChartDataEntry(value: 80),
    RadarChartDataEntry(value: 60),
    RadarChartDataEntry(value: 90),
], label: "能力")
chartView.data = RadarChartData(dataSet: set)`,
  },
  scatter: {
    topic: "scatter",
    title: "散点图 ScatterChartView",
    summary: "ScatterChartView + ScatterChartDataSet。用 ChartDataEntry。可改 scatterShape。",
    sourceFiles: ["Source/Charts/Charts/ScatterChartView.swift"],
    snippet: `import DGCharts

let set = ScatterChartDataSet(entries: [
    ChartDataEntry(x: 1, y: 2),
    ChartDataEntry(x: 2, y: 5),
], label: "点")
chartView.data = ScatterChartData(dataSet: set)`,
  },
  candle: {
    topic: "candle",
    title: "K 线图 CandleStickChartView",
    summary:
      "CandleStickChartView + CandleChartDataEntry(x:shadowH:shadowL:open:close:)。适合行情。",
    sourceFiles: ["Source/Charts/Charts/CandleStickChartView.swift"],
    snippet: `import DGCharts

let set = CandleChartDataSet(entries: [
    CandleChartDataEntry(x: 0, shadowH: 110, shadowL: 90, open: 95, close: 105),
], label: "K")
chartView.data = CandleChartData(dataSet: set)`,
  },
  bubble: {
    topic: "bubble",
    title: "气泡图 BubbleChartView",
    summary: "BubbleChartView + BubbleChartDataEntry(x:y:size:)。size 控制气泡半径。",
    sourceFiles: ["Source/Charts/Charts/BubbleChartView.swift"],
    snippet: `import DGCharts

let set = BubbleChartDataSet(entries: [
    BubbleChartDataEntry(x: 0, y: 10, size: 8),
    BubbleChartDataEntry(x: 1, y: 20, size: 14),
], label: "气泡")
chartView.data = BubbleChartData(dataSet: set)`,
  },
  migration: {
    topic: "migration",
    title: "Charts 5.0 / DGCharts 迁移",
    summary:
      "Charts 5.0 把模块改名为 DGCharts，避免和 Apple Swift Charts 冲突。import Charts 要改成 import DGCharts。CocoaPods / SPM 产品名同步改。master 跟最新 Swift；旧编译器请用对应 release tag。",
    sourceFiles: ["README.md"],
    snippet: `// 旧
import Charts

// 新
import DGCharts`,
  },
};

export function listChartTopics(): { topic: ChartTopic; title: string }[] {
  return CHART_TOPICS.map((topic) => ({ topic, title: GUIDES[topic].title }));
}

export function getChartGuide(topic: ChartTopic): ChartTopicGuide {
  return GUIDES[topic];
}
