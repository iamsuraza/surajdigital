import type { Metadata } from "next";
import { CheckCircle2, Info, ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { buildPageMetadata, buildServicesJsonLd } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore Suraj Digital's six core services in Nepal: Business Website Development, Personal Portfolio Websites, Landing Page Development, Google Business Profile Services, Website Maintenance, and .com.np Domain Assistance.",
  path: "/services",
  keywords: [
    "website development services Nepal",
    "business website development",
    "personal portfolio website development",
    "landing page development",
    "Google Business Profile services",
    "website maintenance in Nepal",
    ".com.np domain registration assistance",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildServicesJsonLd()} />

      <PageHeader
        kicker="Our Services"
        title="Website Development & Digital Solutions Tailored to Your Needs"
        description="Explore all six official services offered by Suraj Digital. Every project is discussed and scoped carefully before work begins so you get practical results aligned with your budget."
        breadcrumbLabel="Services"
        actions={
          <>
            <Button href="/pricing" variant="navy" size="lg">
              <span>View Pricing Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              <span>Request a Quote</span>
            </Button>
          </>
        }
      />

      {/* Quick anchor jump bar */}
      <div className="border-b border-border bg-white py-4">
        <Container>
          <nav
            aria-label="Jump to service"
            className="flex flex-wrap items-center gap-2"
          >
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <ServiceIcon id={service.id} className="h-3.5 w-3.5" />
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </nav>
        </Container>
      </div>

      {/* Six distinct alternating service sections */}
      <div>
        {services.map((service, index) => {
          const isReversed = index % 2 === 1;
          const isTinted = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 border-b border-border py-20 sm:py-24 ${
                isTinted ? "bg-surface/70" : "bg-white"
              }`}
            >
              <Container>
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
                  {/* Text column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Reveal>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                          <ServiceIcon id={service.id} className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-gold/40 bg-gold-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
                          Service 0{index + 1}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-body">
                        {service.description}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {service.extendedNote}
                      </p>

                      <div className="mt-6">
                        <h3 className="font-display text-sm font-bold uppercase tracking-[0.1em] text-navy">
                          Key Benefits
                        </h3>
                        <ul className="mt-3.5 space-y-2.5">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="mt-5 text-xs font-medium text-muted">
                        <span className="font-semibold text-navy">
                          Ideal for:
                        </span>{" "}
                        {service.idealFor}
                      </p>

                      {service.disclaimer ? (
                        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold/45 bg-gold-soft/75 p-4 text-xs leading-relaxed text-body">
                          <Info
                            className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          <p>{service.disclaimer}</p>
                        </div>
                      ) : null}

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Button
                          href={buildWhatsAppUrl(service.whatsappMessage)}
                          external
                          variant="whatsapp"
                          size="lg"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>Inquire on WhatsApp</span>
                        </Button>
                        <Button href="/contact" variant="outline" size="lg">
                          <span>Use Contact Form</span>
                        </Button>
                      </div>
                    </Reveal>
                  </div>

                  {/* Distinct visual column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Reveal delay={90}>
                      <ServiceVisual id={service.id} />
                    </Reveal>
                  </div>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <div className="pt-20">
        <FinalCta
          title="Not Sure Which Service Fits Your Needs?"
          description="Send us a quick message about your goals and we will recommend a straightforward, budget-friendly path."
        />
      </div>
    </>
  );
}
