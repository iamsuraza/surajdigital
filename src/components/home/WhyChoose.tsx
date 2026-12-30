import {
  Wallet,
  Smartphone,
  SlidersHorizontal,
  Wrench,
  Users,
  Globe,
} from "lucide-react";
import { whyChoosePillars, type ValuePillar } from "@/data/process";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

function PillarIcon({ icon }: { icon: ValuePillar["icon"] }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "wallet":
      return <Wallet className={cls} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={cls} aria-hidden="true" />;
    case "sliders":
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
  }
}

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div
        className="pointer-events-none absolute top-1/2 -right-32 h-72 w-72 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal>
              <SectionHeading
                kicker="Why Suraj Digital"
                title="Focused on Honest Value and Practical Execution"
                description="No inflated promises or unnecessary complexity—just clean, responsive websites and helpful digital services tailored to your requirements and budget."
                align="left"
              />
              <div className="mt-8 rounded-2xl border border-gold/40 bg-gold-soft/70 p-6">
                <p className="font-display text-sm font-bold text-navy">
                  Clear Scope Before Work Begins
                </p>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  Every requirement, deliverable, and cost is discussed and
                  agreed upfront so you always know what to expect.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {whyChoosePillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 55}>
                <div className="h-full rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-200 hover:border-navy/25 hover:bg-white hover:shadow-md hover:shadow-navy/[0.04]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                    <PillarIcon icon={pillar.icon} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
