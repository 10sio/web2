import Link from "next/link";

import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";

export default function NotFound() {
  const locale = getLocaleFromCookies();

  return (
    <div className="container-shell py-20">
      <div className="card mx-auto max-w-2xl p-10 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-3xl font-bold text-slate-950">
          {t(locale, "notFoundTitle")}
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          {t(locale, "notFoundDescription")}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
        >
          {t(locale, "backHome")}
        </Link>
      </div>
    </div>
  );
}
