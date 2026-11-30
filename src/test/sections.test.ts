import { describe, it, expect } from "vitest";
import { SECTIONS, NAV_SECTIONS, SECTION_IDS } from "@/lib/sections";

describe("sections table", () => {
  it("lists every section of the page, in reading order, ending on contact", () => {
    expect(SECTION_IDS).toEqual([
      "home",
      "about",
      "experience",
      "projects",
      "skills",
      "education",
      "achievements",
      "hobbies",
      "contact",
    ]);
  });

  it("navigates to every section — nothing is unreachable", () => {
    expect(NAV_SECTIONS.map((section) => section.id)).toEqual(SECTION_IDS);
  });

  it("has unique ids and labels", () => {
    expect(new Set(SECTION_IDS).size).toBe(SECTION_IDS.length);
    const labels = SECTIONS.map((section) => section.label);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
