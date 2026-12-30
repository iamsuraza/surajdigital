import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { pricingPackages, pricingNote } from "@/data/pricing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export function PricingPreview() {
  return (
    <section className="border-b border-border bg-surface py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Pricing Packages"
            title="Simple, Transparent Starting Packages"
            description="Two clear website package options tailored for different needs. Final requirements and deliverables are always discussed and confirmed before work begins."
          />
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {pricingPackages.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 80}>
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.highlighted
                    ? "border-navy bg-navy text-white shadow-xl shadow-navy/15"
                    : "border-border bg-white text-navy shadow-sm hover:border-gold/70 hover:shadow-lg hover:shadow-navy/[0.06]"
                }`}
              >
                {pkg.highlighted ? (
                  <div
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/20 blur-2xl"
                    aria-hidden="true"
                  />
                ) : null}

                <div className="relative flex items-start justify-between gap-3">
                  <h3
                    className={`font-display text-xl font-bold ${
                      pkg.highlighted ? "text-white" : "text-navy"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  {pkg.label ? (
                    <span className="shrink-0 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
                      {pkg.label}
                    </span>
                  ) : null}
                </div>

                <div className="relative mt-6 flex items-baseline gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      pkg.highlighted ? "text-gold" : "text-muted"
                    }`}
                  >
                    {pkg.currency}
                  </span>
                  <span
                    className={`font-display text-5xl font-extrabold tracking-tight ${
                      pkg.highlighted ? "text-white" : "text-navy"
                    }`}
                  >
                    {pkg.price}
                  </span>
                </div>

                <p
                  className={`relative mt-5 flex-1 text-[15px] leading-relaxed ${
                    pkg.highlighted ? "text-slate-300" : "text-muted"
                  }`}
                >
                  {pkg.description}
                </p>

                <div className="relative mt-8 flex flex-col gap-3">
                  <Button
                    href={buildWhatsAppUrl(pkg.whatsappMessage)}
                    external
                    variant={pkg.highlighted ? "gold" : "navy"}
                    size="lg"
                    className="w-full"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{pkg.ctaLabel}</span>
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mx-auto mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-gold/40 bg-gold-soft/75 p-5 text-sm leading-relaxed text-body">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-navy"
              aria-hidden="true"
            />
            <p>{pricingNote}</p>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-teal"
            >
              <span>View full pricing details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
