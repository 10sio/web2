"use client";

import { useRouter } from "next/navigation";

import { siteConfig } from "@/lib/site";
import type { Locale } from "@/types/i18n";

interface LocaleToggleProps {
  locale: Locale;
}

export function LocaleToggle({ locale }: LocaleToggleProps) {
  const router = useRouter();

  function updateLocale(nextLocale: Locale) {
    document.cookie = `site-locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
      {(["ko", "en"] as const).map((item) => {
        const active = item === locale;
        return (
          <button
            key={item}
            type="button"
            onClick={() => updateLocale(item)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              active ? "bg-slate-900 text-white" : "text-slate-600"
            }`}
            aria-pressed={active}
          >
            {siteConfig.localeLabels[item]}
          </button>
        );
      })}
    </div>
  );
}
