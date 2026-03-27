import { calculators } from "@/data/calculators/catalog";

export function getAllCalculators() {
  return calculators;
}

export function getCalculatorBySlug(slug: string) {
  return calculators.find((calculator) => calculator.slug === slug);
}

export function getRelatedCalculators(slugs: string[]) {
  return calculators.filter((calculator) => slugs.includes(calculator.slug));
}
