import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "Review the OmniCal terms of use for calculator outputs, user responsibilities, and content limitations.",
  pathname: "/terms"
});

export default function TermsPage() {
  const locale = getLocaleFromCookies();

  return (
    <div className="container-shell py-10">
      <div className="card mx-auto max-w-4xl p-8 sm:p-10">
        <p className="eyebrow">Terms</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
          Terms of Use
        </h1>
        <p className="mt-4 text-sm text-slate-500">{t(locale, "policyUpdated")}</p>
        <div className="article-prose mt-8">
          <p>
            By accessing and using OmniCal, you agree to use the site for lawful
            purposes and to evaluate calculator outputs responsibly. The site is
            provided as an informational tool hub and does not create a professional
            advisory relationship in medical, legal, tax, or financial contexts.
          </p>
          <h2>Informational use only</h2>
          <p>
            Calculator results are estimates based on the formulas and assumptions
            displayed on each page. They are not guarantees, official determinations,
            or personalized professional advice. You are responsible for verifying
            any result before relying on it for a significant personal, commercial,
            or regulatory decision.
          </p>
          <h2>Content ownership and acceptable use</h2>
          <p>
            Site content, structure, and branded materials may be protected by
            applicable intellectual property laws. You may browse and reference the
            site for personal or internal informational use, but you may not
            misuse, mirror, or republish substantial portions of the service in a
            misleading way without permission.
          </p>
          <h2>Third-party links and future integrations</h2>
          <p>
            The site may include links to third-party resources or services. We are
            not responsible for the content or policies of third-party sites. If
            future integrations such as analytics, ads, or external APIs are added,
            their use may be subject to additional provider terms.
          </p>
          <h2>Limitation of liability</h2>
          <p>
            To the extent permitted by law, OmniCal and its operators are not
            liable for damages arising from your use of or reliance on the site,
            including inaccuracies, interruptions, or losses related to business,
            health, finance, or scheduling decisions.
          </p>
        </div>
      </div>
    </div>
  );
}
