import { t } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Read the OmniCal privacy policy covering analytics, cookies, contact submissions, and future advertising use.",
  pathname: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
  const locale = getLocaleFromCookies();

  return (
    <div className="container-shell py-10">
      <div className="card mx-auto max-w-4xl p-8 sm:p-10">
        <p className="eyebrow">Privacy Policy</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-slate-500">{t(locale, "policyUpdated")}</p>
        <div className="article-prose mt-8">
          <p>
            OmniCal is committed to treating visitor data responsibly. This privacy
            policy explains what information may be collected when you browse the
            site, use interactive calculators, or contact our team, and how that
            information may be used to operate and improve the service.
          </p>
          <h2>Information we may collect</h2>
          <p>
            We may collect basic technical information such as browser type, device
            category, approximate location by IP, referral source, and page
            interactions for analytics and security purposes. If you contact us by
            email, we may receive your name, email address, and the details you
            choose to include in your message.
          </p>
          <h2>Calculator inputs</h2>
          <p>
            Calculator inputs are intended for on-page computation and are not
            treated as account data. This starter project is designed so that
            calculations run locally in the browser unless additional backend
            services are later introduced by the site owner.
          </p>
          <h2>Cookies and analytics</h2>
          <p>
            We may use cookies or similar technologies for language preference,
            analytics, site performance measurement, fraud prevention, and future
            advertising support. If third-party analytics or advertising services
            are added later, this policy should be updated to reflect those
            providers and their data handling practices.
          </p>
          <h2>Advertising readiness</h2>
          <p>
            OmniCal may reserve page space for future advertising placements.
            Before any ad network is activated, the site owner should review and
            update this policy to identify the ad provider, applicable cookies, and
            any consent requirements for relevant jurisdictions.
          </p>
          <h2>Data retention and requests</h2>
          <p>
            We retain contact emails and operational records only as long as needed
            for support, security, legal, and quality-improvement purposes. Privacy
            requests can be sent to <strong>privacy@omnicalhub.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
