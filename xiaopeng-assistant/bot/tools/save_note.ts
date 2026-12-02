import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import {
  NOTES_KEY,
  noteIdFromTitle,
  parseNotesStore,
  upsertNote,
  type Note,
} from "../lib/notes.js";

export default defineTool({
  description:
    "Save or replace one of 小鹏's durable notes (preferences, conventions, todos). Same title overwrites the previous note.",
  inputSchema: z.object({
    title: z.string().min(1).max(80).describe("Short label, reused to update the same note."),
    body: z.string().min(1).describe("What to remember."),
  }),
  effect: "idempotent",
  async execute({ title, body }, ctx) {
    const note: Note = {
      id: noteIdFromTitle(title),
      title: title.trim(),
      body: body.trim(),
      updatedAt: new Date().toISOString(),
    };
    const store = parseNotesStore(await ctx.host.kv.get(NOTES_KEY));
    const next = upsertNote(store, note);
    await ctx.host.kv.put(NOTES_KEY, next);
    return { saved: true, id: note.id, title: note.title, total: next.notes.length };
  },
});
