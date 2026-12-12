# MCP Labs: agent-readiness consulting site

Marketing and playbook site for an agent-readiness consultancy. Built with
[Astro](https://astro.build) and deployed as a static site on
[Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/).
It started from Cloudflare's Astro blog starter.

```
 /                 home: why now, four layers, how we work, rules
 /services         audit, implementation, monitoring packages
 /audit            free first look: commands anyone can run
 /blog             playbook articles (content collection in src/content/blog/)
 /about            approach, principles, independence
 /robots.txt       AI-crawler policy and Content-Signal (public/)
 /llms.txt         short, hand-checked index for agents (public/)
 /sitemap-index.xml, /rss.xml   generated at build
```

## Before launch

Placeholders that must be replaced by the business owner:

- `src/consts.ts`: `SITE_TITLE` (working name), `CONTACT_EMAIL`
- `astro.config.mjs`: `site` (currently `https://example.com`)
- `public/robots.txt` and `public/llms.txt`: domain in every URL
- `public/robots.txt`: `ai-train` value (placeholder `no`)
- `src/pages/about.astro`: team section
- No prices, client names or testimonials are published. Keep it that way unless they are verified.

## Docs

- [`docs/agent-readiness-playbook.md`](docs/agent-readiness-playbook.md): standards, tools, method, pitfalls, verification
- [`docs/research-sources.md`](docs/research-sources.md): every source, what it contributed, and what we could not verify
- [`docs/site-refactor-plan.md`](docs/site-refactor-plan.md): what changed from the template and what is left

## Commands

Run from the repository root.

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Build and run locally with Wrangler |
| `npm run deploy` | Deploy to Cloudflare Workers |

## Verify a build

```sh
npm run build
ls dist/robots.txt dist/llms.txt dist/sitemap-index.xml
```

Then check the live site with the commands in `docs/agent-readiness-playbook.md` §8.
