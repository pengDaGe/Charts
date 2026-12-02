import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { NOTES_KEY, parseNotesStore } from "../lib/notes.js";

export default defineTool({
  description:
    "List 小鹏's saved notes and preferences. Call this before answering from memory about habits, todos, or prior decisions.",
  inputSchema: z.object({}),
  effect: "read",
  async execute(_input, ctx) {
    const store = parseNotesStore(await ctx.host.kv.get(NOTES_KEY));
    return { count: store.notes.length, notes: store.notes };
  },
});
