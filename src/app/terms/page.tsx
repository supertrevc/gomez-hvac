import type { Metadata } from "next";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BUSINESS } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${BUSINESS.legalName}.`,
  alternates: { canonical: "/terms" },
};

const lastUpdated = "May 2026";

export default function TermsPage() {
  return (
    <>
      <section className="bg-ink py-16 md:py-20">
        <div className="container-narrow">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
            Legal
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-on-dark-2">Last updated: {lastUpdated}</p>
        </div>
        <FireWaterDivider className="mt-12" />
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-narrow">
          <article className="space-y-8 text-base leading-relaxed text-graphite md:text-lg">
            <p>
              These terms govern your use of the website at {BUSINESS.siteUrl} (the
              &ldquo;Site&rdquo;) operated by {BUSINESS.legalName}. By using the Site you
              agree to these terms.
            </p>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Site use</h2>
              <p className="mt-3">
                You may use the Site for lawful, personal, or business purposes related
                to inquiring about our services. You may not attempt to disrupt the Site,
                scrape it at scale, or use it to send unsolicited communications.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                No implied warranty from Site content
              </h2>
              <p className="mt-3">
                Information on this Site (service descriptions, pricing indicators,
                response-time targets, FAQ answers) is provided for general informational
                purposes. Specific quotes, scope, and pricing for any job are governed by
                the written estimate or work order we provide for that job, not by Site
                content. Nothing on this Site constitutes a binding offer or guarantee of
                service availability, scheduling, or outcome.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                Estimates &amp; pricing
              </h2>
              <p className="mt-3">
                Estimates on installations and ductwork are provided free of charge.
                Any warranty or guarantee on a specific job is governed solely by the
                written invoice or work order for that job; nothing on this Site should
                be read as an advertised warranty. Equipment may also carry a separate
                manufacturer&apos;s warranty per the manufacturer&apos;s terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                Limitation of liability
              </h2>
              <p className="mt-3">
                To the maximum extent permitted by Texas law, our liability for any
                claim arising out of Site use is limited to the amount you paid (if any)
                for the specific service at issue.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Trademarks</h2>
              <p className="mt-3">
                &ldquo;Gomez Heating &amp; Air Conditioning&rdquo; and the company logo
                are marks of {BUSINESS.legalName}. Other names referenced on this Site
                are property of their respective owners.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                Governing law &amp; venue
              </h2>
              <p className="mt-3">
                These terms are governed by the laws of the State of Texas, without
                regard to conflict-of-laws principles. Venue for any dispute lies
                exclusively in Hays County, Texas.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Changes</h2>
              <p className="mt-3">
                We may update these terms. The &ldquo;Last updated&rdquo; date above will
                reflect the most recent revision.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">Contact</h2>
              <p className="mt-3">
                Questions about these terms? Email{" "}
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
