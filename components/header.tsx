import Link from "next/link";

import { getAllCalculators } from "@/data/calculators";
import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { LocaleToggle } from "@/components/locale-toggle";
import { SearchBar } from "@/components/search-bar";

export function Header() {
  const locale = getLocaleFromCookies();
  const calculators = getAllCalculators();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container-shell flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-slate-950">
            OmniCal
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-slate-600 md:flex">
            <Link href="/">{t(locale, "navHome")}</Link>
            <Link href="/about">{t(locale, "navAbout")}</Link>
            <Link href="/contact">{t(locale, "navContact")}</Link>
            <Link href="/privacy-policy">{t(locale, "navPrivacy")}</Link>
            <Link href="/terms">{t(locale, "navTerms")}</Link>
          </nav>
        </div>
        <div className="flex flex-col gap-3 lg:w-[36rem] lg:flex-row lg:items-center">
          <SearchBar calculators={calculators} locale={locale} compact />
          <LocaleToggle locale={locale} />
        </div>
      </div>
    </header>
  );
}
