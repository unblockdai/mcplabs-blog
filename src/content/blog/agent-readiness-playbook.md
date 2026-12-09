---
title: "The agent-readiness playbook: audit, fix, verify, monitor"
description: "How to check whether AI agents can read and act on your website, what to fix first, and how to prove the change worked."
pubDate: "2026-12-09"
heroImage: "/blog-placeholder-1.jpg"
---

An AI agent visiting your site is usually doing one of two jobs for a person: answering a question, or
acting on the person's behalf. A site is agent-ready when the agent can get in, read the real content
cheaply, understand what you offer, and take the actions you have approved, without guessing.

## The four questions

1. **Access.** Can the agent get in? Check `robots.txt`, your sitemap, AI-crawler rules, and any bot wall that also stops real visitors.
2. **Read.** Is the real content in the HTML? An empty JavaScript shell is the most common failure we see.
3. **Understand.** Are services, areas served, prices, hours and terms stated plainly, with structured data that matches the page?
4. **Act.** Where you choose, can an agent contact you, book, or call a documented API, under a clear consent rule?

```
 ACCESS ──► READ ──► UNDERSTAND ──► ACT ──► FINISH
 robots.txt  HTML    facts, terms    forms,   multi-step
 sitemap     real    structured      APIs,    job done
 bot rules   text    data            MCP
```

## Scanners, and what they measure

- **Cloudflare's hosted scanner** (`isitagentready.com`) gives a level from 0 to 5 and a result per check. It is free and has no account. The code is hosted, not open source as far as we can find.
- **`npx ax audit`** is a separate CLI from ora. It gives a 0–100 score and a ranked fix list. Its score is not comparable to Cloudflare's level.
- Community tools such as `matteobaccan/AgentReady` and `itaides/agent-readiness` (both MIT) reproduce parts of the scanners for localhost and CI.

Always record which tool produced which number.

## Work in this order

```
 AUDIT ──► PRIORITISE ──► FIX ──► VERIFY ──► MONITOR
 scan +    impact x       one      rescan +    monthly
 curl +    applies        change   the real    rescan
 real task               per step  task
```

1. **Audit.** Run the hosted scan and a second tool. Check the basics by hand with `curl`. Then ask one question a customer would ask an agent, answered only from your live site. Log every fact the site could not give.
2. **Prioritise.** Fix blockers first. Skip checks that do not apply to your business, and say why.
3. **Fix.** One reviewed change per step. Generate files from your own content where you can.
4. **Verify.** Rescan with the same settings, and repeat the real task starting from your `llms.txt` alone.
5. **Monitor.** Scanner definitions change, so a score drop is not always a regression.

## Pitfalls to design around

- **Rewrites that catch too much.** A Markdown rewrite that matches "every path" also catches `llms.txt`, images and form posts. Use an allowlist of real pages.
- **CDN bot rules.** Your CDN can block AI crawlers or add `robots.txt` lines that contradict yours. Check the dashboard.
- **Content Signals are a preference, not a block.**
- **Do not publish what you cannot back.** A discovery file for a service that does not run makes agents fail.
- **Do not chase 100.** A low score with a working task beats a perfect score with a broken one.

## Decisions that belong to you

Whether AI companies may train on your content, which actions an agent may take on your behalf, and what
contact route agents and people should use are business decisions. Make them explicitly before the
technical work, and write them down.

*Standards in this area are drafts and scanners change. Re-check before you rely on a specific rule.*
