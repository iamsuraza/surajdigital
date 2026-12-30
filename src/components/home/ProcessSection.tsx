import {
  MessageSquare,
  ClipboardList,
  Compass,
  Code2,
  Rocket,
} from "lucide-react";
import { processSteps, type ProcessStep } from "@/data/process";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

function StepIcon({ icon }: { icon: ProcessStep["icon"] }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "message":
      return <MessageSquare className={cls} aria-hidden="true" />;
    case "clipboard":
      return <ClipboardList className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "rocket":
      return <Rocket className={cls} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <div
        className="bg-dot-light pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-gold/12 blur-[100px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            kicker="Our Working Process"
            title="Five Clear Steps from Idea to Launch"
            description="A straightforward, collaborative workflow designed to keep communication clear at every stage."
            tone="dark"
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Connecting horizontal accent line on desktop */}
          <div
            className="pointer-events-none absolute top-9 right-10 left-10 hidden h-[2px] bg-gradient-to-r from-gold/20 via-gold/70 to-teal/60 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <div className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.08]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy shadow-sm shadow-gold/25">
                      <StepIcon icon={step.icon} />
                    </span>
                    <span className="font-display text-2xl font-extrabold text-white/25">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {step.description}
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
