# Site Refactor Plan: from Astro starter to agent-readiness consultancy

Status: first pass built and verified locally (`npm run build` passes, type check passes). Not yet
deployed. Placeholders need owner input before launch (see §5).

## 1. Goal and offer

Sell agent-readiness work to startups and businesses in three steps, each a decision point:

```
  FREE FIRST LOOK ──► AUDIT (written, ranked) ──► IMPLEMENT (reviewed PRs) ──► MONITOR (retainer)
   self-serve            paid, scoped after         paid, phase by phase         paid, monthly
   /audit                /services                  /services                    /services
```

The free first look is the top of the funnel and the proof of method: it shows
visitors the same checks we run. Scope and price are agreed after the audit.

## 2. Site map

```
  /                 Home: why now (sourced stats), four layers, how we work, rules
  ├── /services     Audit · Implement · Monitor, fit, what we won't do
  ├── /audit        Free first look: hosted scan, ax audit, curl checks, real-task test
  ├── /blog         "Playbook" index (content collection)
  │   └── /blog/agent-readiness-playbook
  ├── /about        Approach, beliefs, sources, independence, team (TODO)
  ├── /robots.txt   AI-crawler policy + Content-Signal (static)
  ├── /llms.txt     hand-checked index for agents (static)
  ├── /sitemap-index.xml   generated
  └── /rss.xml             generated
```

Navigation: Home · Services · Free first look · Playbook · About.

## 3. What changed from the template

| Area | Before (Cloudflare Astro starter) | After |
|---|---|---|
| Brand | "Astro Blog", "Your name here" | `MCP Labs` (working name, `src/consts.ts`) |
| Home | "Hello, Astronaut" starter text | Consulting home page with sourced claims |
| Pages | Lorem ipsum "About" | Services, Free first look, About (real copy, no invented facts) |
| Blog | 5 lorem-ipsum template posts | 1 playbook article; template posts removed (recoverable from git history) |
| Header/footer | Astro social links, template copy | Consulting nav; footer disclaimer on independence from Cloudflare and ora |
| Layout | `BlogPost` only | New `Page` layout for non-article pages |
| `robots.txt` | none | AI-crawler policy with `Content-Signal` (placeholder `ai-train=no`) |
| `llms.txt` | none | Short hand-written index linking the real pages |
| Structured data | none | `Organization` JSON-LD on the home page |
| `package.json` description | template text | consultancy description |
| `README.md` | Cloudflare template README | Site map, placeholders list, commands, docs index |
| `docs/` | did not exist | playbook, research sources, this plan |

## 4. Deliberately not done (and why)

| Not done | Reason |
|---|---|
| Prices or package fees | Scope is agreed after audit; a number we invent would be a false claim |
| Named clients, case studies, testimonials, logos | None verified. We must not invent them |
| Team bio | Needs the real people's facts. Placeholder comment in `about.astro` |
| Contact mailbox | `hello@example.com` is a placeholder |
| Markdown negotiation (`Accept: text/markdown`) | Needs a Worker with an allowlist of real pages. Static assets cannot vary by header. Would be the next step |
| `.md` twins of every page | Build-step work. Playbook §6 lists the recipe |
| Link response headers | Need a Worker or Transform Rule. Only add headers for files that exist |
| API catalog, MCP server card, Agent Skills index | We run no API, MCP server or skills. Publishing them would be the false-promise pattern we warn clients against |
| Commerce protocols (x402, ACP, UCP) | We sell services, not per-request or checkout |
| Web Bot Auth | Our site makes no outbound agent requests |
| Analytics, forms, cookies | Not needed for launch; adding them changes the privacy surface |

## 5. Decisions and placeholders for the owner

| # | Item | Where | Current value |
|---|---|---|---|
| 1 | Brand name | `src/consts.ts` `SITE_TITLE` | MCP Labs (working) |
| 2 | Domain | `astro.config.mjs` `site`, `public/robots.txt`, `public/llms.txt` | `https://example.com` |
| 3 | Contact mailbox | `src/consts.ts` `CONTACT_EMAIL` | `hello@example.com` |
| 4 | Training policy | `public/robots.txt` `ai-train` | `no` (placeholder; owner's call) |
| 5 | Search and answer policy | `public/robots.txt` `search`, `ai-input` | `yes` |
| 6 | Team section | `src/pages/about.astro` | Empty, with TODO comment |
| 7 | Actions an agent may take | (none published) | Keep none until a working, consented flow exists |
| 8 | Pricing model | (none published) | Scoped after audit |

## 6. Expected scanner result (prediction, to verify after deploy)

Predicted from the Cloudflare rules in `docs/agent-readiness-playbook.md` §4, not yet measured:

```
  robots.txt         ✓  (public/robots.txt)
  sitemap            ✓  (sitemap-index.xml)
  Link headers       ✗  (none set)                      → L1 still met (2 of 3)
  AI-bot rules       ✓  (* group, per the reading that a * group passes)
  Content Signals    ✓  (Content-Signal in * group)     → L2 expected
  Markdown negotiation ✗                                  → L3 not met
  L4+ integration    ✗  (no MCP, API catalog, skills)
  predicted level: 2 (Bot-Aware)
```

If the live scanner disagrees, record the difference and the check name in the
playbook. Do not adjust the site to chase the score.

## 7. Verification done in this pass

- `npm run build`: passes. Routes generated: `/`, `/services/`, `/audit/`, `/about/`, `/blog/`, `/blog/agent-readiness-playbook/`, `/rss.xml`, sitemap.
- `npx tsc --noEmit`: passes.
- Built HTML: no lorem ipsum, "Your name here", or template starter text.
- `dist/robots.txt` and `dist/llms.txt` present and served as text.
- Screenshots (1000 px desktop viewport) of home and services: layout, nav, cards and tags render.

Not yet done: mobile-width screenshots, link checker across pages, live-URL checks, hosted and `ax` scans on the deployed site.

## 8. Next steps (in order)

1. Owner fills the §5 placeholders.
2. Deploy: `npm run deploy` (Wrangler). Confirm `wrangler.json` name and account.
3. Run the §8 checklist in the playbook against the live URL, then the hosted scan and `npx ax audit`. Record both results in this file.
4. Decide on Markdown negotiation and `.md` twins with a Worker allowlist. Test with the Accept-header table: real pages, `llms.txt`, `robots.txt`, sitemap, images, and a POST to any form.
5. Replace hand-written `llms.txt` with a generated one once the page list is stable.
6. Write the team section and real case studies only when they can be verified.
