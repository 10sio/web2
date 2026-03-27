import { StructuredData } from "@/components/structured-data";
import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About OmniCal",
  description:
    "Learn how OmniCal builds guide-first calculator pages for trustworthy SEO and long-term utility.",
  pathname: "/about"
});

export default function AboutPage() {
  const locale = getLocaleFromCookies();

  return (
    <div className="container-shell py-10">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About OmniCal"
        }}
      />
      <div className="card mx-auto max-w-4xl p-8 sm:p-10">
        <p className="eyebrow">{t(locale, "aboutTitle")}</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
          Building a durable calculator hub for global utility search
        </h1>
        <div className="article-prose mt-8">
          <p>
            OmniCal is structured like a professional utility product rather than a
            thin collection of widgets. Our team focuses on clear formulas,
            search-friendly information architecture, strong internal linking, and
            page depth that helps users understand what a result means after the
            number appears.
          </p>
          <p>
            Each calculator page is designed to support long-tail discovery and
            AdSense readiness by combining a real interactive tool with practical
            guidance, FAQs, interpretive notes, and policy-complete site trust
            pages. This approach improves both user confidence and crawlable
            content quality.
          </p>
          <h2>Editorial and product principles</h2>
          <ul>
            <li>We prioritize clarity over gimmicks and publish calculators that solve real decisions.</li>
            <li>We pair formulas with contextual explanation so users can act on results responsibly.</li>
            <li>We use scalable data structures so the site can expand without rebuilding the architecture.</li>
            <li>We design for mobile, accessibility, metadata quality, and future monetization placements.</li>
          </ul>
          <h2>How the site grows</h2>
          <p>
            OmniCal is intentionally data-driven. New calculators can be added by
            defining localized metadata, inputs, guide content, and a matching
            formula handler. That makes the platform suitable for expanding into
            health, finance, education, productivity, and international planning
            categories over time.
          </p>
        </div>
      </div>
    </div>
  );
}
