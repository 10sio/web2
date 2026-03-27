import type { CalculatorDefinition } from "@/types/calculator";
import { pickLocalizedText } from "@/lib/i18n";
import type { Locale } from "@/types/i18n";

export function searchCalculators(
  calculators: CalculatorDefinition[],
  query: string,
  locale: Locale
) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return calculators;
  }

  return calculators.filter((calculator) => {
    const title = pickLocalizedText(locale, calculator.title).toLowerCase();
    const description = pickLocalizedText(
      locale,
      calculator.shortDescription
    ).toLowerCase();
    const slug = calculator.slug.toLowerCase();
    const keywords = calculator.keywords
      .map((keyword) => pickLocalizedText(locale, keyword).toLowerCase())
      .join(" ");

    return [title, description, slug, keywords].some((entry) =>
      entry.includes(normalized)
    );
  });
}
