import type { Metadata } from "next";
import { PageIntro, SiteFooter, SiteHeader } from "../components/site-chrome";
import { JsonLd, pageJsonLd, pageMetadata } from "../seo";

const page = {
  title: "Terms of Service",
  description:
    "Terms governing your use of the NAYMA website and product information.",
  path: "/terms",
};

export const metadata: Metadata = pageMetadata(page);

const sections: [string, string][] = [["Using this site", "You may use this website for lawful, informational purposes. You must not interfere with its operation, attempt unauthorized access, or use its content in a way that infringes the rights of others."], ["Intellectual property", "The NAYMA name, brand, website content, and associated materials are owned by NAYMA or its licensors. No rights are granted except as needed for ordinary use of this website."], ["Information on this site", "We aim to keep the website accurate and useful, but its content is provided for general information and may change without notice. Product availability and capabilities are subject to separate agreements."], ["Contact", "For questions about these terms, contact hello@nayma.ai."]];

export default function TermsPage() { return <main><JsonLd data={pageJsonLd({ ...page, type: "WebPage" })} /><SiteHeader /><PageIntro eyebrow="Legal" title={<>Terms of<br /><em>service.</em></>}>Last updated: August 4, 2026. These terms govern your use of the NAYMA website.</PageIntro><section className="legal shell">{sections.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}</section><SiteFooter /></main>; }
