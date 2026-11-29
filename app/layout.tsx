import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-XNSVRXYFXT";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://nayma.ai/#organization",
      name: "NAYMA",
      url: "https://nayma.ai/",
      logo: "https://nayma.ai/icon-512.png",
      email: "hello@nayma.ai",
      description:
        "NAYMA builds AI-powered products—SaaS platforms, developer tools, and consumer apps—plus the agents, models, and intelligence behind them.",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "#7, 15th Floor, Aurora Waterfront, GN 34/1, GN Block, Salt Lake, Sector 5",
        addressLocality: "Kolkata",
        addressCountry: "IN",
      },
      sameAs: [
        "https://x.com/nayma_ai",
        "https://github.com/nayma-ai",
        "https://www.linkedin.com/company/nayma-ai/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://nayma.ai/#website",
      url: "https://nayma.ai/",
      name: "NAYMA",
      publisher: { "@id": "https://nayma.ai/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://rowwise.dev/#software",
      name: "Rowwise",
      url: "https://rowwise.dev/",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Windows, Linux",
      description:
        "Local-first desktop database client with 19 database connectors + local files, Business Ask with evidence, AI-assisted SQL, and built-in local MCP.",
      author: { "@id": "https://nayma.ai/#organization" },
      publisher: { "@id": "https://nayma.ai/#organization" },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.GITHUB_ACTIONS ? "https://nayma.ai" : "http://localhost:3000",
  ),
  title: {
    default: "NAYMA — Products. Platforms. Intelligence.",
    template: "%s — NAYMA",
  },
  description:
    "NAYMA builds AI-powered products—SaaS platforms, developer tools, and consumer apps—plus the agents, models, and intelligence behind them.",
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
    siteName: "NAYMA",
    locale: "en_US",
    url: "https://nayma.ai/",
    title: "NAYMA — Products. Platforms. Intelligence.",
    description:
      "NAYMA builds AI-powered products—SaaS platforms, developer tools, and consumer apps—plus the agents, models, and intelligence behind them.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "NAYMA" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nayma_ai",
    title: "NAYMA — Products. Platforms. Intelligence.",
    description:
      "NAYMA builds AI-powered products—SaaS platforms, developer tools, and consumer apps—plus the agents, models, and intelligence behind them.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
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
