import { CalculatorCard } from "@/components/calculator-card";
import { SearchBar } from "@/components/search-bar";
import { StructuredData } from "@/components/structured-data";
import { getAllCalculators } from "@/data/calculators";
import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { buildMetadata, buildWebSiteSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Global Professional Calculator Hub",
  description:
    "Discover guide-rich calculators for health, finance, math, and everyday planning with strong SEO foundations.",
  pathname: "/"
});

export default function HomePage() {
  const locale = getLocaleFromCookies();
  const calculators = getAllCalculators();
  const featured = calculators.slice(0, 6);
  const latest = [...calculators].reverse().slice(0, 4);

  return (
    <div className="container-shell py-10">
      <StructuredData data={buildWebSiteSchema()} />

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="card p-8 sm:p-10">
          <p className="eyebrow">{t(locale, "recommended")}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {t(locale, "heroTitle")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {t(locale, "heroDescription")}
          </p>
          <div className="mt-8 max-w-2xl">
            <SearchBar calculators={calculators} locale={locale} />
          </div>
        </div>

        <div className="grid gap-4">
          <div className="card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              {t(locale, "trustedStatsTitle")}
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <li>{t(locale, "trustedStatsOne")}</li>
              <li>{t(locale, "trustedStatsTwo")}</li>
              <li>{t(locale, "trustedStatsThree")}</li>
            </ul>
          </div>
          <div className="card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              {t(locale, "guideTitle")}
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {t(locale, "guideDescription")}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{t(locale, "featured")}</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">
              High-trust calculators built for search intent
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((calculator) => (
            <CalculatorCard
              key={calculator.slug}
              calculator={calculator}
              locale={locale}
            />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div>
          <p className="eyebrow">{t(locale, "latest")}</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950">
            New and broadly useful tools
          </h2>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {latest.map((calculator) => (
            <CalculatorCard
              key={calculator.slug}
              calculator={calculator}
              locale={locale}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
