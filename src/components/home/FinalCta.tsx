import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

interface FinalCtaProps {
  title?: string;
  description?: string;
}

export function FinalCta({
  title = "Ready to Build Your Online Presence?",
  description = "Share your goals and requirements with Suraj Digital. We will help you explore the most practical, affordable web solution for your needs.",
}: FinalCtaProps) {
  return (
    <section className="bg-white pb-20 sm:pb-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center text-white shadow-2xl shadow-navy/15 sm:px-12 sm:py-20">
            <Image
              src="/images/navy-ridgeline-bg.jpg"
              alt=""
              fill
              className="object-cover object-bottom opacity-70"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/65 to-navy/50"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                {siteConfig.name}
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[42px]">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                {description}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Button href="/contact" variant="gold" size="lg">
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
                  external
                  variant="whatsapp"
                  size="lg"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
