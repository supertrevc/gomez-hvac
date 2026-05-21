import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { FaqJsonLd } from "@/components/seo/StructuredData";
import { FAQS } from "@/lib/constants";

export function FAQ() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
              Common questions
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Quick answers before you call.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mx-auto mt-12 max-w-3xl">
            <Accordion items={FAQS} />
          </div>
        </Reveal>
      </div>
      <FaqJsonLd />
    </section>
  );
}
