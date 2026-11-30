# CLAUDE.md

All project rules for this repo live in **[AGENTS.md](AGENTS.md)** — one file, shared by every coding agent.

**Read [AGENTS.md](AGENTS.md) before making any change.** It covers, in order: the deploy branch (`master_revamp`, not `master`), keeping `architecture.md`/`architecture.svg` in sync, the mandatory changelog entry, the mandatory tests, the page structure (one scroll + section tabs), the Amber Graphite palette, the GitHub Pages constraints, the content model, the cinema-hub cross-repo contract, the Lovable ban, and how to build and verify.

Two that catch people out immediately:

- Pushing `master` deploys nothing — the workflow only fires on `master_revamp`.
- The repo owner commits and pushes. Do not commit or push unless explicitly asked.
