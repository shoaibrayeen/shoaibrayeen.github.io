# shoaibrayeen.github.io — Architecture

> **Rule:** this document and [architecture.svg](architecture.svg) must be updated in the same commit as any change that affects structure, routing, sections, content model, build, or deployment. See [CLAUDE.md](CLAUDE.md).

![Architecture flow diagram](architecture.svg)

## Overview

A fully static single-page portfolio: one scrolling page of self-contained section components behind a sticky section tab bar, rendered client-side with all content hardcoded in the components themselves. No backend and no CMS — the only network calls are the contact form (Web3Forms) and the resume download (Google Drive). It deploys as a **GitHub Pages user site** served at the domain root `https://shoaibrayeen.github.io/`.

**Stack:** Vite 5 · React 18 · TypeScript (loose mode) · React Router 6 · Tailwind CSS + shadcn/ui (Radix) · next-themes (light/dark) · lucide-react icons · sonner toasts. **Type:** Inter (`font-sans`) + JetBrains Mono (`font-mono`) via Google Fonts links in `index.html`, mapped in `tailwind.config.ts`. **Tests:** Vitest 3 + Testing Library (jsdom).

## Directory layout

```
├── README.md                   # repo overview, quick start, deploy notes
├── index.html                  # SEO meta (title/OG/Twitter/canonical) + favicon links + pre-paint theme init script + SPA-redirect decode script
├── vite.config.ts              # default base "/" (user site), @ → src alias, dev port 8080
├── .env.example                # template for .env.local (VITE_WEB3FORMS_ACCESS_KEY — contact-form key)
├── .github/workflows/deploy.yml  # CI/CD — triggers on master_revamp (NOT master); maps EMAIL_API_KEY secret → build env
├── .github/workflows/test.yml    # Tests — Vitest suite on every master_revamp push, parallel to deploy, non-blocking
├── MIGRATION.md                # historical: Jekyll → React migration notes
├── public/
│   ├── 404.html                # spa-github-pages redirect (pathSegmentsToKeep = 0) + branded "redirecting" splash
│   ├── changelog.html          # standalone release history at /changelog.html — self-contained CSS/JS, shares the "theme" storage key
│   ├── .nojekyll               # disable Jekyll on Pages
│   ├── favicon.svg             # "SR" monogram tab icon (teal→cyan brand gradient)
│   ├── favicon-32x32.png       # PNG fallback favicon
│   ├── apple-touch-icon.png    # 180×180 iOS home-screen icon
│   ├── profile.png             # hero profile photo (~914 KB)
│   └── robots.txt              # allow-all crawler rules
├── ux-preview.html             # UX options prototype (5 structures x 7 palettes, Tailwind CDN) — NOT part of the Vite build
└── src/
    ├── main.tsx                # mounts <App /> into #root
    ├── App.tsx                 # providers + router ("/" → Index, "*" → NotFound)
    ├── pages/
    │   ├── Index.tsx           # THE page — Header → Hero → SkillBand → SectionTabs → the 8 content sections → Footer
    │   └── NotFound.tsx        # branded 404 page (teal/cyan, requested-path echo, home/back CTAs, mailto)
    ├── components/             # one component per portfolio section (content lives inside each)
    │   ├── Header.tsx          # fixed top nav (all 9 sections, scroll-spy underline), scroll-blur effect (also solid while the mobile menu is open), theme toggle, mobile hamburger
    │   ├── SkillBand.tsx       # #key-skills — four-column key-skills strip under the hero (Backend / Gen AI / Data & streaming / Platform)
    │   ├── SectionTabs.tsx     # #section-tabs — sticky jump bar under the hero; scroll-spy marks the section in view
    │   ├── ScrollProgress.tsx  # hairline reading-progress bar pinned above the header (decorative, aria-hidden)
    │   ├── Hero.tsx            # #home — split hero: eyebrow/headline/name/bio/CTAs/stack left, photo card + proof chips right; resume download (Google Drive)
    │   ├── About.tsx           # #about — bio, stat cards, 3 expertise cards  ← source of truth for cinema-hub's About Me
    │   ├── Experience.tsx      # #experience — experiences[]: role history (durations/promotions) in the rail, per-company highlight cards right
    │   ├── Skills.tsx          # #skills — skillCategories[] (12 categories); Core Competencies badges in the rail
    │   ├── Projects.tsx        # #projects — projects[] (17 cards; optional github repo link per card)
    │   ├── Education.tsx       # #education — education[] (MCA, B.Sc.)
    │   ├── Contact.tsx         # #contact — "Ready to Collaborate?" card (invite + form → Web3Forms API); LinkedIn/email/GitHub channel cards in the rail
    │   ├── Achievements.tsx    # #achievements — awards / certifications / leadership arrays
    │   ├── Hobbies.tsx         # #hobbies — hobbies[] (6 cards); Cinema card links out to cinema-hub
    │   ├── Footer.tsx          # fixed bottom copyright bar
    │   ├── SectionHeader.tsx   # shared sticky rail (eyebrow + gradient title + lead) used by every section's split layout
    │   ├── ThemeToggle.tsx     # sun/moon light↔dark switch (next-themes useTheme), rendered in Header
    │   ├── ResumeSection.tsx   # UNUSED — commented out of Index; resume DL lives in Hero
    │   └── ui/                 # ~47 shadcn/ui primitives (generated; only a few used)
    ├── hooks/                  # use-mobile (768px media query), use-toast, use-active-section (scroll-spy), use-reveal-on-scroll, use-scroll-to-hash (deep links after mount)
    ├── lib/
    │   ├── utils.ts            # cn() class merge helper
    │   └── sections.ts         # SECTIONS table — the page order + nav labels, shared by Index, Header and SectionTabs
    └── test/                   # vitest setup + suites (see Testing)
```

## Page composition & content model

`Index.tsx` renders every section in one scroll: Header → Hero → SkillBand → SectionTabs → About → Experience → Projects → Skills → Education → Achievements → Hobbies → Contact → Footer, with a fade-in on mount. The order is deliberate — Contact **closes** the page instead of sitting seventh of nine, so the page no longer ends twice.

**Section tabs (the jump bar).** `SectionTabs.tsx` is a sticky bar under the hero holding one tab per section. It is a **jump bar, not a pane switcher**: every section stays mounted and a tab simply smooth-scrolls to its section. `useActiveSection` (IntersectionObserver over a band across the middle of the viewport) marks the section in view, in the tab bar and in the header nav, and the active tab scrolls itself into view inside the bar on narrow screens. `src/lib/sections.ts` is the single `SECTIONS` table those three consumers share, so page order and nav can't drift — and every section is reachable from the nav, including Achievements and Hobbies, which previously had no nav entry.

**Scroll chrome.** `ScrollProgress.tsx` draws a 3px reading-progress bar above the header (`aria-hidden`, purely decorative). `useRevealOnScroll` eases sections in as they arrive; it adds both the hidden and revealed classes **at runtime**, so without JS, without IntersectionObserver, or under `prefers-reduced-motion` the page renders fully visible. Hero and the key-skills band are excluded — they are above the fold — and so is the section a deep link opens on, since the browser scrolls to it while the hidden state's translateY is still applied and would land 24px off. `useScrollToHash` finishes the deep-link job: a fragment arriving from another page is attempted by the browser before React has rendered the section, so after mount Index scrolls to it itself (instant, not smooth). Two CSS rules in `src/index.css` support this: `scroll-margin-top` on each section so smooth-scroll clears the fixed header plus the tab bar, and a raised sticky `top` for the in-page SectionHeader rails so they settle below the tab bar rather than under it.

**Split layout (site-wide UX).** The Hero splits `lg:grid-cols-[1.2fr_0.8fr]` — intro/CTAs/stack left, photo card with proof chips right. Every other section splits `lg:grid-cols-[0.35fr_0.65fr]`: a sticky `SectionHeader` rail (eyebrow + gradient title + accent bar + optional lead) on the left, the section's content on the right. Each rail carries a section summary so it never reads as empty: About and Projects/Education/Achievements park stat tiles there, Skills its Core Competencies badges (its skill chips sit on `stone`/`slate-700` pills that hold contrast in both themes), Hobbies a decorative icon strip, Contact the LinkedIn/email/GitHub channel cards (the form fills the main column), and Experience the full role history — companies, titles, durations, promotions as a timeline — while the right column holds per-company highlight cards. Below `lg` everything stacks (rail first, centered). `src/test/split-layout.test.tsx` asserts the pattern per section. Section backdrops alternate — white, gradient, white… — in the page order above, so no two neighbours share a backdrop.

**All content is hardcoded inside each section component** as local data arrays (`experiences[]`, `skillCategories[]`, `projects[]`, `education[]`, `achievements[]`, `hobbies[]`) or inline JSX (Hero, About). There is no shared data file — to edit portfolio content, edit the owning component. No props flow between sections; each is self-contained.

### External integrations (the only network calls)

| Integration | Where | How |
|---|---|---|
| **Web3Forms** | `Contact.tsx` | `POST https://api.web3forms.com/submit` with access key from `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` (GitHub Actions secret in CI, `.env.local` locally), whitespace-stripped (`/\s/g`) so a newline pasted into the secret can't produce an invalid-UUID rejection; honeypot spam field; sonner toast feedback; `isSubmitting` state |
| **Google Drive** | `Hero.tsx` | Direct-download link for `Mohd_Shoaib_Rayeen_Resume.pdf` via temporary `<a>` element |
| **Social links** | `Contact.tsx` | LinkedIn, GitHub, mailto |
| **cinema-hub** | `Hobbies.tsx` | "Explore my Cinema Hub" link on the Cinema Enthusiast card → https://shoaibrayeen.github.io/cinema-hub/ (new tab, noopener) |
| **GitHub repos** | `Projects.tsx` | "View on GitHub" link on each project whose `github` field is set → `https://github.com/shoaibrayeen/<repo>` (new tab, noopener). Employer work (Sirion/Airtel/Housing) has no public repo and renders no link. |

## Routing & deep links

`App.tsx`: `ThemeProvider (next-themes, class attribute) → QueryClientProvider → TooltipProvider → Toaster/Sonner → BrowserRouter` (no basename — user site at root) with routes `/` → Index and `*` → NotFound.

Within `/`, section anchors (`#about`, `#experience`, `#projects`, `#skills`, `#education`, `#achievements`, `#hobbies`, `#contact`) are plain fragment links — the router never sees them, and the browser lands correctly because of the `scroll-margin-top` rule.

Deep links on GitHub Pages use the spa-github-pages pair: `public/404.html` (**`pathSegmentsToKeep = 0`**, root domain — unlike a project site) redirects unknown paths to `/?/<path>`, and the decode script in `index.html` restores the URL with `history.replaceState` before React mounts.

`/changelog.html` is the one page **outside** the React app: a static file in `public/` served directly by Pages (so the 404 redirect never fires for it), with its own inline styles, its own theme script, and a link back to `/`. Adding routes to the router does not affect it.

## Styling

Tailwind utility-first with HSL design tokens in `src/index.css`. Brand palette: **Amber Graphite** — a warm-neutral `stone` base carrying the structure (headings, borders, surfaces) with `amber` as the single saturated accent, paired as `from-stone-700 to-amber-700` (dark: `from-stone-200 to-amber-400`) on headings, CTAs, the active section tab, the nav underline, the progress bar and the key-skills band; section backgrounds alternate white and soft stone gradients. Per-item category colours (Skills' category dots, Hobbies/Achievements card tints) stay multi-hued on purpose — they identify items, not the brand. Icons via lucide-react. No custom fonts (system stack).

**User-selectable light/dark theme** (light and dark only — no "system" option; default is light): a Sun/Moon `ThemeToggle` in the Header drives next-themes' `ThemeProvider` (`attribute="class"`, matching Tailwind's `darkMode: ["class"]`; `enableSystem={false}`; `disableTransitionOnChange`). The choice persists in localStorage under the key **`"theme"`** (raw `"light"`/`"dark"`) — note cinema-hub shares this origin, so the key would be shared if that repo ever themes itself. A tiny inline script in `index.html` applies a persisted dark theme to `<html>` **before first paint** (no white flash on reload); it must stay in sync with the provider's `storageKey`. Dark styling is implemented as `dark:` variant classes added alongside the untouched light classes (slate surfaces + stone/amber-tinted gradients, accents brightened to `-400`/`-300`) — the light design is pixel-identical to before the feature. `Footer.tsx` is intentionally identical in both themes (it was already dark). shadcn/ui primitives and sonner toasts flip automatically via the `.dark` token block. `public/changelog.html` carries its own copy of the palette as CSS variables under `html.dark`. The browser/OS chrome colour (`theme-color` in `index.html` and `public/changelog.html`), `public/favicon.svg` and `public/404.html` carry the palette too — change them together.

**Dark-surface elevation rule.** Tailwind's tinted `-950` shades are far brighter than `slate-950` (this bit first with `teal-950`, ~8×; `amber-950` is warmer but the same trap), so a card at `-950` on a `to-<tint>-950` section is invisible (≈1.0:1 surface contrast). The alternating gradient sections therefore fade to `dark:to-stone-950/50`, neutral cards sit at `dark:bg-slate-800`, and Hobbies' colour-coded cards sit at `-900` with `dark:ring-white/15` for an edge. Brighter card surfaces need brighter body text — Hobbies descriptions use `dark:text-gray-300` where `-400` would drop under 4.5:1.

## Build & deployment

⚠️ **Deploys trigger on `master_revamp`** — the repo's default branch on origin is `master`, but pushing `master` does **not** deploy. [deploy.yml](.github/workflows/deploy.yml):

```
push to master_revamp ─┬→ deploy.yml: checkout → setup-node 24 → npm install
                       │             → npm run build (env: VITE_WEB3FORMS_ACCESS_KEY ← EMAIL_API_KEY repo secret)
                       │             → configure-pages → upload dist/ → deploy-pages
                       └→ test.yml:   checkout → setup-node 24 → npm install → npm test   (parallel, non-blocking)
```

- **No lockfile is committed** (no package-lock.json/bun.lockb) and CI uses `npm install`, so dependencies re-resolve on every deploy.
- **Tests do NOT gate the deploy** — they run in the parallel `Tests` workflow ([test.yml](.github/workflows/test.yml)); a red run is an investigation signal, not a blocked release. Local `npm test` before pushing is the real gate (Actions runners proved slow enough to time out UI-interaction tests; `vitest.config.ts` sets `testTimeout: 30_000` to absorb that).
- **Build-time secret:** the Web3Forms access key is not in the source — the build step maps the **`EMAIL_API_KEY`** repo secret (Settings → Secrets and variables → Actions) onto the `VITE_WEB3FORMS_ACCESS_KEY` env var (Vite only exposes `VITE_`-prefixed vars to client code) and **fails the workflow if it's missing** rather than deploying a broken contact form. The real key exists **only** in that secret — `.env.local` (gitignored; template in `.env.example`) holds a placeholder so local dev builds run (local form submissions are rejected by Web3Forms unless the real key is pasted in temporarily), and tests use a random per-run stub (`vitest.config.ts` `test.env`). Being a Vite `VITE_`-prefixed var, it is still embedded in the built JS bundle — Web3Forms keys are public-facing by design; the secret keeps it out of the repo source, not out of the shipped site. **Whitespace hardening:** GitHub stores secret values verbatim, so a key pasted with an embedded newline/CR (or a trailing `\n` from `echo`) would be baked in as-is and rejected by Web3Forms as an invalid UUID. Both layers strip it defensively — the build step runs the value through `tr -d '[:space:]'`, and `Contact.tsx` applies `.replace(/\s/g, '')` at load — so a dirty secret can no longer break the form.
- Vite outputs `dist/` with root-relative asset URLs; `404.html`, `.nojekyll`, `profile.png`, `robots.txt` copy over from `public/`.
- Live URL: https://shoaibrayeen.github.io/ (also the source of truth for the About Me card in the cinema-hub repo).

## Testing

Vitest + jsdom + Testing Library (`vitest.config.ts`, `src/test/setup.ts` — mocks matchMedia/ResizeObserver/IntersectionObserver/scrollIntoView). `npm test` runs the full suite once (the local pre-push gate); `npm run test:watch` for development; `npm run test:ci` is what the Tests workflow runs — it excludes the `ui-*.test.tsx` generated-primitive suites because Radix popper components (Tooltip/Popover/Select/menus) run 20–60s per test (up to wedged workers) in jsdom on shared Actions runners while exercising library, not site, behavior. **Every change must ship with tests** (see CLAUDE.md).

**Every source file is covered** (except `vite-env.d.ts`, which has no runtime code): one suite per section component/page/hook/util, `main.test.tsx` for the entry point (including the `index.html` mount-container contract), `resume-section.test.tsx` for the dead-code component, and clustered `ui-*.test.tsx` suites covering all 48 shadcn/ui primitives. Contracts worth knowing:

- `src/test/about.test.tsx` — About section content, including the strings the cinema-hub About Me card mirrors (the cross-repo contract)
- `src/test/hobbies.test.tsx` — the 6 hobby cards and the cinema-hub link (href/target/rel)
- `src/test/projects.test.tsx` — the 17 project cards, the four current builds leading the list in order, and one `"<title> on GitHub"` link per repo-backed project (href/target/rel); link count must equal the number of projects carrying a `github` field
- `src/test/app.test.tsx` — the portfolio renders at `/`, 404 fallback for unknown routes, ThemeProvider applies the default light class
- `src/test/theme-toggle.test.tsx` — light↔dark switching, localStorage persistence, persisted-choice restore, provider-less fallback (bare renders stay safe)
- `src/test/contact.test.tsx` — contact form posts to Web3Forms (fetch mocked), success/failure paths, merged collaborate card and its position above the channel cards
- `src/test/changelog.test.ts` — `public/changelog.html` structure: self-contained (no external CSS/JS), one Unreleased block first, every entry tagged, shared `"theme"` storage key

## Known gaps (accepted, documented for maintainers)

- `ResumeSection.tsx` is dead code (commented out of Index); the resume button lives in Hero.
- Many installed deps are unused (recharts, embla-carousel, most shadcn primitives, react-query is mounted but fetches nothing).
- TypeScript runs in loose mode (`strict: false`, `noImplicitAny: false`).
