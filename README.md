<p align="center">
  <a href="https://nayma.ai/">
    <img src="public/icon-256.png" alt="NAYMA logo" width="96" height="96" />
  </a>
</p>

<h1 align="center">NAYMA — AI-Powered Products, Platforms &amp; Enterprise AI</h1>

<p align="center">
  <strong>Products. Platforms. Intelligence.</strong><br />
  Source code for <a href="https://nayma.ai/">nayma.ai</a>, the official website of NAYMA.
</p>

<p align="center">
  <a href="https://nayma.ai/">Website</a> ·
  <a href="https://nayma.ai/#products">Products</a> ·
  <a href="https://nayma.ai/roadmap">Roadmap</a> ·
  <a href="https://nayma.ai/careers">Careers</a> ·
  <a href="https://nayma.ai/contact">Contact</a>
</p>

---

## About NAYMA

**[NAYMA](https://nayma.ai/)** is an independent software company that builds
AI-powered products (SaaS platforms, developer tools, and consumer apps) plus
the AI agents, models, and intelligence behind them. We also work with
enterprises on production AI: agents, private on-premises AI, model
fine-tuning, AI for data, and enterprise integration.

Our principles: **independently built**, **scales with you**, **API-first**,
**AI-native**, and **privacy-first**.

## Products

| Product | Category | What it does |
| --- | --- | --- |
| **[Rowwise](https://rowwise.dev/)** | Developer tools · macOS, Windows, Linux | Local-first desktop database client. It connects to 19 database engines plus CSV, Parquet, JSON/JSONL, and Excel files, and offers Business Ask with evidence, AI-assisted SQL, and a built-in local [MCP server](https://rowwise.dev/mcp/) for Claude Code, Cursor, and other coding assistants. |
| **[Relaya](https://relayahq.com/)** | AI-native CRM | Turns conversations, activity, and relationship signals into shared customer context and useful next actions. |
| **Qayro** ([early access](https://nayma.ai/contact)) | Finance & workflow automation | AI-powered automation for invoices, purchase orders, three-way matching, exception review, and ERP approvals. |
| **[Nida](https://nida.to/)** | Developer infrastructure | Developer-first transactional email and communications platform with typed SDKs, a CLI, webhooks, and delivery visibility. |
| **[Rolwise](https://rolwise.com/)** | AI-native hiring | AI agentic hiring suite for candidate sourcing, calibrated AI fit scoring, outreach, and screening pipelines. |
| **[Nurae](https://nurae.ai/)** | AI customer agents | Multilingual AI customer support agents that answer from your own knowledge, cite their sources, and hand off to humans. |
| **[Leen](https://leen.fit/)** | Consumer app · iPhone | Calm, local-first food journal. Log meals by text, voice, or photo, in English and Arabic. |

See where each product is heading on the [product roadmap](https://nayma.ai/roadmap).

## Enterprise AI solutions

- **AI Agents**: production AI agents with tool use, orchestration, and
  human-in-the-loop control, built around your systems and data.
- **Private AI**: models and agents deployed inside your own infrastructure,
  on-premises or air-gapped, so sensitive data never leaves your environment.
- **Model Fine-tuning**: fine-tune and evaluate models on your data for your
  domain, tone, and accuracy requirements.
- **AI for Data**: pipelines, retrieval, and connectors that turn databases,
  documents, and files into grounded context for AI.
- **Enterprise Integration**: connect AI systems to ERPs, CRMs, identity, and
  data platforms through governed APIs and event flows.
- **AI Engineering**: hands-on architecture, evaluation, and production rollout
  support.

Interested in an engagement? [Talk to NAYMA](https://nayma.ai/contact).

## Contact

- General: [hello@nayma.ai](mailto:hello@nayma.ai)
- Sales: [sales@nayma.ai](mailto:sales@nayma.ai)
- Support: [support@nayma.ai](mailto:support@nayma.ai)
- Careers: [careers@nayma.ai](mailto:careers@nayma.ai)

Find us on [LinkedIn](https://www.linkedin.com/company/nayma-ai/),
[X (@nayma_ai)](https://x.com/nayma_ai), and
[GitHub](https://github.com/nayma-ai).

**Office:** #7, 15th Floor, Aurora Waterfront, GN 34/1, GN Block, Salt Lake,
Sector 5, Kolkata, West Bengal, India.

---

## Developing this website

The site is built with [Next.js](https://nextjs.org/) (App Router, static
export) and React. It deploys to GitHub Pages on the custom domain `nayma.ai`
via [`.github/workflows/nextjs.yml`](.github/workflows/nextjs.yml) on every push
to `main`.

### Prerequisites

- Node.js `>=22.13.0`

### Commands

```bash
npm install          # install dependencies
npx next dev         # start local development at http://localhost:3000
npx next build       # build the static site into ./out
npm run lint         # run ESLint
```

### Project structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Homepage: products, enterprise solutions, approach |
| `app/{roadmap,careers,contact,privacy,terms}/` | Inner pages |
| `app/layout.tsx` | Root layout, global metadata, Organization/WebSite JSON-LD, analytics |
| `app/seo.tsx` | Shared SEO helpers: per-page metadata, Open Graph, breadcrumbs, JSON-LD |
| `app/components/site-chrome.tsx` | Shared header, footer, and page intro |
| `public/` | Static assets: icons, `og.jpg`, `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`, `CNAME` |

### SEO checklist for new pages

1. Export `metadata` from the page using `pageMetadata({ title, description, path })`
   from `app/seo.tsx`. This sets the title, description, canonical URL, Open Graph, and Twitter tags.
2. Render `<JsonLd data={pageJsonLd({ ...page, type: "WebPage" })} />` to add
   WebPage and BreadcrumbList structured data.
3. Add the URL to `public/sitemap.xml` and the page list in `public/llms.txt`.

## License

© NAYMA. All rights reserved. The NAYMA name, logo, and website content are
proprietary.
