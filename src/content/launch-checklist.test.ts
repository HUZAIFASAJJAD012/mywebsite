import { describe, expect, it } from "vitest";
import { launchChecklist, launchChecklistItemCount } from "./launch-checklist";

describe("launch checklist", () => {
  it("has unique ids and an explanation for every item", () => {
    const ids = launchChecklist.flatMap((group) => group.items.map((item) => item.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBe(launchChecklistItemCount);
    for (const group of launchChecklist) for (const item of group.items) {
      expect(item.text.length, item.id).toBeGreaterThan(20);
      expect(item.why.length, item.id).toBeGreaterThan(30);
    }
  });
});
