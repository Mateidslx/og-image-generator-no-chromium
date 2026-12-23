# OG Image Generator Without Chromium (1200x630 PNG & SVG)

Zero-Puppeteer starter kit & Python CLI for generating crisp **1200×630 Open Graph social cards** in **Next.js**, **Astro**, **CI pipelines**, and static blogs using [Dynamic OG Image & Social Card Generator API](https://rapidapi.com/MateiDeSaintLeger/api/dynamic-og-image-social-card-generator-api) (free tier available).


**[Try Free in RapidAPI Playground (No Credit Card) →](https://rapidapi.com/MateiDeSaintLeger/api/dynamic-og-image-social-card-generator-api/playground)**

### Live API Output Previews (`1200×630` PNG, Zero Chromium)

| `obsidian-dev` | `editorial-light` | `saas-clean` |
| :---: | :---: | :---: |
| ![obsidian-dev](assets/card-obsidian-dev.png) | ![editorial-light](assets/card-editorial-light.png) | ![saas-clean](assets/card-saas-clean.png) |

## Why Skip Headless Chrome?
- **No cold starts** (~135–171 ms 2× supersampled Pillow rendering)
- **Zero Chromium / font crashes** on serverless hosts
- **5 tuned editorial presets**: `editorial-light`, `obsidian-dev`, `saas-clean`, `changelog`, `quote`

## Quickstart (Python CLI — stdlib only)

```bash
export RAPIDAPI_KEY="YOUR_RAPIDAPI_KEY"
python3 og_card_cli.py \
  --title "Ship Open Graph Cards Without Puppeteer" \
  --subtitle "Sub-100ms 1200x630 PNG & SVG previews" \
  --template obsidian-dev \
  --out social-card.png
```

## Direct `<img>` / `og:image` GET Endpoint (`GET /v2/og/image`)

Need a cacheable PNG directly in `<meta property="og:image">` or Markdown? Call `GET /v2/og/image` with query parameters (`title`, `subtitle`, `template`, `tag`, `brand`):

```html
<img src="https://dynamic-og-image-social-card-generator-api.p.rapidapi.com/v2/og/image?title=Zero-Chromium+OG+Cards&template=obsidian-dev" width="1200" height="630" alt="OG Card" />
```

**[Try the Live Interactive 1200×630 OG Studio (Zero-Cost Browser Export) →](https://kai-docs.kai-apis.workers.dev/#og-studio)**

## Next.js App Router & Astro
- Next.js route handler: [`examples/nextjs-route.ts`](examples/nextjs-route.ts)
- Astro / Node.js 18+ helper: [`examples/astro-og.mjs`](examples/astro-og.mjs)

## Companion DevOps & SEO APIs (Free Tiers Included)
- **[SSL Certificate, DNS & Domain Health Monitor API](https://rapidapi.com/MateiDeSaintLeger/api/ssl-certificate-dns-domain-health-monitor-api)** — live TLS expiry, Cloudflare DoH DNS, SPF/DMARC score (0–100)
- **[Link Preview, OpenGraph & SEO Meta Extractor API](https://rapidapi.com/MateiDeSaintLeger/api/link-preview-opengraph-seo-meta-extractor-api)** — SSRF-safe OpenGraph, Twitter Card, JSON-LD & SEO audit
- **[All 18 Deterministic APIs Portal](https://kai-docs.kai-apis.workers.dev)** | **[GitHub Starters](https://github.com/Mateidslx/kai-apis-starters)**

## Ecosystem & Benchmarks

- **Official MCP Registry**: `io.github.Mateidslx/mcp-ai-guardrails-server` ([Registry API](https://registry.modelcontextprotocol.io/v0/servers?search=mcp-ai-guardrails-server))
- **Glama Listing (rated A)**: [Inspect & test tools online](https://glama.ai/mcp/servers/Mateidslx/mcp-ai-guardrails-server)
- **Live Benchmarks (111 ms Zero-Chromium OG + 9 MCP Guardrails)**: [Read on DEV.to](https://dev.to/mateidslx/how-i-built-a-zero-chromium-dynamic-og-image-api-111-ms-9-deterministic-mcp-guardrails-for-ai-3o05)
- **All 18 APIs (Free Tiers on RapidAPI)**: [Developer Portal](https://kai-docs.kai-apis.workers.dev) · [Interactive Catalog](https://mateidslx.github.io/kai-apis-starters/)

## License
MIT

---

## Related Production Tools (Free Tiers Included)

- **MCP Server on PyPI (`uvx mcp-ai-guardrails` v0.4.0):** 10 deterministic guardrails for Claude Desktop, Cursor & Windsurf — [PyPI](https://pypi.org/project/mcp-ai-guardrails/) · [GitHub](https://github.com/Mateidslx/mcp-ai-guardrails-server) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=mcp-ai-guardrails)
- **Sub-60ms Disposable Email & Trial-Abuse Blocker:** 12,729+ burner domains + live DoH MX/SPF/DMARC — [Starters](https://github.com/Mateidslx/disposable-email-blocker-starter) · [Writeup](https://dev.to/mateidslx/how-i-built-a-sub-60ms-disposable-email-trial-abuse-blocker-on-cloudflare-workers-12729-domains-22l6)
- **Zero-Chromium A4 Invoice PDF & SEPA QR API:** ~35ms exact Decimal math, EU VAT — [Starters](https://github.com/Mateidslx/zero-chromium-invoice-pdf-starter)
- **Zero-Key Browser Sandbox (7 live tools, no signup):** [kai-docs.kai-apis.workers.dev](https://kai-docs.kai-apis.workers.dev/)
