import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ScrollProgress from "@/components/ScrollProgress";

const setPageMetrics = (scrollHeight: number, innerHeight: number, scrollY: number) => {
  Object.defineProperty(document.documentElement, "scrollHeight", {
    value: scrollHeight,
    configurable: true,
  });
  Object.defineProperty(window, "innerHeight", { value: innerHeight, configurable: true });
  Object.defineProperty(window, "scrollY", { value: scrollY, configurable: true });
};

const bar = () => screen.getByTestId("scroll-progress").firstElementChild as HTMLElement;

afterEach(() => {
  setPageMetrics(768, 768, 0);
});

describe("ScrollProgress", () => {
  it("is decorative — hidden from the accessibility tree", () => {
    render(<ScrollProgress />);
    expect(screen.getByTestId("scroll-progress")).toHaveAttribute("aria-hidden", "true");
  });

  it("starts empty and fills as the page scrolls", () => {
    setPageMetrics(2000, 1000, 0);
    render(<ScrollProgress />);
    expect(bar().style.transform).toBe("scaleX(0)");

    setPageMetrics(2000, 1000, 500);
    fireEvent.scroll(window);
    expect(bar().style.transform).toBe("scaleX(0.5)");

    setPageMetrics(2000, 1000, 1000);
    fireEvent.scroll(window);
    expect(bar().style.transform).toBe("scaleX(1)");
  });

  it("clamps past the ends and survives an unscrollable page", () => {
    setPageMetrics(2000, 1000, 4000);
    render(<ScrollProgress />);
    expect(bar().style.transform).toBe("scaleX(1)");

    // Page shorter than the viewport: no division by zero, no progress.
    setPageMetrics(600, 1000, 0);
    fireEvent.resize(window);
    expect(bar().style.transform).toBe("scaleX(0)");
  });
});
