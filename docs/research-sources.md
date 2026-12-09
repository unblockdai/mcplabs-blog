# Research Sources

Collected 9 Dec 2026 with Exa web search and page fetches. Each entry says what
it contributed and how far to trust it. Vendor pages describe their own tools;
community repos are unofficial unless stated.

## Corrections to the brief

- **`npx ax` is not Cloudflare's.** The npm package `ax` (v0.20.1, MIT) is the
  CLI of **ora** (Era AI Labs), `github.com/ora/ax`. Its `audit` command scores
  any site 0–100 on ora's servers. It is a different scoring system from Cloudflare's.
- **Cloudflare's scanner is not, as far as we can find, open source.** Cloudflare
  published `isitagentready.com` (announced 17 Apr 2026) as a hosted service. It
  exposes a public scan API, a remote MCP endpoint and an Agent Skills index.
  A GitHub search for the scanner returned only third-party re-implementations.
  Re-check before telling a client the code is open.
- **Several "agent-ready" tools are community clones.** Their rubrics are
  reverse-engineered and do not always agree (see §Disagreements below).

## Primary sources (vendor and standards)

| Source | URL | Date | Contributed |
|---|---|---|---|
| Cloudflare blog: "Introducing the Agent Readiness score" | https://blog.cloudflare.com/agent-readiness/ | 2026-04-17 | Four scored dimensions; check list; Radar adoption data (robots.txt 78%, Content Signals 4%, Markdown negotiation 3.9%, MCP cards and API catalogs under 15 sites); per-check fix prompts; scanner as MCP server |
| Cloudflare blog: "From ranking to recommended" (AEO) | https://blog.cloudflare.com/aeo | 2026-08-06 | Checks grouped by effort: quick wins, technical groundwork, advanced integration, commerce (not scored). "Set up in Cloudflare" links for Markdown for Agents and managed robots.txt |
| Cloudflare blog: upgrading Cloudflare Docs (fetched in part) | https://blog.cloudflare.com/agent-readiness/ (later section) | 2026 | `/index.md` twins via URL rewrite + header transform; per-directory `llms.txt` for large sites; afdocs audit tooling; benchmark claim (31% fewer tokens, 66% faster) is Cloudflare's own |
| isitagentready.com full docs (`llms-full.txt`) | https://isitagentready.com/llms-full.txt | 2026 | API shape: `POST /api/scan` with `{"url":...}`, `format` param; 24 checks; level rules L0–L5; MCP endpoint `/mcp` |
| isitagentready.com home page | https://isitagentready.com/ | 2026 | Check categories; site-type presets (Content Site, API/Application, All Checks) |
| Cloudflare Agent Skills Discovery v0.2.0 | (schema at `schemas.agentskills.io/discovery/0.2.0/schema.json`, cited by several sources) | 2026 | `index.json` with `skills[]`, `digest` as sha256 |
| RFC 8288 (Link), RFC 9727 (API Catalog), RFC 8414 / RFC 9728 (OAuth discovery), RFC 9309 (robots.txt), RFC 8615 (`.well-known`) | IETF | published | Standards behind the checks |
| MCP Server Card | SEP-2127 (proposal) | draft | Shape of `/.well-known/mcp/server-card.json` |
| Content Signals | Cloudflare Content Signals Policy; IETF AI-preferences draft | 2025–2026 | `Content-Signal: search=, ai-input=, ai-train=` |
| llmstxt.org | https://llmstxt.org | 2024 proposal | `llms.txt` format (H1, blockquote summary, link sections) |
| ora `ax` CLI README and docs | https://ora.ai/docs/cli , https://www.npmjs.com/package/ax | 2026-12 | `ax audit`, `--min-score` exit codes, `ax generate-files`, `ax webmcp-audit`, `ax journey`, rate limits (30 scans + 6 forced per 24h per IP) |
| ora agent-ready skill | https://ora.ai/skill.md | 2026 | Playbook: baseline audit, read `topFixes` in order, smallest fix per check, re-audit. Warns not to read `maxScore - score` as uplift |

## Community tools (unofficial; read before installing)

| Repo | Licence | What it offers | Note |
|---|---|---|---|
| `matteobaccan/AgentReady` | MIT | 0–5 scorer, 22 Cloudflare checks + 8 extra, Python stdlib, `--remote` to compare | Its `docs/METHODOLOGY.md` explains how it recovered the ladder from the live API; says L5 needs `oauthDiscovery` and is unsure about `apiCatalog`. Reproduces 20/20 reference levels |
| `itaides/agent-readiness` | MIT | CLI for localhost, CI and pre-deploy; TypeScript library | Good for previews behind VPN |
| `webmaxru/agent-ready-check` | MIT | 113 checks in 13 layers; claims 12/12 level agreement with Cloudflare on its test set | Built on the book *The Agent-Ready Web* (Maxim Salnikov). Measured agreement on 276 check results |
| `isagentready` CLI / SDK (`BartWaardenburg/isagentready-cli`, org `isagentready`) | — | Scores, grades, fix steps, SDK | Separate service from Cloudflare's |
| `Pacamaraprogress/agent-readiness` | MIT | Claude skill: 24 checks, 25 AI bots in robots.txt, staging-folder fixes | Writes drafts only; good example of a "draft to staging" workflow |
| `ilang-ai/agent-ready-geo` | — | Skill claiming 100/100 | Treat claims of 100/100 with suspicion |
| `Cameloo1/agent-friendly` | MIT | Wraps Cloudflare's scanner into a local MCP with a safety gateway (blocks private IPs, rejects credentials in URLs) | Good SSRF guard reference |

## Consulting and service references

| Source | URL | Contributed |
|---|---|---|
| Webtures, "Agent Experience (AX) Consulting" | https://www.webtures.com/agent-experience/ | Four layers: Access, Context, Tools, Orchestration. Audit report, AI-visibility report, crawler-log analysis, human-agent trust test. Explicit "who this is not for" section |
| Optagen.ai AX | https://optagen.ai/ax | Productised ladder: AX Audit → AX Design → AX Implementation → AX Optimization retainer. Pricing "on inquiry" |
| Axidort | https://axidort.com/ | "Rescan with the same agents to show the change" as proof of result |
| Settle, "We Took Our Site From 25 to 83" | https://settlewithai.com/blog/making-your-site-agent-ready | Playbook from a real site: link relations on root URL (`describedby`, `alternate`) |
| DatoCMS, "How to make your website agent-ready" | https://www.datocms.com/blog/how-to-make-your-website-agent-ready | Agent Skills index with checksums for a real product |
| Contraption Soft agent-ready-site skill | https://contraptionsoft.com/skills/agent-ready-site/SKILL.md | Strong practical phases: learn the site, audit as an agent, robots and Content Signals, `llms.txt`, Markdown twins, verify with an Accept-header table, and "what to skip". Warns about rewrites catching `llms.txt`, and that a CDN identifies real crawlers by origin, so a user-agent test proves nothing |
| agenticplug.ai case study (360automation) | https://www.360automation.ai/blog/case-study-how-we-made-agenticplug-ai-website-agent-ready | "Never publish what you can't back." Source of our rule 6 |
| Citer Labs agent-readiness checklist | https://citerlabs.com/resources/agent-readiness-checklist | Evidence grade per check. Only crawler access has vendor-stated AI-visibility effect; no published study found for the rest. Cited for our evidence-grading approach |
| MACCUS, agent-ready website audit (10 Oct 2026) | https://maccus.fr/en/agent-ready-website/ | 24-item audit with curl commands |
| AgentsReady prompt | https://agentsready.dev/prompt | Phased agent prompt with "human gates" and a fresh-agent test |
| Geck / AXO (LinkedIn) | https://linkedin.com/company/geck-ai | Market term "Agentic Experience Optimization (AXO)" |

## Disagreements we found (keep these visible to clients)

1. **Level 5 rules.** isitagentready's own `llms-full.txt` says L5 = L4 + two of
   (Web Bot Auth, all four integration checks, auth metadata). `matteobaccan/AgentReady`
   reverse-engineered L5 as needing `oauthDiscovery` and reports a 20/20 fit.
   Both cannot be the complete story. Confirm against the live scanner.
2. **MCP protocol version in cards.** Cloudflare's blog shows `2025-06-18`; other
   sources use `2025-11-25` and a draft `2026-07-28`. Use the version your server actually speaks.
3. **Scanner check count.** Sources say 22, 23 and 24. The number moves as checks
   are added. Always state the count you ran.
4. **Commerce.** Cloudflare says commerce standards (x402, UCP, ACP) do not count
   toward its score. The ora `ax` audit reports a separate "Payments" layer (its
   example output shows `Payments 0/6 passed`). Keep commerce out of headline numbers.
5. **Content Signals.** Cloudflare scores them as a standalone check. Some sources
   describe them as stated preference only, with no enforcement.

## Claims we could not verify

- Token savings (up to 80% for Markdown; 31% fewer tokens for Cloudflare docs): vendor figures, no independent replication found.
- "Bloated llms.txt lowers agent success 3%, raises cost 20%" (Webtures): cited without a visible study.
- Princeton "30–40% visibility uplift from citations" (Webtures): not checked.
- Radar adoption percentages: Cloudflare's own dataset as of April 2026.
- `ax` "Top fixes" point estimates: ora says these are estimates.

## Gaps still open

- No official Cloudflare scanner repository was found. If one exists, it is not in the top search results.
- The exact current L5 rule should be checked by running the live scanner on
  a known level-5 site and on our own site once deployed.
- Pricing benchmarks for AX consulting: only "on inquiry" pages found. No
  reliable market data collected.
