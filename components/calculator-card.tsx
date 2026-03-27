import Link from "next/link";

import { pickLocalizedText } from "@/lib/i18n";
import type { CalculatorDefinition } from "@/types/calculator";
import type { Locale } from "@/types/i18n";

interface CalculatorCardProps {
  calculator: CalculatorDefinition;
  locale: Locale;
}

export function CalculatorCard({ calculator, locale }: CalculatorCardProps) {
  return (
    <Link
      href={`/calculators/${calculator.slug}`}
      className="card block h-full p-6 transition-transform hover:-translate-y-0.5"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
        {calculator.category}
      </p>
      <h3 className="mt-3 text-xl font-semibold text-slate-950">
        {pickLocalizedText(locale, calculator.title)}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        {pickLocalizedText(locale, calculator.shortDescription)}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {calculator.keywords.slice(0, 3).map((keyword) => (
          <span
            key={keyword.en}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
          >
            {pickLocalizedText(locale, keyword)}
          </span>
        ))}
      </div>
    </Link>
  );
}
