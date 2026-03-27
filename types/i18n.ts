export const locales = ["en", "ko"] as const;

export type Locale = (typeof locales)[number];

export type LocalizedText = Record<Locale, string>;
