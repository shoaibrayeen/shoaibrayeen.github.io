import { describe, it, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Index from "@/pages/Index";
import { SECTIONS } from "@/lib/sections";

const renderIndex = () =>
  render(
    <MemoryRouter>
      <Index />
    </MemoryRouter>
  );

// One scrolling page: every section is on it, in this order.
const SECTION_IDS = [
  "home",
  "key-skills",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "achievements",
  "hobbies",
  "contact",
];

const tabBar = () => screen.getByRole("navigation", { name: /^sections$/i });

describe("Index page", () => {
  it("renders every section, in order, inside main", () => {
    renderIndex();
    const main = screen.getByRole("main");
    const orderedIds = Array.from(main.querySelectorAll("section[id]")).map(
      (section) => section.id
    );
    expect(orderedIds).toEqual(SECTION_IDS);
  });

  it("ends on Contact rather than burying it mid-page", () => {
    renderIndex();
    const main = screen.getByRole("main");
    const sections = Array.from(main.querySelectorAll("section[id]"));
    expect(sections[sections.length - 1].id).toBe("contact");
  });

  it("renders visible content (a heading) inside every section", () => {
    renderIndex();
    for (const id of SECTION_IDS) {
      const section = document.getElementById(id)!;
      expect(section, `section #${id} should exist`).not.toBeNull();
      expect(
        within(section as HTMLElement).getAllByRole("heading").length,
        `section #${id} should render at least one heading`
      ).toBeGreaterThan(0);
    }
  });

  it("renders the section tab bar under the hero, with a tab per section", () => {
    renderIndex();
    const tabs = within(tabBar()).getAllByRole("button");
    expect(tabs.map((tab) => tab.textContent)).toEqual(
      SECTIONS.map((section) => section.label)
    );
  });

  it("scrolls to a section when its tab is clicked — it does not hide the rest", async () => {
    const user = userEvent.setup();
    renderIndex();

    const projects = document.getElementById("projects")!;
    const scrollSpy = vi.fn();
    projects.scrollIntoView = scrollSpy;

    await user.click(within(tabBar()).getByRole("button", { name: "Projects" }));

    expect(scrollSpy).toHaveBeenCalledWith({ behavior: "smooth" });
    // Every other section is still on the page — this is a jump bar, not a
    // pane switcher.
    for (const id of SECTION_IDS) {
      expect(document.getElementById(id), `#${id} should stay mounted`).not.toBeNull();
    }
  });

  it("renders the header with the site title and a nav item per section", () => {
    renderIndex();
    const header = screen.getByRole("banner");
    expect(
      within(header).getByRole("heading", { name: /mohd shoaib rayeen/i })
    ).toBeInTheDocument();
    for (const section of SECTIONS) {
      expect(
        within(header).getByRole("button", { name: section.label })
      ).toBeInTheDocument();
    }
  });

  it("smooth-scrolls to the matching section when a header nav item is clicked", async () => {
    const user = userEvent.setup();
    renderIndex();

    const experienceSection = document.getElementById("experience")!;
    const scrollSpy = vi.fn();
    experienceSection.scrollIntoView = scrollSpy;

    const header = screen.getByRole("banner");
    await user.click(within(header).getByRole("button", { name: "Experience" }));

    expect(scrollSpy).toHaveBeenCalledTimes(1);
    expect(scrollSpy).toHaveBeenCalledWith({ behavior: "smooth" });
  });

  it("lands on the section a deep link names, after mount", async () => {
    window.location.hash = "#achievements";
    try {
      renderIndex();
      const target = document.getElementById("achievements")!;
      const scrollSpy = vi.fn();
      target.scrollIntoView = scrollSpy;
      await act(() => new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve())));
      expect(scrollSpy).toHaveBeenCalledTimes(1);
      // The deep-linked section is never hidden by the reveal animation.
      expect(target.className).not.toContain("will-reveal");
    } finally {
      window.location.hash = "";
    }
  });

  it("renders the key-skills band under the hero", () => {
    renderIndex();
    const band = document.getElementById("key-skills")!;
    for (const group of ["Backend", "Gen AI", "Data & streaming", "Platform"]) {
      expect(within(band).getByText(group)).toBeInTheDocument();
    }
  });

  it("renders the reading-progress bar", () => {
    renderIndex();
    const bar = screen.getByTestId("scroll-progress");
    expect(bar).toHaveAttribute("aria-hidden", "true");
  });

  it("renders the footer with the copyright notice", () => {
    renderIndex();
    const footer = screen.getByRole("contentinfo");
    // Year is intentionally loose so a routine year bump doesn't break the
    // page-composition test; footer.test.tsx owns the exact wording.
    expect(
      within(footer).getByText(/© \d{4}.*mohd shoaib rayeen/i)
    ).toBeInTheDocument();
  });

  it("fades the page in after mount (opacity-100 on the wrapper)", () => {
    const { container } = renderIndex();
    const wrapper = container.firstElementChild!;
    // The class is the behavior here: Index flips opacity-0 -> opacity-100
    // via useEffect so the page becomes visible.
    expect(wrapper.className).toContain("opacity-100");
    expect(wrapper.className).not.toContain("opacity-0");
  });
});
