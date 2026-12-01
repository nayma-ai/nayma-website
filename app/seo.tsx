import type { Metadata } from "next";

export const SITE_URL = "https://nayma.ai";
export const SITE_NAME = "NAYMA";
export const DEFAULT_TITLE = "NAYMA — AI-Powered Products, Platforms & Enterprise AI";
export const DEFAULT_DESCRIPTION =
  "NAYMA builds AI-powered products—SaaS platforms, developer tools, and consumer apps—plus the agents, models, and intelligence behind them.";
export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "NAYMA — Technology, thoughtfully built.",
};

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path = "/") {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/**
 * Builds complete per-page metadata. Next.js replaces (rather than deep-merges)
 * `openGraph` and `twitter` objects from the root layout, so every page must
 * provide its own URL/title/description or social previews fall back to the
 * homepage values.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} — ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: "@nayma_ai",
      creator: "@nayma_ai",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

type PageType = "WebPage" | "ContactPage" | "AboutPage" | "CollectionPage";

/** WebPage + BreadcrumbList JSON-LD for an inner page. */
export function pageJsonLd({
  title,
  description,
  path,
  type = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  type?: PageType;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: `${title} — ${SITE_NAME}`,
        description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" to prevent breaking out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
