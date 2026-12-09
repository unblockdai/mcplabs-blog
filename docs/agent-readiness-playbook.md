# Agent-Readiness Playbook

Working playbook for auditing and fixing a website so AI agents can read it,
understand it and, where the business wants, act on it. Written from the
research in [research-sources.md](./research-sources.md) (collected Dec 2026).
It is a living document: standards are drafts and scanners change, so re-verify
before you quote a score to a client.

---

## 1. What "agent-ready" means

An agent visiting a site does one of two jobs for a person:

1. **Answer** a question ("who can fix my drainage in Bryant, and roughly what does it cost?")
2. **Act** on the person's behalf ("send this shop an inquiry", "book a slot")

A site is agent-ready when the agent can (a) get in, (b) read the real content
cheaply, (c) understand what the business offers, and (d) take the actions the
owner has approved, without guessing.

```
            ┌──────────────────────── agent visits the site ────────────────────────┐
            │                                                                       │
   1 ACCESS ──► 2 READ ──────────► 3 UNDERSTAND ──────────► 4 ACT ──► 5 FINISH      │
   allowed in?  content in HTML?   facts, prices, areas,    forms, APIs,  multi-   │
   robots.txt,  Markdown, sitemap  structured data, terms   MCP, OAuth     step job  │
   AI-bot rules                                                                     │
            └───────────────────────────────────────────────────────────────────────┘
   Fix order: a later layer is useless until the earlier ones work.
```

Sources of this framing: Netlify's "Agent Experience" (AX) framing as used by
Webtures; Cloudflare's five scanner categories. See research-sources.md.

---

## 2. The standards map

Status matters. A check that tests a **draft** can be "failed" by a scanner
while still being harmless to skip. Column "Implement if" is our judgement,
not a vendor's.

| Layer | Check | Status (Dec 2026) | Implement if |
|---|---|---|---|
| Discoverability | `robots.txt` (RFC 9309) | Standard | Every site |
| Discoverability | `sitemap.xml` | De facto | Every site |
| Discoverability | Link response headers (RFC 8288) | Standard | You have the files the headers point to |
| Discoverability | DNS-AID | Draft | You run an agent endpoint and can sign DNS |
| Content | Markdown content negotiation (`Accept: text/markdown`) | Emerging | Content-heavy site with a server that can vary responses |
| Content | `llms.txt` | Community proposal (llmstxt.org) | Almost every content site; hand-written, short |
| Bot control | AI-bot rules in `robots.txt` | Practice | You have a view on AI search vs training crawlers |
| Bot control | Content Signals (`Content-Signal:` line) | Cloudflare / IETF AI-preferences draft | You want to state a preference (not enforcement) |
| Bot control | Web Bot Auth (IETF draft) | Draft | Your site sends bot requests to other sites |
| Capabilities | API Catalog (RFC 9727) | Standard | You have a public API |
| Capabilities | OAuth discovery (RFC 8414 / RFC 9728) | Standard | You run an OAuth server or protect an API with OAuth |
| Capabilities | MCP Server Card | Draft (SEP-2127) | You run a **working** remote MCP server |
| Capabilities | Agent Skills index (`/.well-known/agent-skills/index.json`) | Cloudflare proposal v0.2.0 | You ship skills that teach agents your product |
| Capabilities | A2A Agent Card | Vendor/community | You run a working A2A agent |
| Capabilities | WebMCP | Browser proposal | Pages have actions an in-browser agent could call |
| Capabilities | ARD / AI catalog, Poppy, Auth.md | Drafts | Only with something real to list |
| Commerce | x402, MPP, UCP, ACP, AP2 | Emerging | You sell per request or run a shop. Not in the Cloudflare score |

Rule we hold ourselves to: **do not publish a discovery file for a service
that does not work.** An MCP card pointing at a dead endpoint, or an API
catalog for an API you don't have, makes agents fail and makes the site look
worse than having nothing.

---

## 3. The tools

| Tool | What it is | Use it for | Caveat |
|---|---|---|---|
| **isitagentready.com** (Cloudflare) | Hosted scanner, free, no account. 0–5 level, 4 scored dimensions, per-check evidence, fix prompts | The reference score most buyers will recognise. `POST https://isitagentready.com/api/scan` with `{"url": ...}` | Hosted. We found **no official Cloudflare open-source scanner repository**. The code is not public; the site exposes an MCP endpoint (`/mcp`), an Agent Skills index and a public scan API |
| **`npx ax`** (ora, npm package `ax`, MIT) | Terminal CLI from **ora / Era AI Labs**, not Cloudflare. `ax audit <url>` gives a 0–100 score, failing checks and ranked fixes. `ax generate-files` drafts `llms.txt`, `ard.json`, `robots.txt` edits, API catalog, MCP cards. `ax webmcp-audit` checks WebMCP tools in a real browser. `ax journey` runs a real agent on a preset task | CI gate with `--min-score`, drafts of the files, a second opinion on the same site | Its score is ora's, not Cloudflare's. Scans run on ora's servers; rate-limited per IP. Do not mix ora scores and Cloudflare levels in one table |
| Open-source re-implementations | `matteobaccan/AgentReady` (MIT, reproduces Cloudflare's 22 checks + ladder, Python stdlib), `itaides/agent-readiness` (MIT, localhost and CI), `webmaxru/agent-ready-check` (MIT, 113 checks, compares against Cloudflare), `BartWaardenburg/isagentready-cli` (SDK + CLI) | Localhost and pre-deploy checks, or when the hosted scanner is down | Unofficial. Their ladders are reverse-engineered and do not always agree with each other |
| `agent-readiness-scan` skill, Claude skills (`agent-readiness`, `agent-ready-geo`) | Packaged workflows for an agent | Repeatable audit and fix prompts | Community work; read before installing |

Rule: **always report which tool produced which number.** A "level 2" from
Cloudflare and "76/100" from ora are different measurements.

---

## 4. The level ladder (Cloudflare, as documented)

Sources disagree on the top rung, so treat level 5 as unverified until you
check the live scanner.

```
Level 0  Not Ready            fewer than 2 of: robots.txt, sitemap, Link headers
Level 1  Basic Web Presence   2 of 3 of the above
Level 2  Bot-Aware            + AI-bot rules in robots.txt AND Content Signals
Level 3  Agent-Readable       + Markdown content negotiation
Level 4  Agent-Integrated     + ONE of: MCP Server Card, A2A card, Agent Skills, API Catalog
Level 5  Agent-Native         + (per docs) Web Bot Auth / auth metadata; one reverse-engineered
                                reading says OAuth discovery. UNVERIFIED — check before quoting
```

Practical meaning: a brochure website with no API can realistically reach
**level 3** honestly. Level 4 needs something real to advertise (an API, an
MCP server, or skills). Do not chase level 4 with empty files.

---

## 5. The consulting method

```
 ┌─────────┐   ┌────────────┐   ┌─────────┐   ┌─────────┐   ┌──────────┐
 │ 1 AUDIT │──►│ 2 PRIORITISE│──►│ 3 FIX   │──►│ 4 VERIFY│──►│ 5 MONITOR│
 └─────────┘   └────────────┘   └─────────┘   └─────────┘   └──────────┘
  scanner +      rank by impact,   smallest      scanner rescan     monthly rescan,
  curl checks    skip what does    change per    + one real agent   alert on drops,
  + real agent   not apply         check, one    task from the      re-run the
  task on the                      PR per phase  public URL only    real task
  live site
```

### 5.1 Audit (week 1)

1. Run the hosted scan and save the JSON: `POST https://isitagentready.com/api/scan`.
2. Run `npx ax audit https://<site> --json > audit.json` for a second view.
3. `curl` the basics by hand (see §8). Scanners read headers; humans must confirm the content is there.
4. **Do a real task.** Pick one question a customer would ask an agent and answer
   it *only* from the live site. Write down every fact the site could not give
   (service area, price range, hours, response time, licence, how to reach a human).
   These content gaps are often worth more than any header.
5. Check the site renders its text without JavaScript. An empty SPA shell is the
   single most common failure for real agents.

### 5.2 Prioritise

Score each finding on **impact × applicability**. A `robots.txt` problem blocks
everything (impact high, applies to all). An OAuth server check applies only if
the site has logins (often "does not apply").

| Business type | Usually do | Usually skip (say why) |
|---|---|---|
| Local service / brochure site | robots.txt + Content Signals, sitemap, `llms.txt`, JSON-LD (LocalBusiness), plain-text facts, contact details | MCP card, OAuth, x402, API catalog |
| SaaS with public API | everything above + API Catalog + OpenAPI link header + OAuth discovery + MCP card *if a server runs* | Commerce protocols unless you sell per request |
| Docs / content publisher | `llms.txt` per section, `.md` twin per page, Link headers, Markdown negotiation | Commerce |
| Shop | robots.txt, product JSON-LD, clear checkout facts, UCP/ACP only with a working checkout | MCP card unless you run one |

### 5.3 Fix

- One PR per phase: (1) access and robots, (2) machine-readable copies, (3)
  discovery files, (4) actions and docs. Never weaken security (captchas, bot
  protection, auth) to raise a score; tell the client the trade-off and let them decide.
- Generate files from the site's own data when the framework allows it. A
  hand-written `llms.txt` goes stale the first time a page is published.
- For a static host, `Accept`-based negotiation may be impossible. Serve
  `/page.md` URLs at build time and say so in `llms.txt`.

### 5.4 Verify

- Rescan with the same tool and the same check selection. Record the date, the
  selected checks and the tool version. Compare before/after, not against other sites.
- Repeat the **real task** from 5.1 starting from `llms.txt` alone. Compare the answer.
- Run the table in §8 against the **live** URL, not localhost.

### 5.5 Monitor

Monthly rescan (scanner score, `ax audit --min-score` in CI for the site repo),
crawler logs for AI bots, and a re-run of the real task. Scanner scores move
when *scanner definitions* change, so a drop is not always a regression.

---

## 6. Implementation recipes (Astro on Cloudflare Workers)

| Item | How | Verify |
|---|---|---|
| `robots.txt` | Static file in `public/robots.txt` with AI-bot groups and `Content-Signal:` in **every** named group (a named group replaces `*`) | `curl -s https://<site>/robots.txt` |
| `llms.txt` | Static file in `public/` for now; generate from the page list when content grows | `curl -sI https://<site>/llms.txt` returns `text/plain` |
| Sitemap | `@astrojs/sitemap` (already installed); set `site:` to the real domain | `curl -s https://<site>/sitemap-index.xml` |
| JSON-LD | `Organization` / `LocalBusiness` on home, `Service` on service pages, `Article` on posts | Google Rich Results test; visible-text parity |
| Markdown twins | Build step writes `dist/<page>.md` from the rendered HTML of real pages only | `curl -s https://<site>/services.md` |
| Link headers | Needs a Worker or Transform Rule (static assets do not set them). Add only for files that exist | `curl -sI https://<site>/ \| grep -i ^link` |
| Markdown negotiation | Needs a Worker that rewrites by allowlist. Do not use a pattern like "every path" | `curl -s -H 'Accept: text/markdown' https://<site>/services` |

---

## 7. Pitfalls we have to design around

1. **Rewrites that catch too much.** An Accept-based Markdown rewrite that matches
   "every path without a dot" also catches `llms.txt`, images, API routes and
   form posts. Agents then get a 404 on `llms.txt` and a 405 on the contact form,
   while every browser test passes. Use an allowlist of real pages.
2. **CDN and firewall bot rules.** A CDN can block AI crawlers or inject its own
   `robots.txt` lines that contradict yours. Check the dashboard, not just the file.
   A curl from your laptop cannot prove a real crawler is allowed.
3. **Content Signals are a preference, not a block.** Say so to clients.
4. **Vendor claims about AI visibility are mostly unproven.** The only
   AI-visibility link we found vendors state themselves is crawler access
   (OpenAI, Anthropic, Perplexity say their search crawlers obey robots.txt).
   Google says it does not need special AI files or Markdown for its AI features.
   Sell agent usability and lead capture, not guaranteed citations.
5. **Bloated context files hurt.** Machine-generated `llms.txt` with thousands of
   lines can exceed context windows. Keep it short, hand-checked, and linked to
   the best pages. (Cloudflare split its own docs into per-directory files for this reason.)
6. **Publish only what you can back.** A "book a call" action that points at a
   dead form is worse than no action. Agentic-commerce and MCP files need a working target.
7. **Score-chasing.** Filling every check to hit 100 is not the goal. The goal is a
   real agent completing a real task. A low score with a working task beats a
   perfect score with a broken one.
8. **Scanner reach.** Hosted scanners cannot see localhost, staging behind VPN, or
   login-only pages. Use a local scanner or `ax audit --tunnel` for previews, and
   never tunnel an app holding real credentials.

---

## 8. Verification checklist (curl)

```sh
SITE=https://example.com

curl -sI  $SITE/robots.txt                     # 200, text/plain
curl -s   $SITE/robots.txt | grep -i content-signal
curl -sI  $SITE/sitemap-index.xml              # 200
curl -sI  $SITE/llms.txt                       # 200, text/plain, and no HTML
curl -s   $SITE/ | grep -c 'application/ld+json'   # JSON-LD present
curl -s   $SITE/ | head -c 400                 # real text in HTML, not an empty shell
curl -sI  $SITE/ | grep -i '^link' || echo "no Link headers (ok if no files behind them)"
curl -s -H 'Accept: text/markdown' -o /dev/null -w '%{http_code} %{content_type}\n' $SITE/services
curl -s -o /dev/null -w '%{http_code}\n' $SITE/llms.txt   # must not be rewritten to markdown
curl -s -o /dev/null -w '%{http_code}\n' $SITE/does-not-exist   # expect 404
```

Then, separately: `npx ax audit $SITE` and the hosted scan. Record both.

---

## 9. Decisions only the business owner can make

| Decision | Default we shipped | Why it's theirs |
|---|---|---|
| Allow AI training on content? (`ai-train`) | `ai-train=no` | Commercial and legal choice |
| Allow AI search and answers? (`search`, `ai-input`) | `yes` | Usually wanted for lead generation |
| Which actions may an agent take? | none documented | Consent and liability |
| Contact route for agents and humans | placeholder email in `src/consts.ts` | Real mailbox they monitor |
| Pricing | not published; scoped after audit | Their offer |
| Named clients, case studies, testimonials | none | We must not invent them |
