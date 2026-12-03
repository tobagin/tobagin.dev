# Handoff

## Discovery and architecture

Reviewed public checkouts of Rookery, Karere, Digger, OpenPak (profile, NEX, Wii U patcher, Xbox integration tests and docs), and eight additional candidates. Use Astro static pages and validated Markdown/MDX, CSS custom properties with Tailwind available, and small browser scripts for progressive enhancement. Build locally in /workspace and prepare Cloudflare Pages deployment.

Primary evidence and exclusions are tracked in RESEARCH.md. A verified CV, email, employment dates, education and certifications were unavailable in the workspace.

## Implementation

- Added all primary routes, shared layout, light/dark theme, project directory (21 public projects across 4 featured case studies and 17 project entries), verified social/publishing channels, Flathub publisher and per-app links (8 Flathub apps), and optimized profile avatar in the navbar, footer, About summary, and JSON-LD.
- Redesigned the visual system into a minimal editorial / Swiss-technical aesthetic: light-first neutral palette with restrained cobalt accent and a neutral charcoal dark mode, translucent sticky header, geometric monogram mark, structured hero profile specification panel (replacing the hardcoded dark topology graphic), 2-column featured project cards, hairline-divided capability grid, case-study metadata strip, numbered component flow, integrated code-block headers, and structured About, Résumé, Writing, and Contact layouts.
- Added MDX draft handling, RSS, metadata, structured data and social assets. Added evidence and screenshot attribution in RESEARCH.md.
- Added GitHub Actions checks and a manual Cloudflare Pages deployment workflow, with domain and rollback instructions in README.md.
- Added Vitest, Playwright, axe and a build-output link checker. Production smoke tests and final results follow below.

## Release verification

- The final stack uses Astro 7 and MDX 8 on Node 24. Upgraded the initial framework choice following the dependency audit. The locked production dependency audit reports zero advisories.
- Astro check reported zero diagnostics. The production build generated 14 HTML pages plus RSS and sitemap. Vitest passed both tests. Built links and anchors validated across all 14 HTML pages.
- A separate temporary build using a test PDF and a test MDX article verified that the CV links activate and that published MDX appears in the writing route and RSS. Both test files stayed outside the portfolio source and production build.
- Public HTTP checks returned 200 for source, documentation, package distribution and screenshot links. LinkedIn returned HTTP 999 to the automated client, so the owner-supplied profile URL still needs browser confirmation.
- The Chrome tests exercise responsive rendering at 320, 390, 768, 1024 and 1440 pixels, mobile keyboard navigation, theme persistence, directory search, hidden drafts, copy code, and navigation with scripts disabled.

## Owner actions

- Supply an approved PDF CV and confirm public contact email, employment history, education and certifications to extend the profile. No article has been approved for publication yet.
- For deployment, Cloudflare Pages project `tobagin-dev` is live at `https://tobagin.dev` (with `tobagin.eu` and `www.tobagin.eu` redirecting 301 to `https://tobagin.dev` preserving path and query string). If you want CI-driven deploys from GitHub Actions, push the repository to GitHub and configure the `cloudflare-preview` and `cloudflare-production` environments as described in README.md.
- Check LinkedIn in an ordinary browser and review the private portfolio preview before authorizing a public release.

Final Astro 7 checks passed with two Vitest tests and 12 Playwright tests. Automated axe scans reported no violations on the tested routes in either theme. Local mobile Lighthouse results were 100 performance for the homepage and directory, and 96 for the Digger case study. Accessibility, best practices and SEO scored 100 on all three. No known site defects remain from these checks. Cross-browser and live Cloudflare behavior remain unverified. The authenticated Cloud preview serves the static build on port 3000.
