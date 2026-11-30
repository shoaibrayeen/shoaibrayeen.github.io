import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import SkillBand from "@/components/SkillBand";

// The band is the first thing under the hero, so it has to name the stack
// without over-claiming: every entry also appears in Skills.tsx's categories.
describe("SkillBand", () => {
  it("renders four labelled groups inside an anchored section", () => {
    const { container } = render(<SkillBand />);
    const band = container.querySelector("section#key-skills") as HTMLElement;
    expect(band).not.toBeNull();
    expect(band).toHaveAttribute("aria-label", "Key skills");

    const groups = within(band).getAllByRole("heading", { level: 2 });
    expect(groups.map((heading) => heading.textContent)).toEqual([
      "Backend",
      "Gen AI",
      "Data & streaming",
      "Platform",
    ]);
  });

  it("lists the stack entries, and no longer claims a count of LLM APIs", () => {
    render(<SkillBand />);
    for (const entry of [
      "Java 17 · Spring Boot",
      "GoLang",
      "RAG pipelines",
      "MCP servers",
      "PostgreSQL · MongoDB",
      "Apache Pulsar · Kafka",
      "AWS · Azure",
      "ELK · Grafana",
    ]) {
      expect(screen.getByText(entry)).toBeInTheDocument();
    }
    expect(screen.queryByText(/LLM inference APIs/i)).toBeNull();
  });

  it("carries the Amber Graphite band gradient in both themes", () => {
    const { container } = render(<SkillBand />);
    const band = container.querySelector("section#key-skills")!;
    expect(band.className).toContain("from-stone-700");
    expect(band.className).toContain("to-amber-700");
    expect(band.className).toContain("dark:from-stone-900");
    expect(band.className).toContain("dark:to-amber-950");
  });
});
