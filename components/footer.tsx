import Link from "next/link";

import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";

export function Footer() {
  const locale = getLocaleFromCookies();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-shell grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-lg font-semibold text-slate-950">OmniCal</p>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            Global calculator hub for trustworthy utility content, deep guides,
            and scalable search growth.
          </p>
        </div>
        <div className="space-y-3 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Company</p>
          <Link href="/about" className="block">
            {t(locale, "navAbout")}
          </Link>
          <Link href="/contact" className="block">
            {t(locale, "navContact")}
          </Link>
        </div>
        <div className="space-y-3 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Policies</p>
          <Link href="/privacy-policy" className="block">
            {t(locale, "navPrivacy")}
          </Link>
          <Link href="/terms" className="block">
            {t(locale, "navTerms")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
