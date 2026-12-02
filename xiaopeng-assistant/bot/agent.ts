import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "xiaopeng-assistant",
  description: "小鹏的助手：中文个人助理，并熟悉本仓库的 DGCharts / iOS 图表 API。",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
