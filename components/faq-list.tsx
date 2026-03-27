import { pickLocalizedText, t } from "@/lib/i18n";
import type { FAQItem } from "@/types/calculator";
import type { Locale } from "@/types/i18n";

interface FAQListProps {
  faq: FAQItem[];
  locale: Locale;
}

export function FAQList({ faq, locale }: FAQListProps) {
  return (
    <section className="card p-6">
      <h2 className="text-2xl font-semibold text-slate-950">{t(locale, "faqTitle")}</h2>
      <div className="mt-6 space-y-3">
        {faq.map((item) => (
          <details
            key={item.question.en}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
          >
            <summary className="cursor-pointer list-none font-semibold text-slate-900">
              {pickLocalizedText(locale, item.question)}
            </summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {pickLocalizedText(locale, item.answer)}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
