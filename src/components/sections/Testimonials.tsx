import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-fire-700 md:text-sm">
              What customers say
            </p>
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
              Trusted by Phoenix homeowners and property managers since 2014.
            </h2>
          </div>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.author} delay={i * 0.08} as="li">
              <figure className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-bone/60 md:p-8">
                <Quote
                  className="h-7 w-7 text-fire-500"
                  aria-hidden="true"
                />
                <div className="mt-4 flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-fire-yellow text-fire-yellow"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-graphite">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-bone pt-4">
                  <p className="font-semibold text-ink">{t.author}</p>
                  <p className="text-sm text-muted">{t.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-center text-xs text-muted">
          {/* [PLACEHOLDER: confirm with Adam he's okay using these public review quotes verbatim, otherwise replace with consented private reviews] */}
          Reviews drawn from public sources (Yelp, BuildZoom). Names withheld for privacy.
        </p>
      </div>
    </section>
  );
}
