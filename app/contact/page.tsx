import type { Metadata } from "next";
import { PageIntro, SiteFooter, SiteHeader } from "../components/site-chrome";
import { JsonLd, pageJsonLd, pageMetadata } from "../seo";

const page = {
  title: "Contact",
  description:
    "Get in touch with NAYMA for general enquiries, product sales, enterprise AI engagements, or customer support.",
  path: "/contact",
};

export const metadata: Metadata = pageMetadata(page);

const contacts = [
  ["General", "hello@nayma.ai", "Questions, partnerships, and everything else."],
  ["Sales", "sales@nayma.ai", "Explore how a NAYMA product can help your team."],
  ["Support", "support@nayma.ai", "Help for customers using a NAYMA product."],
];

export default function ContactPage() {
  return <main><JsonLd data={pageJsonLd({ ...page, type: "ContactPage" })} /><SiteHeader /><PageIntro eyebrow="Contact" title={<>Let&apos;s build<br /><em>what&apos;s next.</em></>}>Whether you are exploring a product, looking for support, or want to start a conversation, the right team is one email away.</PageIntro><section className="contact-options shell">{contacts.map(([label, email, copy], index) => <a className="contact-option" href={`mailto:${email}`} key={email}><span>0{index + 1}</span><div><h2>{label}</h2><p>{copy}</p></div><strong>{email} ↗</strong></a>)}</section><SiteFooter /></main>;
}
