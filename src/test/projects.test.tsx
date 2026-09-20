import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Projects from "@/components/Projects";

// Mirrors the hardcoded projects[] array in Projects.tsx (title + tech tag).
const projects = [
  { title: "AI Bridge", tech: "Quarkus, Java 17, Angular, PostgreSQL", github: "https://github.com/shoaibrayeen/ai-bridge" },
  { title: "Intent Classifier", tech: "FastAPI, ChromaDB, FastEmbed, BM25", github: "https://github.com/shoaibrayeen/intent-classifier" },
  { title: "RAG Generator", tech: "FastAPI, ChromaDB, Hybrid Retrieval, OCR", github: "https://github.com/shoaibrayeen/rag-generator" },
  { title: "Memdex", tech: "Python, ChromaDB, Typer CLI", github: "https://github.com/shoaibrayeen/Memdex" },
  { title: "Talk-to-Document", tech: "Spring Boot, Vector Search, LLM" },
  { title: "Gen AI Extraction Pipeline", tech: "OpenAI, Claude, RAG, Spring Boot" },
  { title: "MCP Server Integration", tech: "Model Context Protocol, Spring Boot" },
  { title: "Bulk Processor", tech: "Java 17, Spring Boot, PostgreSQL, Apache Pulsar" },
  { title: "Canza", tech: "Angular 9, Node.js, REST APIs" },
  { title: "ESB Payment Gateway", tech: "Spring Boot, Event-Driven Architecture" },
  { title: "RAG & AI API Integration", tech: "Qdrant, Weaviate, Vector Search" },
  { title: "Housing FAQ Service", tech: "Ruby on Rails, PostgreSQL, Sidekiq, Redis" },
  { title: "URL Shortener", tech: "Spring Boot, Java, MySQL", github: "https://github.com/shoaibrayeen/Url-Shortener" },
  { title: "AI Chatbot", tech: "Flask, Python, AIML, JavaScript", github: "https://github.com/shoaibrayeen/Chatbot" },
  { title: "Accident Prevention System", tech: "OpenCV, Python", github: "https://github.com/shoaibrayeen/Accident-Prevention" },
  { title: "Programmers Community", tech: "C++, Java, Python, Ruby, C", github: "https://github.com/shoaibrayeen/Programmers-Community" },
  { title: "Data Structures & Algorithms", tech: "C++, Dynamic Programming, Greedy, Backtracking", github: "https://github.com/shoaibrayeen/Data-Structures-and-Algorithms" },
];

describe("Projects section", () => {
  it("renders the Featured Projects heading inside a section with id 'projects'", () => {
    const { container } = render(<Projects />);
    expect(
      screen.getByRole("heading", { level: 2, name: /featured projects/i })
    ).toBeInTheDocument();

    const section = container.querySelector("section#projects");
    expect(section).not.toBeNull();
    expect(section).toContainElement(
      screen.getByRole("heading", { level: 2, name: /featured projects/i })
    );
  });

  it("renders the section intro text", () => {
    render(<Projects />);
    expect(
      screen.getByText(/showcase of scalable systems, ai integrations/i)
    ).toBeInTheDocument();
  });

  it("renders every project title from the hardcoded projects array", () => {
    render(<Projects />);
    for (const { title } of projects) {
      expect(
        screen.getByRole("heading", { level: 3, name: title })
      ).toBeInTheDocument();
    }
  });

  it("renders exactly one card heading per project (no extras)", () => {
    render(<Projects />);
    const cardHeadings = screen.getAllByRole("heading", { level: 3 });
    expect(cardHeadings).toHaveLength(projects.length);
  });

  it("renders the tech tag for every project", () => {
    render(<Projects />);
    for (const { tech } of projects) {
      expect(screen.getByText(tech)).toBeInTheDocument();
    }
  });

  it("renders the description for a sample project", () => {
    render(<Projects />);
    expect(
      screen.getByText(/llm-powered semantic q&a engine handling 10,000\+ user queries/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/5m\+ daily events with zero data loss/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/llm gateway that fronts openai, claude, bedrock/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/local-first memory optimizer for ai coding assistants/i)
    ).toBeInTheDocument();
  });

  it("leads with the four current builds, in order, before the employer work", () => {
    render(<Projects />);
    const titles = screen
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(titles.slice(0, 4)).toEqual([
      "AI Bridge",
      "Intent Classifier",
      "RAG Generator",
      "Memdex",
    ]);
    expect(titles[4]).toBe("Talk-to-Document");
  });

  it("renders a GitHub link for every project that has a repository", () => {
    render(<Projects />);
    for (const { title, github } of projects.filter((p) => p.github)) {
      const link = screen.getByRole("link", { name: `${title} on GitHub` });
      expect(link).toHaveAttribute("href", github);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("renders no link for projects without a public repository", () => {
    render(<Projects />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(projects.filter((p) => p.github).length);
    expect(
      screen.queryByRole("link", { name: /Talk-to-Document on GitHub/i })
    ).toBeNull();
  });

  it("shows the repository count in the rail stat", () => {
    render(<Projects />);
    const repoCount = String(projects.filter((p) => p.github).length);
    expect(screen.getByText("On GitHub")).toBeInTheDocument();
    expect(screen.getByText(repoCount)).toBeInTheDocument();
  });

  it("carries dark-theme classes on the section and card titles", () => {
    const { container } = render(<Projects />);
    expect(container.querySelector("section#projects")!.className).toContain(
      "dark:from-slate-950"
    );
    const title = screen.getByRole("heading", { name: "Talk-to-Document" });
    expect(title.className).toContain("dark:text-gray-100");
    expect(title.className).toContain("dark:group-hover:text-teal-400");
  });
});
