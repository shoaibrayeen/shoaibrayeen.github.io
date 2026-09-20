import { Github } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Projects = () => {
  const projects: {
    title: string;
    tech: string;
    description: string;
    github?: string;
  }[] = [
    {
      title: "AI Bridge",
      tech: "Quarkus, Java 17, Angular, PostgreSQL",
      description: "Built an LLM gateway that fronts OpenAI, Claude, Bedrock, WatsonX and Cerebras behind one OpenAI-compatible API, with multi-tenant routing, rate pacing, failover and an admin console.",
      github: "https://github.com/shoaibrayeen/ai-bridge"
    },
    {
      title: "Intent Classifier",
      tech: "FastAPI, ChromaDB, FastEmbed, BM25",
      description: "Designed a domain-aware intent engine that fuses dense and sparse retrieval via Reciprocal Rank Fusion, returns a calibrated confidence, and answers UNKNOWN instead of guessing — new intents need example phrasings, not retraining.",
      github: "https://github.com/shoaibrayeen/intent-classifier"
    },
    {
      title: "RAG Generator",
      tech: "FastAPI, ChromaDB, Hybrid Retrieval, OCR",
      description: "Created a document Q&A service where any corpus can be uploaded at runtime and answered with [n] citations down to the exact file, page and passage, across PDF, DOCX, RTF and HTML with OCR fallback.",
      github: "https://github.com/shoaibrayeen/rag-generator"
    },
    {
      title: "Memdex",
      tech: "Python, ChromaDB, Typer CLI",
      description: "Shipped a local-first memory optimizer for AI coding assistants that condenses sprawling project memory into a small searchable index, so assistants retrieve only the notes a task needs instead of loading everything.",
      github: "https://github.com/shoaibrayeen/Memdex"
    },
    {
      title: "Talk-to-Document",
      tech: "Spring Boot, Vector Search, LLM",
      description: "Pioneered an LLM-powered semantic Q&A engine handling 10,000+ user queries/month with sub-second response times for contract review at Sirion."
    },
    {
      title: "Gen AI Extraction Pipeline",
      tech: "OpenAI, Claude, RAG, Spring Boot",
      description: "Automated full document ingestion lifecycle (parse → extract → validate) via OpenAI and Claude with RAG fallback, achieving 90%+ accuracy across diverse legal document formats at Sirion."
    },
    {
      title: "MCP Server Integration",
      tech: "Model Context Protocol, Spring Boot",
      description: "Streamlined AI tooling access by exposing 15+ standardized operations via Model Context Protocol, enabling plug-and-play LLM integration for enterprise clients at Sirion."
    },
    {
      title: "Bulk Processor",
      tech: "Java 17, Spring Boot, PostgreSQL, Apache Pulsar",
      description: "Scaled an async contract processing engine to 5M+ daily events with zero data loss under sustained peak load at Sirion."
    },
    {
      title: "Canza",
      tech: "Angular 9, Node.js, REST APIs",
      description: "Grew a real-time financial exchange platform into a production-grade tool across 13 African countries, contributing to 1.5x revenue uplift at Airtel Africa."
    },
    {
      title: "ESB Payment Gateway",
      tech: "Spring Boot, Event-Driven Architecture",
      description: "Facilitated cross-border settlement for millions of users via an event-driven payment API gateway with sub-100ms transaction routing across pan-African markets at Airtel Africa."
    },
    {
      title: "RAG & AI API Integration",
      tech: "Qdrant, Weaviate, Vector Search",
      description: "Integrated Qdrant and Weaviate vector databases into knowledge retrieval APIs, accelerating semantic search speed by 40% over keyword-based baseline systems."
    },
    {
      title: "Housing FAQ Service",
      tech: "Ruby on Rails, PostgreSQL, Sidekiq, Redis",
      description: "Revamped an SEO-optimized FAQ microservice for property listings, enhancing search engine discoverability and lifting organic traffic by 20%+."
    },
    {
      title: "URL Shortener",
      tech: "Spring Boot, Java, MySQL",
      description: "Implemented a long URL shortening service with persistent storage and fast redirect lookups.",
      github: "https://github.com/shoaibrayeen/Url-Shortener"
    },
    {
      title: "AI Chatbot",
      tech: "Flask, Python, AIML, JavaScript",
      description: "Developed an AI-powered chatbot supporting sports, dictionary, and general knowledge queries.",
      github: "https://github.com/shoaibrayeen/Chatbot"
    },
    {
      title: "Accident Prevention System",
      tech: "OpenCV, Python",
      description: "Implemented a drowsiness detection system for driver safety alerts using computer vision.",
      github: "https://github.com/shoaibrayeen/Accident-Prevention"
    },
    {
      title: "Programmers Community",
      tech: "C++, Java, Python, Ruby, C",
      description: "Maintain an open-source problem-solving library spanning five languages that has grown to 246 stars and 355 forks, with contributions reviewed from developers worldwide.",
      github: "https://github.com/shoaibrayeen/Programmers-Community"
    },
    {
      title: "Data Structures & Algorithms",
      tech: "C++, Dynamic Programming, Greedy, Backtracking",
      description: "Curated a reference collection of data structure and algorithm solutions organised by technique, used by 30+ forks as a study resource.",
      github: "https://github.com/shoaibrayeen/Data-Structures-and-Algorithms"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-teal-50 dark:from-slate-950 dark:to-teal-950/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.35fr_0.65fr] gap-12 lg:gap-16 items-start">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            lead="A showcase of scalable systems, AI integrations, and distributed computing solutions I've built."
          >
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 mt-8">
              <div className="text-center p-4 bg-teal-50 dark:bg-teal-950 rounded-lg">
                <div className="text-3xl font-extrabold text-teal-600 dark:text-teal-400">{projects.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Featured Builds</div>
              </div>
              <div className="text-center p-4 bg-cyan-50 dark:bg-cyan-950 rounded-lg">
                <div className="text-3xl font-extrabold text-cyan-600 dark:text-cyan-400">
                  {projects.filter((project) => project.github).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">On GitHub</div>
              </div>
            </div>
            <div className="mt-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                From enterprise Gen AI pipelines and payment gateways to open-source builds you can read the code for.
              </p>
            </div>
          </SectionHeader>

          <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105 flex flex-col"
            >
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <div className="w-3 h-3 bg-teal-500 rounded-full group-hover:bg-cyan-500 transition-colors duration-200"></div>
                </div>

                <div className="mb-4">
                  <span className="text-xs font-medium text-teal-600 bg-teal-50 dark:text-teal-300 dark:bg-teal-900 px-3 py-1 rounded-full">
                    {project.tech}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm flex-1">
                  {project.description}
                </p>

                {project.github && (
                  <div className="mt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"
                    >
                      <Github size={16} />
                      View on GitHub
                    </a>
                  </div>
                )}
              </div>

              <div className="h-1 bg-gradient-to-r from-teal-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
