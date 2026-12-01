import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import {
  absoluteUrl,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  JsonLd,
  OG_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "./seo";

const GA_MEASUREMENT_ID = "G-XNSVRXYFXT";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: "NAYMA AI",
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
        caption: SITE_NAME,
      },
      image: { "@id": `${SITE_URL}/#logo` },
      email: "hello@nayma.ai",
      description: DEFAULT_DESCRIPTION,
      slogan: "Products. Platforms. Intelligence.",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "#7, 15th Floor, Aurora Waterfront, GN 34/1, GN Block, Salt Lake, Sector 5",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer service", email: "hello@nayma.ai", availableLanguage: ["English"] },
        { "@type": "ContactPoint", contactType: "sales", email: "sales@nayma.ai", availableLanguage: ["English"] },
        { "@type": "ContactPoint", contactType: "technical support", email: "support@nayma.ai", availableLanguage: ["English"] },
      ],
      knowsAbout: [
        "Artificial intelligence",
        "AI agents",
        "Private AI deployment",
        "Model fine-tuning",
        "Developer tools",
        "SaaS platforms",
        "Enterprise integration",
      ],
      sameAs: [
        "https://x.com/nayma_ai",
        "https://github.com/nayma-ai",
        "https://www.linkedin.com/company/nayma-ai/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: absoluteUrl("/"),
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#f2eee6",
  colorScheme: "light",
};

export const metadata: Metadata = {
  // Always resolve social/canonical URLs against production, even for local builds.
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s — NAYMA",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: absoluteUrl("/") }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  manifest: "/site.webmanifest",
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon-256.png", sizes: "256x256", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon-256.png",
    apple: "/icon-512.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: absoluteUrl("/"),
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nayma_ai",
    creator: "@nayma_ai",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={structuredData} />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
