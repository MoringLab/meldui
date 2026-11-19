export type TableData = {
  header: string[];
  rows: string[][];
  align?: ("left" | "right" | "center" | null)[];
};

/** A cell's text without Markdown marks (links keep their words). */
export const plain = (s: string) =>
  s
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_~`]/g, "");

/** A table as tab-separated text: pastes into a spreadsheet as cells. */
export function tableTsv(t: TableData): string {
  const cell = (s: string) =>
    plain(s)
      .replace(/[\t\n]+/g, " ")
      .trim();
  return [t.header, ...t.rows].map((r) => r.map(cell).join("\t")).join("\n");
}
