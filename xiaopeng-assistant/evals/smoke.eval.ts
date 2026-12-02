import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  cases: [
    {
      id: "remember",
      description: "A preference is stored with save_note.",
      async test(t) {
        await t.send("请记住：我的 iOS 最低版本是 15。");
        t.succeeded();
        t.calledTool("save_note");
        t.notCalledTool("lookup_charts_help");
      },
    },
    {
      id: "circular-bar",
      description: "Rounded bar questions load the circular-bar guide.",
      async test(t) {
        await t.send("怎么在 DGCharts 里画圆角柱状图？");
        t.succeeded();
        t.calledTool("lookup_charts_help");
        t.notCalledTool("save_note");
        t.check(t.reply, includes(/circularColumnChartEnabled/));
      },
    },
  ],
});
