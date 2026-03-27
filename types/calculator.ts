import type { LocalizedText } from "@/types/i18n";

export type CalculatorInputType =
  | "number"
  | "select"
  | "date"
  | "datetime-local";

export interface CalculatorInputOption {
  value: string;
  label: LocalizedText;
}

export interface CalculatorInputDefinition {
  id: string;
  type: CalculatorInputType;
  label: LocalizedText;
  placeholder?: LocalizedText;
  description?: LocalizedText;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
  defaultValue?: string;
  options?: CalculatorInputOption[];
}

export interface GuideSection {
  id: string;
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
}

export interface FAQItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface CalculatorDefinition {
  slug: string;
  category: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  keywords: LocalizedText[];
  inputs: CalculatorInputDefinition[];
  resultLabel: LocalizedText;
  formulaKey: string;
  guide: GuideSection[];
  faq: FAQItem[];
  relatedCalculators: string[];
}

export interface CalculationOutput {
  primaryValue: string;
  summary: string;
  interpretationTitle: string;
  interpretation: string;
  details?: string[];
}

export interface CalculationContext {
  locale: "en" | "ko";
  values: Record<string, string>;
}
