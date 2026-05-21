import type { Metadata } from "next";
import { FireWaterDivider } from "@/components/ui/FireWaterDivider";
import { BUSINESS } from "@/lib/constants";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: `${BUSINESS.legalName} commits to WCAG 2.2 AA accessibility standards.`,
  alternates: { canonical: "/accessibility" },
};

const lastUpdated = "May 2026";

export default function AccessibilityPage() {
  return (
    <>
      <section className="bg-ink py-16 md:py-20">
        <div className="container-narrow">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-fire-yellow md:text-sm">
            Legal
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl">
            Accessibility Statement
          </h1>
          <p className="mt-3 text-sm text-on-dark-2">Last updated: {lastUpdated}</p>
        </div>
        <FireWaterDivider className="mt-12" />
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-narrow">
          <article className="space-y-8 text-base leading-relaxed text-graphite md:text-lg">
            <p>
              {BUSINESS.legalName} is committed to making{" "}
              <a
                href={BUSINESS.siteUrl}
                className="font-semibold text-fire-700 underline hover:text-fire-600"
              >
                {BUSINESS.siteUrl}
              </a>{" "}
              usable for everyone, including people who rely on assistive technology. We
              target the{" "}
              <a
                href="https://www.w3.org/TR/WCAG22/"
                className="font-semibold text-fire-700 underline hover:text-fire-600"
              >
                Web Content Accessibility Guidelines (WCAG) 2.2, Level AA
              </a>
              .
            </p>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                What we do
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Use semantic HTML and label all form fields.</li>
                <li>Maintain contrast ratios of at least 4.5:1 for text.</li>
                <li>Provide visible focus indicators on all interactive elements.</li>
                <li>Honor the user&apos;s reduced-motion preference.</li>
                <li>Make every action keyboard accessible.</li>
                <li>Provide alternative text for meaningful images.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                Limitations
              </h2>
              <p className="mt-3">
                Despite our efforts, some content may not yet meet every WCAG 2.2 AA
                criterion. Embedded third-party content (such as Google Maps) is governed
                by its provider&apos;s accessibility practices, which we do not control.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink">
                Report an issue
              </h2>
              <p className="mt-3">
                Found an accessibility issue? Please let us know — we want to fix it. Email{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-semibold text-fire-700 underline hover:text-fire-600"
                >
                  {BUSINESS.email}
                </a>{" "}
                or call {BUSINESS.phone}. Please include the page URL and a description
                of the issue.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
