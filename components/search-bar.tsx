"use client";

import Link from "next/link";
import { useState } from "react";

import { searchCalculators } from "@/lib/search";
import { pickLocalizedText, t } from "@/lib/i18n";
import type { CalculatorDefinition } from "@/types/calculator";
import type { Locale } from "@/types/i18n";

interface SearchBarProps {
  calculators: CalculatorDefinition[];
  locale: Locale;
  compact?: boolean;
}

export function SearchBar({
  calculators,
  locale,
  compact = false
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const results = searchCalculators(calculators, query, locale).slice(
    0,
    compact ? 5 : 8
  );

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-soft">
        <input
          aria-label={t(locale, "searchPlaceholder")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t(locale, "searchPlaceholder")}
          className="w-full border-none bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </div>
      {query.trim() && (
        <div className="absolute top-[calc(100%+0.5rem)] z-30 w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
          {results.length > 0 ? (
            <div className="space-y-1">
              {results.map((calculator) => (
                <Link
                  key={calculator.slug}
                  href={`/calculators/${calculator.slug}`}
                  className="block rounded-xl px-3 py-2 hover:bg-slate-50"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {pickLocalizedText(locale, calculator.title)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {pickLocalizedText(locale, calculator.shortDescription)}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="px-3 py-6 text-sm text-slate-500">{t(locale, "noMatches")}</div>
          )}
        </div>
      )}
    </div>
  );
}
