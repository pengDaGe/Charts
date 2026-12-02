import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import {
  CHART_TOPICS,
  getChartGuide,
  listChartTopics,
  type ChartTopic,
} from "../lib/charts-topics.js";

export default defineTool({
  description:
    "Look up a verified DGCharts topic from this repo (install, bar, circular/rounded bar, line, pie, combined, migration). Call before writing chart sample code.",
  inputSchema: z.object({
    topic: z
      .enum(CHART_TOPICS)
      .describe("Which chart topic to load. Use circular-bar for 圆角柱 / 圆形柱."),
  }),
  effect: "read",
  async execute({ topic }) {
    return {
      topics: listChartTopics(),
      guide: getChartGuide(topic as ChartTopic),
    };
  },
});
