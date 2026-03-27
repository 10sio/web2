import { cookies } from "next/headers";

import { siteConfig } from "@/lib/site";
import type { Locale } from "@/types/i18n";

export function getLocaleFromCookies(): Locale {
  const locale = cookies().get("site-locale")?.value;
  return locale === "ko" || locale === "en" ? locale : siteConfig.defaultLocale;
}
