import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Button } from "@/components/ui/Button";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-border bg-surface py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Our Services"
            title="Practical Digital Solutions Built Around Your Goals"
            description="From professional business and portfolio websites to Google Business Profile and .com.np domain assistance, every service is structured for clarity and affordability."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-white p-7 shadow-sm shadow-navy/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg hover:shadow-navy/[0.06]">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                    <ServiceIcon id={service.id} className="h-5 w-5" />
                  </div>
                  <span className="font-display text-xs font-semibold text-slate-400">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold leading-snug text-navy">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {service.shortDescription}
                </p>

                <Link
                  href={`/services#${service.id}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-teal"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 text-center">
            <Button href="/services" variant="outline" size="lg">
              <span>View All Services in Detail</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
