# AGENTS.md — shoaibrayeen.github.io

Rules for any coding agent working in this repo (Claude Code, Codex, Cursor, Copilot, …).
This file is the **single source of truth**; `CLAUDE.md` points here so there is nothing to keep in sync.

Read [architecture.md](architecture.md) before changing structure, routing, sections, the content model, build or deploy.

---

## 1. Deploy branch is `master_revamp`, NOT `master` (critical)

- `.github/workflows/deploy.yml` triggers **only on push to `master_revamp`**. The default branch on origin is `master`, but pushing `master` deploys **nothing**.
- Do all site work on `master_revamp`. "Deploy" / "publish" means pushing `master_revamp`.
- **The repo owner commits and pushes. Do not commit or push unless explicitly asked.**

## 2. Architecture docs stay in sync (mandatory)

- **Any change** affecting structure, routing, sections, the content model, build or deployment **must update [architecture.md](architecture.md) in the same commit**.
- If the change alters a flow (build/deploy pipeline, request or deep-link handling, page → section → content relationships, external integrations), **update [architecture.svg](architecture.svg) too** so the diagram matches the doc.
- New sections, components or integrations are not done until they appear in both files.

## 3. Changelog stays current (mandatory)

- **Every user-visible change adds an entry to [public/changelog.html](public/changelog.html) in the same commit** — new sections or features, content rewrites, visual/theme changes, bug fixes, removals. Skip it only for changes a visitor could never notice (test-only edits, internal refactors, doc/rule edits).
- Newest first. Work in progress goes in the single **Unreleased** block at the top (`<span class="badge-current">Unreleased</span>`); when the owner ships it, that block gets a real date (`<span class="date">26 Jul 2026</span>`) and a fresh Unreleased block starts. Add to the existing Unreleased block rather than creating a second one.
- Each item is an `<li>` with a category tag — `added`, `changed`, `fixed` or `removed` — then plain-language wording aimed at a **site visitor, not a developer**: what changed for them, not file names, class names or commit hashes.
- The page is served at `/changelog.html` and is deliberately **standalone**: `public/` is copied verbatim by Vite, so Tailwind never processes it. Keep all CSS/JS inline and never reference the app bundle. Its theme script reads the same `localStorage` key `"theme"` as `src/App.tsx` — if that key changes, update this file, `index.html` and the provider together.
- `src/test/changelog.test.ts` guards the page's structure and the storage-key contract; update it when the page's shape changes.

## 4. Tests required for every change (mandatory)

- **Every code change adds or updates tests covering it, in the same commit.** New components need at least a render test; content changes to contract-covered sections (About) need assertion updates.
- Tests live in `src/test/` (Vitest + Testing Library + jsdom; config in `vitest.config.ts`, browser-API mocks in `src/test/setup.ts`). One suite per component/page/hook/util. Notable contracts: `about.test.tsx` (About content — the cross-repo contract), `hobbies.test.tsx` (cinema-hub link), `app.test.tsx` (routing + 404 fallback), `index-page.test.tsx` (page composition + order), `sections.test.ts` (the SECTIONS contract), `scroll-hooks.test.tsx` (scroll-spy + reveal).
- Run `npm test` before handing work over — the local full run is the real gate. CI runs `npm run test:ci` on every push to `master_revamp` in a separate `Tests` workflow (`.github/workflows/test.yml`) that does **not** block deployment. `test:ci` excludes the `src/test/ui-*.test.tsx` generated-primitive suites: Radix popper components (Tooltip/Popover/Select/menus) are pathologically slow in jsdom on shared runners (20–60s per test, wedged workers) while testing library, not site, behavior. Treat a red Tests run as a signal to investigate, not a blocked release.

## 5. Page structure — one scroll, with section tabs

- `Index.tsx` renders **every section on one page**: `Header → Hero → SkillBand → SectionTabs → About → Experience → Projects → Skills → Education → Achievements → Hobbies → Contact → Footer`. Contact is **last** on purpose.
- `SectionTabs.tsx` is a sticky **jump bar**, not a pane switcher — all sections stay mounted; a tab smooth-scrolls to its section. Do not turn it back into something that hides sections. It centres the active tab by scrolling **its own** overflow (`scrollLeft`), never `scrollIntoView` — that dragged the page on load.
- `src/lib/sections.ts` holds the one `SECTIONS` table (page order + nav labels) shared by `Index`, `Header` and `SectionTabs`. **Add a section there**, not in three places. Every section must be reachable from the nav.
- `useActiveSection` (scroll-spy) marks the section in view in both the tab bar and the header nav. `useRevealOnScroll` eases sections in; it adds its classes at runtime only, so no-JS / no-IntersectionObserver / `prefers-reduced-motion` all render the page fully visible, and it never hides the section a deep link opens on. `useScrollToHash` scrolls to a deep-linked section after mount (the browser's own attempt fires before React renders). Keep all of that.
- Two CSS rules in `src/index.css` make scrolling land correctly: `scroll-margin-top` on each section (clears the fixed header + tab bar) and a raised sticky `top` for the in-page `SectionHeader` rails. If the header or tab bar height changes, change these with it.
- Section backdrops alternate white / gradient down the page — keep neighbours different when reordering.
- Section anchors are plain fragments; the router still only distinguishes `/` from the 404 fallback.

## 6. Styling — Amber Graphite

- Brand palette: a warm-neutral `stone` base carrying the structure, with `amber` as the **single** saturated accent, paired as `from-stone-700 to-amber-700` (dark: `from-stone-200 to-amber-400`) — headings, CTAs, the active section tab, the nav underline, the progress bar, the key-skills band. Do not reintroduce teal/cyan.
- Per-item category colours (Skills' category dots, Hobbies/Achievements card tints) stay multi-hued on purpose — they identify items, not the brand.
- The browser/OS chrome colour (`theme-color` in `index.html` and `public/changelog.html`), `public/favicon.svg` and `public/404.html` carry the palette too — change them together.
- **Dark-surface elevation rule.** Tinted `-950` shades are far brighter than `slate-950`, so a card at `-950` on a `to-<tint>-950` section is invisible. Gradient sections fade to `dark:to-stone-950/50`, neutral cards sit at `dark:bg-slate-800`.
- **Check contrast in both themes.** Small text needs 4.5:1, large text 3:1. `amber-600` on white is only 3.19:1 — use `amber-700` for small text in light mode.

## 7. GitHub Pages constraints (USER site at root)

- Served at `https://shoaibrayeen.github.io/` — Vite `base` stays at the default `/` and `BrowserRouter` has **no basename**. Do not add either.
- Do not delete or rename `public/404.html` (`pathSegmentsToKeep = 0` — root site, unlike cinema-hub's `1`), the SPA decode script in `index.html`, or `public/.nojekyll`.
- Static assets go in `public/` and are referenced root-relative (e.g. `/profile.png`).

## 8. Content model

- All portfolio content is **hardcoded in the owning section component** (`experiences[]` in Experience.tsx, `projects[]` in Projects.tsx, `skillCategories[]` in Skills.tsx, etc.). No data files, no CMS, no fetching — keep it that way unless explicitly asked.
- The contact form posts to Web3Forms; the access key is **not in the repo** — `Contact.tsx` reads `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`. The real key exists **only** in the `EMAIL_API_KEY` repo secret (mapped in `deploy.yml`); `.env.local` holds a placeholder for local dev (template in `.env.example`) and tests use a random per-run stub from `vitest.config.ts`. **Never hardcode the key anywhere.**
- The resume downloads from a Google Drive link in `Hero.tsx`. These are the app's only network calls.
- `ResumeSection.tsx` is dead code (not imported); the resume button lives in Hero.
- `ux-preview.html` at the repo root is a UX-options prototype (Tailwind CDN). It is **not** part of the Vite build — the build entry is `index.html` only.

## 9. About Me is the source of truth for cinema-hub (cross-repo)

- The About section here (`src/components/About.tsx`, plus the bio in `Hero.tsx`) is the **single source of truth** for the "ABOUT ME" card in the cinema-hub repo (`/Users/shoaib.rayeen/my_space/cinema-hub/src/pages/Index.tsx`, live at https://shoaibrayeen.github.io/cinema-hub/).
- **Whenever About/bio content changes here, update cinema-hub's About Me card to match** (condensed to its card layout but factually identical). Never edit this repo to match cinema-hub — sync only flows outward.
- Hobbies' Cinema Enthusiast card links out to cinema-hub (`https://shoaibrayeen.github.io/cinema-hub/`); the href is asserted in `src/test/hobbies.test.tsx`.

## 10. No Lovable references

This project was migrated away from Lovable (documented in MIGRATION.md — the only place the word may appear). Never (re)introduce `lovable-tagger`, `lovable.dev`/`lovable.app` URLs, or Lovable meta tags.

## 11. Build & verification

- On this machine node/npm are not on PATH — prefix commands with:
  `export PATH=/Users/shoaib.rayeen/tools/node-v22.22.2-darwin-arm64/bin:$PATH`
- Verify with `npm test`, `npm run build` and `npm run lint`, and by loading the dev server (`npm run dev` → http://localhost:8080/, root path — no base prefix).
- `npm run lint` has **3 pre-existing errors** (two in `src/components/ui/`, one in `tailwind.config.ts`). Do not let that count grow; do not "fix" them unasked.
- **No lockfile is committed** by design (CI runs `npm install`); do not commit `package-lock.json` unless the workflow switches to `npm ci` at the same time.
