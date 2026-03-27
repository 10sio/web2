import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";

export function AdPlaceholder() {
  const locale = getLocaleFromCookies();

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
      {t(locale, "adPlaceholder")}
    </div>
  );
}
