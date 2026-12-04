import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ContactCta } from "@/components/layout/contact-cta";
import { LaunchChecklist } from "@/components/tools/launch-checklist";
import { launchChecklistItemCount } from "@/content/launch-checklist";
import { profile, siteUrl } from "@/content/profile";
import { baseOpenGraph } from "@/lib/seo";
import { createBreadcrumbJsonLd } from "@/lib/structured-data";

const title = "Website Launch Checklist: SEO, Speed and Accessibility";
const description = "A free interactive website launch checklist covering SEO, Core Web Vitals, accessibility, security and tracking. Tick items off and your progress is saved.";
const url = `${siteUrl}/tools/website-launch-checklist`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["website launch checklist", "website development checklist", "website SEO checklist", "Core Web Vitals checklist", "website accessibility checklist"],
  alternates: { canonical: "/tools/website-launch-checklist" },
  openGraph: { ...baseOpenGraph, type: "website", title, description, url: "/tools/website-launch-checklist" },
  twitter: { card: "summary_large_image", title, description },
};

export default function LaunchChecklistPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": `${url}#tool`,
      name: "Website launch checklist",
      description,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@id": `${siteUrl}/#person`, name: profile.name },
    },
    createBreadcrumbJsonLd([
      { name: "Home", url: siteUrl },
      { name: "Website launch checklist", url },
    ]),
  ];

  return (
    <>
      <header className="page-hero"><div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Website launch checklist" }]} />
        <span className="eyebrow">Free tool</span>
        <h1>Website launch checklist</h1>
        <p>{launchChecklistItemCount} checks to run before you launch or relaunch a business website, covering search basics, speed, accessibility, security, measurement and final testing.</p>
      </div></header>
      <section className="section-tight"><div className="container reading-width">
        <h2 className="section-title">How to use it</h2>
        <p className="section-copy">Work through the groups, tick each item once it is true for your site, and open “Why this matters” when you are not sure. Your progress stays in this browser, so you can come back later. The speed targets are Google’s published Core Web Vitals thresholds and the accessibility items follow WCAG 2.2. The checklist is general guidance, not legal advice.</p>
        <LaunchChecklist />
        <h2 className="section-title">Want a second pair of eyes?</h2>
        <p className="section-copy">Read <Link href="/articles/web-development-in-2027-what-is-changing">what is changing in web development in 2027</Link> for the reasoning behind the speed and accessibility items, or see my <Link href="/services/web-development">web development</Link> and <Link href="/services/seo-services">SEO services</Link>.</p>
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ContactCta eyebrow="Need help launching?" title="Want me to check your website?" copy="Send me your website address and what you want to improve, and I will tell you honestly what to fix first." context="launch-checklist" />
    </>
  );
}
