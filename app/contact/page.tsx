import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact OmniCal",
  description:
    "Contact the OmniCal team for partnerships, calculator suggestions, or content quality inquiries.",
  pathname: "/contact"
});

export default function ContactPage() {
  return (
    <div className="container-shell py-10">
      <div className="card mx-auto max-w-4xl p-8 sm:p-10">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
          Contact the OmniCal team
        </h1>
        <div className="article-prose mt-8">
          <p>
            We welcome calculator suggestions, content correction requests,
            partnership inquiries, and feedback on usability. Messages that include
            the page URL, expected formula behavior, and your specific concern help
            us review issues faster.
          </p>
          <p>
            Primary contact: <strong>hello@omnicalhub.com</strong>
          </p>
          <p>
            Editorial review requests: <strong>editorial@omnicalhub.com</strong>
          </p>
          <p>
            Business and licensing: <strong>partners@omnicalhub.com</strong>
          </p>
          <h2>Response policy</h2>
          <p>
            We aim to review legitimate correction requests and product suggestions
            within a reasonable timeframe. We may prioritize issues that affect
            formula accuracy, accessibility, broken page behavior, or legal and
            policy compliance.
          </p>
          <h2>What to include</h2>
          <ul>
            <li>The page URL or calculator slug you are referencing</li>
            <li>The expected result and the exact inputs you used</li>
            <li>The source or rationale behind your correction request</li>
            <li>Your preferred contact details for follow-up</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
