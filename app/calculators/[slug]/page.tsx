import Link from "next/link";
import { notFound } from "next/navigation";

import { AdPlaceholder } from "@/components/ad-placeholder";
import { ArticleSections } from "@/components/article-sections";
import { CalculatorCard } from "@/components/calculator-card";
import { CalculatorForm } from "@/components/calculators/calculator-form";
import { FAQList } from "@/components/faq-list";
import { StructuredData } from "@/components/structured-data";
import {
  getAllCalculators,
  getCalculatorBySlug,
  getRelatedCalculators
} from "@/data/calculators";
import { pickLocalizedText, t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllCalculators().map((calculator) => ({
    slug: calculator.slug
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const calculator = getCalculatorBySlug(params.slug);
  if (!calculator) {
    return buildMetadata({
      title: "Calculator not found",
      description: "The requested calculator could not be found.",
      pathname: `/calculators/${params.slug}`
    });
  }

  return buildMetadata({
    title: calculator.metaTitle.en,
    description: calculator.metaDescription.en,
    pathname: `/calculators/${calculator.slug}`,
    keywords: calculator.keywords.map((keyword) => keyword.en)
  });
}

export default function CalculatorPage({ params }: { params: { slug: string } }) {
  const calculator = getCalculatorBySlug(params.slug);
  const locale = getLocaleFromCookies();

  if (!calculator) {
    notFound();
  }

  const related = getRelatedCalculators(calculator.relatedCalculators);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calculator.faq.map((item) => ({
      "@type": "Question",
      name: item.question.en,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.en
      }
    }))
  };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: calculator.metaTitle.en,
    description: calculator.metaDescription.en,
    url: absoluteUrl(`/calculators/${calculator.slug}`)
  };

  return (
    <div className="container-shell py-10">
      <StructuredData data={faqSchema} />
      <StructuredData data={pageSchema} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="space-y-6">
          <div className="card p-8">
            <p className="eyebrow">{calculator.category}</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
              {pickLocalizedText(locale, calculator.title)}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
              {pickLocalizedText(locale, calculator.shortDescription)}
            </p>
          </div>

          <CalculatorForm calculator={calculator} locale={locale} />
          <ArticleSections calculator={calculator} locale={locale} />
          <FAQList faq={calculator.faq} locale={locale} />

          <section className="card p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{t(locale, "relatedTitle")}</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">
                  Continue exploring connected tools
                </h2>
              </div>
              <Link href="/" className="text-sm font-semibold text-blue-700">
                {t(locale, "browseAll")}
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <CalculatorCard key={item.slug} calculator={item} locale={locale} />
              ))}
            </div>
          </section>
        </section>

        <aside className="space-y-6">
          <div className="card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              {t(locale, "categoryLabel")}
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-950">
              {calculator.category}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {calculator.keywords.map((keyword) => (
                <span
                  key={keyword.en}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                >
                  {pickLocalizedText(locale, keyword)}
                </span>
              ))}
            </div>
          </div>
          <AdPlaceholder />
        </aside>
      </div>
    </div>
  );
}
