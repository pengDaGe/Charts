export const NOTES_KEY = "xiaopeng:notes";

export type Note = {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
};

export type NotesStore = {
  notes: Note[];
};

export function noteIdFromTitle(title: string): string {
  const slug = title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "")
    .slice(0, 80);
  return slug.length > 0 ? slug : "note";
}

export function parseNotesStore(value: unknown): NotesStore {
  if (
    typeof value !== "object" ||
    value === null ||
    !Array.isArray((value as { notes?: unknown }).notes)
  ) {
    return { notes: [] };
  }
  const notes: Note[] = [];
  for (const item of (value as { notes: unknown[] }).notes) {
    if (
      typeof item === "object" &&
      item !== null &&
      typeof (item as Note).id === "string" &&
      typeof (item as Note).title === "string" &&
      typeof (item as Note).body === "string" &&
      typeof (item as Note).updatedAt === "string"
    ) {
      notes.push(item as Note);
    }
  }
  return { notes };
}

export function upsertNote(store: NotesStore, note: Note): NotesStore {
  const index = store.notes.findIndex((item) => item.id === note.id);
  if (index === -1) {
    return { notes: [...store.notes, note] };
  }
  const notes = store.notes.slice();
  notes[index] = note;
  return { notes };
}
