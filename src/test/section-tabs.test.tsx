import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SectionTabs from "@/components/SectionTabs";
import { SECTIONS } from "@/lib/sections";

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;
let callbacks: ObserverCallback[] = [];

const entryFor = (id: string, ratio: number) =>
  ({
    target: Object.assign(document.createElement("section"), { id }),
    isIntersecting: ratio > 0,
    intersectionRatio: ratio,
  }) as unknown as IntersectionObserverEntry;

beforeEach(() => {
  callbacks = [];
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: ObserverCallback) {
        callbacks.push(cb);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  for (const section of SECTIONS) {
    const el = document.createElement("section");
    el.id = section.id;
    document.body.appendChild(el);
  }
});

afterEach(() => {
  vi.unstubAllGlobals();
  for (const section of SECTIONS) document.getElementById(section.id)?.remove();
});

const tabBar = () => screen.getByRole("navigation", { name: /^sections$/i });

describe("SectionTabs", () => {
  it("renders one tab per section, in page order", () => {
    render(<SectionTabs />);
    expect(
      within(tabBar())
        .getAllByRole("button")
        .map((tab) => tab.textContent)
    ).toEqual(SECTIONS.map((section) => section.label));
  });

  it("scrolls to a section when its tab is clicked", async () => {
    const user = userEvent.setup();
    render(<SectionTabs />);

    const target = document.getElementById("education")!;
    const scrollSpy = vi.fn();
    target.scrollIntoView = scrollSpy;

    await user.click(within(tabBar()).getByRole("button", { name: "Education" }));
    expect(scrollSpy).toHaveBeenCalledWith({ behavior: "smooth" });
  });

  it("does not throw when the target section is missing", async () => {
    const user = userEvent.setup();
    document.getElementById("hobbies")!.remove();
    render(<SectionTabs />);

    await expect(
      user.click(within(tabBar()).getByRole("button", { name: "Interests" }))
    ).resolves.not.toThrow();
  });

  it("never scrolls the page to keep the active tab in view — only the bar itself", () => {
    // Regression: scrollIntoView on the active tab dragged the viewport 250px
    // down on a fresh load. Centring must touch the bar's own scrollLeft only.
    const pageScroll = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
    render(<SectionTabs />);

    act(() => {
      callbacks.forEach((cb) => cb([entryFor("home", 0), entryFor("contact", 0.9)]));
    });

    expect(pageScroll).not.toHaveBeenCalled();
    pageScroll.mockRestore();
  });

  it("marks exactly one tab as current, and follows the section in view", () => {
    render(<SectionTabs />);

    const currentLabel = () =>
      within(tabBar())
        .getAllByRole("button")
        .filter((tab) => tab.getAttribute("aria-current") === "true")
        .map((tab) => tab.textContent);

    expect(currentLabel()).toEqual(["Home"]);

    act(() => {
      callbacks.forEach((cb) =>
        cb([entryFor("home", 0), entryFor("projects", 0.8)])
      );
    });

    expect(currentLabel()).toEqual(["Projects"]);
  });
});
