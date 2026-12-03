# tobagin.dev

Thiago Fernandes’s software engineering portfolio. Astro generates static HTML for the profile, seven projects, technical writing, résumé and contact pages. Tailwind is available through the Vite plugin. Shared styles and theme tokens live in `src/styles/global.css`. Browser JavaScript covers the mobile menu, theme, directory filters, and reading helpers.

## Local development

Use Node 24 (or a supported newer even-numbered release) and npm.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
npm run test:links
npx playwright install --with-deps chromium
npm run test:e2e
```

Set `ASTRO_TELEMETRY_DISABLED=1` for restricted build environments. Use `CHROMIUM_PATH=/path/to/chromium` to run Playwright with a compatible system browser. Run `npm run preview` to inspect `dist/`. For a representative performance audit, start the production preview and run `npx lighthouse http://localhost:4321/ --only-categories=performance,accessibility,best-practices,seo`. The built-link check validates page, asset and anchor references. Use `npm run test:links -- --external` for an optional live check. Bot protection and external service outages can affect that check.

## Content

- Add or update Markdown in `src/content/projects/`. Frontmatter defines the category, status, stack, project source, release or docs URL and display order. Use `featured: true` only for projects with a full case study.
- Add Markdown or MDX in `src/content/writing/`. Drafts are excluded from routes, indexes and RSS. Set `draft: false` and an ISO date for reviewed articles. Fenced code uses Shiki, with a copy control in supported browsers.
- Update confirmed profile and skill information in `src/lib/site.ts` and the About and Résumé pages. Use [RESEARCH.md](RESEARCH.md) to review case-study evidence.
- Place the approved public PDF at `public/resume/thiago-fernandes-cv.pdf`. The download appears on the homepage and résumé after a rebuild. Replace the PDF at the same path for future updates and review its metadata before publication.

## Cloudflare Pages deployment

The build emits `dist/`. Cloudflare Pages serves the files directly and reads `public/_headers` and `public/_redirects` from the generated build. `tobagin.dev` is the canonical site in `astro.config.mjs`.

1. Create a Cloudflare Pages **Direct Upload** project. Set its production branch to the GitHub default branch. For native Git integration instead, use `npm run build` and output `dist`, and disable the manual deploy workflow to keep a single deployment path.
2. In GitHub, create `cloudflare-preview` and `cloudflare-production` environments. Set the repository variables `CLOUDFLARE_ACCOUNT_ID` and `CF_PAGES_PROJECT` and the environment secret `CLOUDFLARE_API_TOKEN` with Cloudflare Pages edit scope for the account. Configure production reviewers and restrict the environment to the default branch.
3. Run **Deploy to Cloudflare Pages** with target **preview** from a review branch or the default branch. It runs checks and uploads using an isolated branch name. Use Cloudflare Access for reviewer-only preview URLs. Check the preview and run production from the default branch once approved.
4. In Pages → Custom domains, attach `tobagin.dev`. Verify DNS and Cloudflare’s managed certificate. Configure Cloudflare SSL/TLS to redirect HTTP traffic to HTTPS. Add `www.tobagin.dev` only if you intend to support it, and redirect it to the apex.
5. For `tobagin.eu`, add the domain to Cloudflare and provision proxied DNS for each host to redirect. With a valid edge certificate active, create a Single Redirect Rule matching `http.host in {"tobagin.eu" "www.tobagin.eu"}`. Use destination expression `concat("https://tobagin.dev", http.request.uri.path)`, status **301**, and **Preserve query string**. This rule belongs to the secondary zone. Verify the apex and any supported aliases over HTTP and HTTPS.
6. Verify production, canonical links and redirect preservation. For example, `curl -I 'https://tobagin.eu/projects/?ref=portfolio'` should return 301 with location `https://tobagin.dev/projects/?ref=portfolio`. Check `/robots.txt`, `/sitemap-index.xml`, and `/rss.xml`.

If the primary hostname serves production, optionally redirect the production `pages.dev` hostname to it using Cloudflare Bulk Redirects, preserving path and query and leaving preview subdomains available. Preview HTML deliberately has production canonical metadata.

### Rollback

In Pages → Deployments, choose a previous working production deployment and select **Rollback to this deployment**. Verify the primary hostname and the affected paths. Revert the corresponding Git change before the next release. Rollback restores site content. DNS and Redirect Rules are managed separately in Cloudflare.

## Maintenance

See [AGENTS.md](AGENTS.md) for conventions and [HANDOFF.md](HANDOFF.md) for the current verification state. The repository has no production runtime dependencies beyond static hosting.
