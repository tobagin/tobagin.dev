# Repository conventions

This is Thiago Fernandes’s static Astro portfolio. Run commands from the repository root with Node 24+ and npm. Use `npm ci`, `npm run check`, `npm test`, `npm run build`, `npm run test:links`, and `npm run test:e2e`. Playwright tests the built site, so rebuild after source changes. See README.md for browser setup.

- Keep routes and metadata in `src/pages` and reusable Astro markup in `src/components` and `src/layouts`. Use the shared tokens in `src/styles/global.css` and progressive enhancement for interactions.
- Use the Astro schemas in `src/content.config.ts`. Preserve project IDs and published slugs. Keep writing in draft mode until reviewed.
- Verify capability claims against public source, record evidence in RESEARCH.md, and preserve contributor and upstream credits. Describe experimental work at the scope the evidence supports.
- Profile fields require owner confirmation. Keep personal contact information, résumé details and credentials out of the repository unless approved for publication.
- Keep the static build usable with scripts disabled, add keyboard affordances for interactions, and check both themes.
- Update HANDOFF.md after substantial work. Run checks before delivery. Ask before public deployment or live DNS changes.
