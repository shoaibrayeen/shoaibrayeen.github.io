// Key-skills band: the strip directly under the hero. It names what I work
// with, grouped four ways, so the first screen answers "what does he build
// with?" before the visitor opens a single dossier pane. Every entry is drawn
// from the Toolbox categories in Skills.tsx — nothing new is claimed here.
const skillGroups = [
  {
    title: 'Backend',
    items: ['Java 17 · Spring Boot', 'GoLang', 'Microservices', 'RESTful API design'],
  },
  {
    title: 'Gen AI',
    items: ['RAG pipelines', 'MCP servers', 'Prompt engineering'],
  },
  {
    title: 'Data & streaming',
    items: ['PostgreSQL · MongoDB', 'Apache Pulsar · Kafka', 'Redis · Elasticsearch', 'Qdrant · Weaviate'],
  },
  {
    title: 'Platform',
    items: ['AWS · Azure', 'Docker · Jenkins', 'GitHub Actions', 'ELK · Grafana'],
  },
];

const SkillBand = () => (
  <section
    id="key-skills"
    aria-label="Key skills"
    className="bg-gradient-to-r from-stone-700 to-amber-700 dark:from-stone-900 dark:to-amber-950"
  >
    <div className="container mx-auto px-6 py-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
              {group.title}
            </h2>
            <ul className="mt-3 space-y-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-sm md:text-[15px] font-semibold text-white leading-snug"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillBand;
