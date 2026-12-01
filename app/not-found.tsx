import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, SiteFooter, SiteHeader } from "./components/site-chrome";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="404" title={<>Page not<br /><em>found.</em></>}>
        The page you were looking for has moved or no longer exists. Explore our{" "}
        <Link href="/#products">products</Link>, the <Link href="/roadmap">product roadmap</Link>, or{" "}
        <Link href="/contact">get in touch</Link>.
      </PageIntro>
      <SiteFooter />
    </main>
  );
}
