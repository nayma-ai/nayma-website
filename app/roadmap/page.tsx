import type { Metadata } from "next";
import { PageIntro, SiteFooter, SiteHeader } from "../components/site-chrome";
import { JsonLd, pageJsonLd, pageMetadata } from "../seo";

const page = {
  title: "Product Roadmap",
  description:
    "Explore product direction across the NAYMA ecosystem—Rowwise, Relaya, Rolwise, Nida, Nurae, and Leen.",
  path: "/roadmap",
};

export const metadata: Metadata = pageMetadata(page);

export default function RoadmapPage() {
  return <main><JsonLd data={pageJsonLd({ ...page, type: "CollectionPage" })} /><SiteHeader /><PageIntro eyebrow="Product roadmap" title={<>Focused products.<br /><em>Forward motion.</em></>}>Our products evolve alongside the businesses they serve. Explore the current product direction and follow each team&apos;s progress directly.</PageIntro><section className="roadmap-grid shell"><a className="roadmap-card rowwise-card" href="https://rowwise.dev/" target="_blank" rel="noreferrer"><p className="section-label">Developer tools</p><h2>ROWWISE</h2><p>SQL, business answers, and MCP in one workspace—connected to 19 databases and your coding tools.</p><span>Visit rowwise.dev ↗</span></a><a className="roadmap-card relaya-card" href="https://relayahq.com/" target="_blank" rel="noreferrer"><p className="section-label">Relationship intelligence</p><h2>RELAYA</h2><p>Relationships that move themselves forward—through conversations, context, and action.</p><span>Visit relayahq.com ↗</span></a><a className="roadmap-card rolwise-card" href="https://rolwise.com/" target="_blank" rel="noreferrer"><p className="section-label">AI-native hiring</p><h2>ROLWISE</h2><p>Hiring pipelines that source, score, and move candidates with AI agents in the loop.</p><span>Visit rolwise.com ↗</span></a><a className="roadmap-card nida-card" href="https://nida.to/" target="_blank" rel="noreferrer"><p className="section-label">Developer communications</p><h2>NIDA</h2><p>Transactional email today, unified communications infrastructure tomorrow.</p><span>Visit nida.to ↗</span></a><a className="roadmap-card nurae-card" href="https://nurae.ai/" target="_blank" rel="noreferrer"><p className="section-label">AI customer agents</p><h2>NURAE</h2><p>Customer agents that answer from your knowledge and hand off to your team, in your customer&apos;s language.</p><span>Visit nurae.ai ↗</span></a><a className="roadmap-card leen-card" href="https://leen.fit/" target="_blank" rel="noreferrer"><p className="section-label">Consumer app</p><h2>LEEN</h2><p>A calmer food journal for iPhone—log meals by text, voice, or photo, in English and Arabic.</p><span>Visit leen.fit ↗</span></a></section><SiteFooter /></main>;
}
