import { describe, expect, it } from "vitest";
import { tableTsv } from "./table-text.js";

describe("tableTsv", () => {
  it("copies a Markdown table as cells, without Markdown marks", () => {
    const t = {
      header: ["차종", "보조금"],
      rows: [
        ["**아이오닉 5**", "650만 원"],
        ["[EV3](https://x.y)", "1,200`원`"],
      ],
    };
    expect(tableTsv(t)).toBe("차종\t보조금\n아이오닉 5\t650만 원\nEV3\t1,200원");
  });
});
