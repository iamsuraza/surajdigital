import { ArrowRight } from "lucide-react";
import { faqItems } from "@/data/faq";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export function FaqPreview() {
  const previewItems = faqItems.slice(0, 4);

  return (
    <section className="border-t border-border bg-surface py-20 sm:py-24">
      <Container size="narrow">
        <Reveal>
          <SectionHeading
            kicker="Common Questions"
            title="Frequently Asked Questions"
            description="Straightforward answers about our services, pricing structure, domain assistance, and how we work."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12">
            <FaqAccordion items={previewItems} defaultOpenId={previewItems[0]?.id} />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 text-center">
            <Button href="/faq" variant="outline" size="lg">
              <span>View All FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
