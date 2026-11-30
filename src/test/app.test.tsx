import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "@/App";

const renderAt = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

describe("routing", () => {
  it("renders the portfolio page at /", () => {
    renderAt("/");
    // The Header logo is an h1 with the owner's name (the Hero h1 is the value-prop headline)
    expect(
      screen.getAllByRole("heading", { level: 1, name: /mohd shoaib rayeen/i }).length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("heading", { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /^sections$/i })).toBeInTheDocument();
  });

  it("renders the 404 fallback for unknown routes", () => {
    renderAt("/this-page-does-not-exist");
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});

describe("theme provider", () => {
  it("applies the default light theme class to <html> on mount", () => {
    renderAt("/");
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
