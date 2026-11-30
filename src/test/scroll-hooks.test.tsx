import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import { useActiveSection } from "@/hooks/use-active-section";
import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll";
import { useScrollToHash } from "@/hooks/use-scroll-to-hash";

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;
let callbacks: ObserverCallback[] = [];
let observed: Element[] = [];
let unobserved: Element[] = [];
let disconnected = 0;

const stubObserver = () => {
  callbacks = [];
  observed = [];
  unobserved = [];
  disconnected = 0;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: ObserverCallback) {
        callbacks.push(cb);
      }
      observe(el: Element) {
        observed.push(el);
      }
      unobserve(el: Element) {
        unobserved.push(el);
      }
      disconnect() {
        disconnected += 1;
      }
    }
  );
};

const entry = (target: Element, ratio: number) =>
  ({ target, isIntersecting: ratio > 0, intersectionRatio: ratio }) as unknown as IntersectionObserverEntry;

const addSection = (id: string, parent: HTMLElement = document.body) => {
  const el = document.createElement("section");
  el.id = id;
  parent.appendChild(el);
  return el;
};

beforeEach(stubObserver);
afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("useActiveSection", () => {
  const Probe = ({ ids }: { ids: readonly string[] }) => <span>{useActiveSection(ids)}</span>;

  it("falls back to the first id before anything is observed", () => {
    const { container } = render(<Probe ids={["a", "b"]} />);
    expect(container.textContent).toBe("a");
  });

  it("picks the section showing the most of itself", () => {
    const a = addSection("a");
    const b = addSection("b");
    const { container } = render(<Probe ids={["a", "b"]} />);

    act(() => callbacks.forEach((cb) => cb([entry(a, 0.2), entry(b, 0.9)])));
    expect(container.textContent).toBe("b");

    act(() => callbacks.forEach((cb) => cb([entry(b, 0.1)])));
    expect(container.textContent).toBe("a");
  });

  it("keeps the last active section once everything leaves the band", () => {
    const a = addSection("a");
    const b = addSection("b");
    const { container } = render(<Probe ids={["a", "b"]} />);

    act(() => callbacks.forEach((cb) => cb([entry(b, 0.9)])));
    expect(container.textContent).toBe("b");

    act(() => callbacks.forEach((cb) => cb([entry(a, 0), entry(b, 0)])));
    expect(container.textContent).toBe("b");
  });

  it("skips ids that have no element on the page", () => {
    addSection("a");
    render(<Probe ids={["a", "missing"]} />);
    expect(observed).toHaveLength(1);
  });

  it("disconnects on unmount", () => {
    addSection("a");
    const { unmount } = render(<Probe ids={["a"]} />);
    unmount();
    expect(disconnected).toBe(1);
  });
});

describe("useRevealOnScroll", () => {
  const Probe = () => {
    useRevealOnScroll("main section[id]");
    return null;
  };

  const withMain = (ids: string[]) => {
    const main = document.createElement("main");
    document.body.appendChild(main);
    return ids.map((id) => addSection(id, main));
  };

  it("hides sections, then reveals each one as it scrolls in", () => {
    const [first, second] = withMain(["one", "two"]);
    render(<Probe />);

    expect(first.className).toContain("will-reveal");
    expect(second.className).toContain("will-reveal");

    act(() => callbacks.forEach((cb) => cb([entry(first, 0.2)])));
    expect(first.className).toContain("is-revealed");
    expect(second.className).not.toContain("is-revealed");
    // Revealed once and then left alone.
    expect(unobserved).toContain(first);
  });

  it("never hides the section a deep link opens on", () => {
    const [first, second] = withMain(["one", "two"]);
    window.location.hash = "#two";
    try {
      render(<Probe />);
      expect(first.className).toContain("will-reveal");
      expect(second.className).not.toContain("will-reveal");
    } finally {
      window.location.hash = "";
    }
  });

  it("leaves the page untouched under prefers-reduced-motion", () => {
    const [only] = withMain(["one"]);
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    stubObserverKeepingMatchMedia();

    render(<Probe />);
    expect(only.className).not.toContain("will-reveal");
  });

  it("clears its classes on unmount", () => {
    const [only] = withMain(["one"]);
    const { unmount } = render(<Probe />);
    act(() => callbacks.forEach((cb) => cb([entry(only, 0.5)])));
    expect(only.className).toContain("is-revealed");

    unmount();
    expect(only.className).not.toContain("will-reveal");
    expect(only.className).not.toContain("is-revealed");
  });
});

// matchMedia is stubbed inside one test above; re-stub the observer without
// clearing it so both stubs apply to that render.
function stubObserverKeepingMatchMedia() {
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
}

describe("useScrollToHash", () => {
  const Probe = () => {
    useScrollToHash();
    return null;
  };

  const flushFrame = () =>
    act(() => new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve())));

  afterEach(() => {
    window.location.hash = "";
  });

  it("scrolls to the section named by the hash once the page has mounted", async () => {
    const target = addSection("achievements");
    const scrollSpy = vi.spyOn(target, "scrollIntoView");
    window.location.hash = "#achievements";

    render(<Probe />);
    await flushFrame();

    expect(scrollSpy).toHaveBeenCalledTimes(1);
    // Instant, not smooth — a deep link should land, not tour the page.
    expect(scrollSpy).toHaveBeenCalledWith();
  });

  it("does nothing without a hash, or for a hash that names no element", async () => {
    const scrollSpy = vi.spyOn(HTMLElement.prototype, "scrollIntoView");
    addSection("about");

    render(<Probe />);
    await flushFrame();
    expect(scrollSpy).not.toHaveBeenCalled();

    window.location.hash = "#nowhere";
    render(<Probe />);
    await flushFrame();
    expect(scrollSpy).not.toHaveBeenCalled();
  });
});
