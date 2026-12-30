import type { Metadata } from "next";
import {
  Info,
  MessageSquare,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  pricingPackages,
  pricingNote,
  otherServicesNote,
} from "@/data/pricing";
import { buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing",
  description:
    "View Suraj Digital's confirmed website packages in Nepal: Basic Website Package (NPR 3,999) and Premium Website Package (NPR 12,999). Requirements and deliverables are confirmed before work begins.",
  path: "/pricing",
  keywords: [
    "website price in Nepal",
    "affordable website packages Nepal",
    "NPR 3999 website Nepal",
  ],
});

const discussionSteps = [
  {
    icon: MessageSquare,
    title: "Share Your Goals",
    description:
      "Message us with your website type, business or personal needs, and preferred package.",
  },
  {
    icon: ClipboardList,
    title: "Review Requirements",
    description:
      "We discuss your content, required features, domain/hosting preferences, and any additional services.",
  },
  {
    icon: CheckCircle2,
    title: "Confirm Before Starting",
    description:
      "Final deliverables, scope, and total cost are agreed clearly before any development work begins.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        kicker="Transparent Pricing"
        title="Website Packages Built for Affordability and Clarity"
        description="Choose between two straightforward starting packages. Exact deliverables and project requirements are always discussed and confirmed with you before work begins."
        breadcrumbLabel="Pricing"
      />

      {/* Two confirmed pricing cards */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {pricingPackages.map((pkg, index) => (
              <Reveal key={pkg.id} delay={index * 90}>
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-300 sm:p-10 ${
                    pkg.highlighted
                      ? "border-navy bg-navy text-white shadow-2xl shadow-navy/18"
                      : "border-border bg-white text-navy shadow-md shadow-navy/[0.04] hover:border-gold"
                  }`}
                >
                  {pkg.highlighted ? (
                    <div
                      className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gold/20 blur-3xl"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                        pkg.highlighted
                          ? "bg-gold text-navy"
                          : "bg-surface text-navy"
                      }`}
                    >
                      {pkg.label ?? "Starting Option"}
                    </span>
                  </div>

                  <h2
                    className={`relative mt-6 font-display text-2xl font-bold ${
                      pkg.highlighted ? "text-white" : "text-navy"
                    }`}
                  >
                    {pkg.name}
                  </h2>

                  <div className="relative mt-6 flex items-baseline gap-2 border-b pb-6 border-current/10">
                    <span
                      className={`text-base font-semibold ${
                        pkg.highlighted ? "text-gold" : "text-muted"
                      }`}
                    >
                      {pkg.currency}
                    </span>
                    <span
                      className={`font-display text-5xl font-extrabold tracking-tight sm:text-[54px] ${
                        pkg.highlighted ? "text-white" : "text-navy"
                      }`}
                    >
                      {pkg.price}
                    </span>
                  </div>

                  <p
                    className={`relative mt-6 flex-1 text-base leading-relaxed ${
                      pkg.highlighted ? "text-slate-200" : "text-body"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <p
                    className={`relative mt-4 text-xs leading-relaxed ${
                      pkg.highlighted ? "text-slate-300" : "text-muted"
                    }`}
                  >
                    Specific features and deliverables are discussed and
                    confirmed before the project begins.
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
                      <span>Get Started on WhatsApp</span>
                    </Button>
                    <Button
                      href="/contact"
                      variant={pkg.highlighted ? "outlineLight" : "outline"}
                      size="md"
                      className="w-full"
                    >
                      <span>Send Inquiry Form</span>
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Required Pricing Clarification Note */}
          <Reveal delay={130}>
            <div className="mx-auto mt-10 max-w-4xl space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-gold/50 bg-gold-soft/80 p-6">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-navy">
                    Important Pricing Note
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {pricingNote}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center">
                <div className="max-w-2xl">
                  <h3 className="font-display text-base font-bold text-navy">
                    Other Services &amp; Custom Quotes
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {otherServicesNote}
                  </p>
                </div>
                <Button href="/services" variant="outline" size="md">
                  <span>View Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* How Requirements Are Discussed */}
      <section className="border-t border-border bg-surface py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              kicker="Before We Begin"
              title="Every Project Starts with a Clear Discussion"
              description="We avoid hidden expectations by aligning on your requirements and deliverables before starting any work."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {discussionSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 70}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft text-teal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xl font-bold text-slate-300">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <div className="pt-20">
        <FinalCta
          title="Need Help Choosing a Package?"
          description="Reach out on WhatsApp or through our contact form and we will gladly discuss which option fits your requirements."
        />
      </div>
    </>
  );
}
