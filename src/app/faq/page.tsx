import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { faqItems } from "@/data/faq";
import { buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about Suraj Digital's website development services, pricing packages, hosting and domains, maintenance, Google Business Profile, and .com.np assistance.",
  path: "/faq",
  keywords: [
    "Suraj Digital FAQ",
    "website development questions Nepal",
    ".com.np domain FAQ",
  ],
});

export default function FaqPage() {
  return (
    <>
      <PageHeader
        kicker="Frequently Asked Questions"
        title="Clear Answers Before You Get Started"
        description="Find straightforward information about our services, pricing structure, domain and hosting policy, and how to contact Suraj Digital."
        breadcrumbLabel="FAQ"
      />

      <section className="bg-white py-20 sm:py-24">
        <Container size="narrow">
          <Reveal>
            <FaqAccordion items={faqItems} defaultOpenId={faqItems[0]?.id} />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 rounded-3xl border border-gold/45 bg-gold-soft/75 p-8 text-center sm:p-10">
              <h2 className="font-display text-2xl font-bold text-navy">
                Still Have a Question?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-body sm:text-[15px]">
                Every website requirement is unique. Feel free to message Suraj
                Digital directly on WhatsApp or send us an inquiry through the
                contact page.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Button
                  href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
                  external
                  variant="whatsapp"
                  size="lg"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </Button>
                <Button href="/contact" variant="navy" size="lg">
                  <span>Go to Contact Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
