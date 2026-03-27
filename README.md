# OmniCal

OmniCal is a guide-first global calculator hub built with Next.js App Router, TypeScript, and Tailwind CSS.  
The starter project is designed to feel publishable from day one, with calculator pages that combine interactive tools, long-form supporting content, structured metadata, and trust pages for AdSense readiness.

## Project Overview

- Built on Next.js App Router with TypeScript
- Tailwind CSS for a clean SaaS-style UI
- Dynamic calculator routes at `/calculators/[slug]`
- Data-first architecture for easy calculator expansion
- SEO foundations included:
  - unique metadata per calculator
  - canonical URLs
  - Open Graph metadata
  - `sitemap.ts`
  - `robots.ts`
  - JSON-LD structured data
- Trust pages included:
  - `/about`
  - `/contact`
  - `/privacy-policy`
  - `/terms`
- KO / EN locale-ready structure for shared UI text and calculator metadata

## Run the Project

1. Install dependencies

```bash
npm.cmd install
```

2. Start the development server

```bash
npm.cmd run dev
```

3. Open the app in your browser

```text
http://localhost:3000
```

4. Create a production build

```bash
npm.cmd run build
```

5. Run the production server

```bash
npm.cmd run start
```

## Included Sample Calculators

- BMI Calculator
- BMR Calculator
- Calorie Calculator
- Age Calculator
- Percentage Calculator
- Loan Calculator
- Mortgage Calculator
- VAT Calculator
- Unit Converter
- Time Difference Calculator

## How to Add a New Calculator

The project is intentionally split into data and logic so expansion stays simple.

1. Add the calculator definition to [data/calculators/catalog.ts](/C:/Users/ceilo/Desktop/OMNICAL/data/calculators/catalog.ts)
2. Add a matching formula handler in [lib/calculators/registry.ts](/C:/Users/ceilo/Desktop/OMNICAL/lib/calculators/registry.ts)
3. Give the new calculator a unique:
   - `slug`
   - `metaTitle`
   - `metaDescription`
   - `keywords`
   - `inputs`
   - `formulaKey`
   - `guide`
   - `faq`
   - `relatedCalculators`
4. The dynamic route at `/calculators/[slug]` will automatically render the new page
5. The homepage search and sitemap will automatically include it

## SEO Expansion Guide

- Keep each calculator page focused on one strong search intent
- Add unique long-form guide sections instead of short filler text
- Expand `faq` entries for more query coverage
- Add richer schema types in [app/calculators/[slug]/page.tsx](/C:/Users/ceilo/Desktop/OMNICAL/app/calculators/[slug]/page.tsx) when needed
- Replace the placeholder site URL in [lib/site.ts](/C:/Users/ceilo/Desktop/OMNICAL/lib/site.ts) with your real domain before production
- Add category landing pages later if you want stronger topic clusters

## Internationalization Expansion Guide

- Shared interface strings live in [lib/i18n.ts](/C:/Users/ceilo/Desktop/OMNICAL/lib/i18n.ts)
- Calculator titles, descriptions, keywords, guide sections, and FAQs already use localized field structures
- To deepen localization:
  - add more translated UI keys to the dictionary
  - localize more page copy
  - introduce route-based locale segments later if needed
  - extend metadata generation to use locale-specific titles and descriptions

## Key Architecture Notes

- Calculator catalog: [data/calculators/catalog.ts](/C:/Users/ceilo/Desktop/OMNICAL/data/calculators/catalog.ts)
- Calculator lookup helpers: [data/calculators/index.ts](/C:/Users/ceilo/Desktop/OMNICAL/data/calculators/index.ts)
- Formula registry: [lib/calculators/registry.ts](/C:/Users/ceilo/Desktop/OMNICAL/lib/calculators/registry.ts)
- SEO utilities: [lib/seo.ts](/C:/Users/ceilo/Desktop/OMNICAL/lib/seo.ts)
- Search helpers: [lib/search.ts](/C:/Users/ceilo/Desktop/OMNICAL/lib/search.ts)
- Dynamic calculator page: [app/calculators/[slug]/page.tsx](/C:/Users/ceilo/Desktop/OMNICAL/app/calculators/[slug]/page.tsx)

## Production Checklist Before Launch

- Replace the placeholder domain in `lib/site.ts`
- Update contact and policy email addresses to your real addresses
- Review legal pages for your jurisdiction
- Add analytics and consent handling if needed
- Add ad code later only after policy and layout review
