import { pickLocalizedText, t } from "@/lib/i18n";
import type { CalculatorDefinition } from "@/types/calculator";
import type { Locale } from "@/types/i18n";

interface ArticleSectionsProps {
  calculator: CalculatorDefinition;
  locale: Locale;
}

export function ArticleSections({ calculator, locale }: ArticleSectionsProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="card h-fit p-5 lg:sticky lg:top-28">
        <p className="text-sm font-semibold text-slate-900">{t(locale, "articleToc")}</p>
        <nav className="mt-4 space-y-2 text-sm text-slate-600">
          {calculator.guide.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="block hover:text-slate-900">
              {pickLocalizedText(locale, section.heading)}
            </a>
          ))}
        </nav>
      </aside>
      <article className="card article-prose p-6 sm:p-8">
        {calculator.guide.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{pickLocalizedText(locale, section.heading)}</h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={`${section.id}-${index}`}>{pickLocalizedText(locale, paragraph)}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet.en}>{pickLocalizedText(locale, bullet)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
