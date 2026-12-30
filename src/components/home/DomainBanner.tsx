import { AtSign, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export function DomainBanner() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/45 bg-gradient-to-br from-gold-soft via-white to-teal-soft/60 p-8 sm:p-12 lg:p-14">
            <div
              className="bg-dot-pattern pointer-events-none absolute top-0 right-0 h-56 w-56 opacity-40"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy">
                  <AtSign className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>Nepal Domain Assistance</span>
                </span>

                <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
                  Free .com.np Domain Registration Assistance
                </h2>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
                  Build a recognizable Nepal-focused web identity. Suraj Digital
                  assists eligible individuals and businesses with understanding
                  requirements and preparing details for .com.np domain
                  registration.
                </p>

                <ul className="mt-6 grid gap-2.5 text-sm text-navy sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    <span>Eligibility criteria guidance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    <span>Application preparation support</span>
                  </li>
                </ul>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-navy/10 bg-white/80 p-3.5 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <p>
                    Registration depends strictly on applicant eligibility,
                    official registry rules, verification, and applicable terms.
                    Domain approval and registration cannot be guaranteed.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button
                    href={buildWhatsAppUrl(
                      "Hello Suraj Digital, I would like to inquire about Free .com.np Domain Registration Assistance and eligibility requirements."
                    )}
                    external
                    variant="whatsapp"
                    size="lg"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Ask on WhatsApp</span>
                  </Button>
                  <Button href="/services#com-np-domain" variant="outline" size="lg">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm rounded-2xl border border-navy/10 bg-navy p-6 text-white shadow-xl shadow-navy/15 sm:p-8">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <span className="h-2 w-2 rounded-full bg-gold" />
                    <span>Nepal Web Identity</span>
                  </div>
                  <div className="mt-5 rounded-xl border border-white/15 bg-white/5 px-4 py-4">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">
                      Example Domain Format
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                      yourbrand<span className="text-gold">.com.np</span>
                    </p>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-300">
                    For eligible applicants subject to applicable registration
                    requirements and registry approval.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
