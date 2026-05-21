import type { Metadata } from "next";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BUSINESS } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${BUSINESS.legalName}.`,
  alternates: { canonical: "/privacy" },
};

const lastUpdated = "May 2026";

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-ink py-16 md:py-20">
        <div className="container-narrow">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
            Legal
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-on-dark-2">Last updated: {lastUpdated}</p>
        </div>
        <FireWaterDivider className="mt-12" />
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-narrow prose-content">
          <article className="space-y-8 text-base leading-relaxed text-graphite md:text-lg">
            <p>
              {BUSINESS.legalName} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates the website at{" "}
              {BUSINESS.siteUrl}. This page explains what information we collect, how we
              use it, and your rights regarding that information.
            </p>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                What we collect
              </h2>
              <p className="mt-3">
                When you submit our contact form, we collect the information you provide:
                name, phone number, optional email address, optional address or ZIP code,
                the service you&apos;re requesting, and any message you write. We use this
                solely to respond to your service request.
              </p>
              <p className="mt-3">
                We may also collect non-identifying technical information about your visit
                (browser type, pages visited, referring URL) through standard server logs
                and, if enabled, Google Analytics 4. Analytics data is aggregated and used
                to improve the site.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">How we use it</h2>
              <p className="mt-3">
                We use your contact information only to schedule and provide HVAC and
                refrigeration services. We do not sell, rent, or share your information
                with third parties for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Cookies</h2>
              <p className="mt-3">
                We use only essential cookies required for the site to function. If
                Google Analytics is enabled, it sets standard analytics cookies. You can
                disable these in your browser settings.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Data retention</h2>
              <p className="mt-3">
                Contact form submissions are retained for as long as needed to complete
                your service request and for normal business records. You can request
                deletion at any time by emailing us.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Your rights</h2>
              <p className="mt-3">
                You may request access to, correction of, or deletion of any personal
                information we hold about you by emailing{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-semibold text-fire-700 underline hover:text-fire-600"
                >
                  {BUSINESS.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Children</h2>
              <p className="mt-3">
                Our services are not directed to children under 13 and we do not knowingly
                collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Updates</h2>
              <p className="mt-3">
                We may update this policy. When we do, we&apos;ll change the &ldquo;Last updated&rdquo;
                date above. Material changes will be flagged on the homepage.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Contact</h2>
              <p className="mt-3">
                Questions about this policy? Email{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-semibold text-fire-700 underline hover:text-fire-600"
                >
                  {BUSINESS.email}
                </a>{" "}
                or call {BUSINESS.phone}.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
