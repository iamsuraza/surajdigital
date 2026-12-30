import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Check,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      {/* Subtle architectural background */}
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[460px] w-[460px] rounded-full bg-gold/18 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-teal/12 blur-[100px]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold-soft px-4 py-1.5 text-xs font-semibold tracking-wide text-navy sm:text-[13px]">
              <Sparkles className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
              <span>{siteConfig.tagline}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[56px]">
              Build Your Digital Presence.{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-navy">Grow Your Business.</span>
                <span
                  className="absolute inset-x-0 bottom-1.5 -z-0 h-3 rounded-sm bg-gold/45 sm:bottom-2 sm:h-3.5"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              Affordable, modern, and professional web solutions to help your
              business establish a stronger online presence in Nepal.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="/contact" variant="navy" size="lg">
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/services" variant="outline" size="lg">
                <span>Explore Our Services</span>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-whatsapp"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-whatsapp/12 text-whatsapp transition-colors group-hover:bg-whatsapp group-hover:text-white">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <span>Chat on WhatsApp ({siteConfig.whatsappDisplay})</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border pt-6 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-teal" aria-hidden="true" />
                Mobile-Friendly Design
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-teal" aria-hidden="true" />
                Starting at NPR 3,999
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-teal" aria-hidden="true" />
                Nepal-Focused Support
              </span>
            </div>
          </div>

          {/* Right column: Coded multi-device website mockup */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[560px] pb-10 sm:pb-12">
              {/* Subtle geometric frame behind browser */}
              <div
                className="pointer-events-none absolute -top-4 -right-4 h-36 w-36 rounded-3xl border border-gold/40 bg-gold-soft/60"
                aria-hidden="true"
              />
              <div
                className="bg-dot-pattern pointer-events-none absolute -bottom-2 -left-4 h-40 w-40 opacity-60"
                aria-hidden="true"
              />

              {/* Desktop browser window */}
              <div className="relative overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-2xl shadow-navy/12">
                {/* Browser chrome */}
                <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-teal/60" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-border bg-white px-3 py-1 text-[11px] font-medium text-muted">
                    <ShieldCheck className="h-3 w-3 text-teal" aria-hidden="true" />
                    <span>yourbusiness.com.np</span>
                  </div>
                  <span className="w-10" aria-hidden="true" />
                </div>

                {/* Mockup website interior */}
                <div className="bg-navy p-5 text-white sm:p-6">
                  {/* Mock nav */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                      <span className="h-2 w-16 rounded-full bg-white/80" />
                    </div>
                    <div className="hidden items-center gap-3 sm:flex">
                      <span className="h-1.5 w-9 rounded-full bg-white/40" />
                      <span className="h-1.5 w-9 rounded-full bg-white/40" />
                      <span className="h-1.5 w-9 rounded-full bg-white/40" />
                      <span className="rounded-md bg-gold px-2.5 py-1 text-[10px] font-bold text-navy">
                        Contact
                      </span>
                    </div>
                  </div>

                  {/* Mock hero */}
                  <div className="mt-7 grid grid-cols-12 items-center gap-4">
                    <div className="col-span-7 space-y-3">
                      <span className="inline-block rounded-full border border-gold/40 bg-gold/15 px-2.5 py-0.5 text-[10px] font-semibold text-gold">
                        Modern Web Design
                      </span>
                      <div className="space-y-2">
                        <div className="h-3.5 w-11/12 rounded-full bg-white" />
                        <div className="h-3.5 w-3/4 rounded-full bg-white/85" />
                      </div>
                      <div className="space-y-1.5 pt-1">
                        <div className="h-2 w-full rounded-full bg-white/30" />
                        <div className="h-2 w-4/5 rounded-full bg-white/25" />
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <span className="rounded-md bg-gold px-3 py-1.5 text-[10px] font-bold text-navy">
                          Get Started
                        </span>
                        <span className="rounded-md border border-white/25 px-3 py-1.5 text-[10px] font-medium text-white/90">
                          Services
                        </span>
                      </div>
                    </div>

                    {/* Stylized Himalayan rising-sun accent inside preview */}
                    <div className="col-span-5">
                      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-navy-deep p-3">
                        <svg
                          viewBox="0 0 180 120"
                          className="h-auto w-full"
                          aria-hidden="true"
                        >
                          <circle cx="92" cy="46" r="18" fill="#F2B544" opacity="0.9" />
                          <circle cx="92" cy="46" r="28" fill="#F2B544" opacity="0.18" />
                          <path
                            d="M0 95 L42 52 L74 78 L112 36 L152 74 L180 56 L180 120 L0 120 Z"
                            fill="#0E7C8B"
                            opacity="0.55"
                          />
                          <path
                            d="M0 105 L54 68 L98 94 L138 58 L180 86 L180 120 L0 120 Z"
                            fill="#1A2D54"
                          />
                          <path
                            d="M16 102 Q72 86 112 68 T166 40"
                            fill="none"
                            stroke="#F2B544"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <circle cx="166" cy="40" r="4" fill="#F2B544" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mockup lower cards strip */}
                <div className="grid grid-cols-3 gap-3 bg-surface p-4 sm:p-5">
                  <div className="rounded-xl border border-border bg-white p-3">
                    <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gold-soft text-navy">
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="h-2 w-4/5 rounded-full bg-navy/80" />
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200" />
                  </div>
                  <div className="rounded-xl border border-border bg-white p-3">
                    <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-soft text-teal">
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="h-2 w-3/4 rounded-full bg-navy/80" />
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200" />
                  </div>
                  <div className="rounded-xl border border-border bg-white p-3">
                    <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy/8 text-navy">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="h-2 w-2/3 rounded-full bg-navy/80" />
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200" />
                  </div>
                </div>
              </div>

              {/* Overlapping mobile frame mockup */}
              <div className="animate-float-slow absolute right-2 bottom-0 w-36 overflow-hidden rounded-[22px] border-[3px] border-navy bg-white shadow-xl shadow-navy/20 sm:right-6 sm:w-44">
                <div className="flex justify-center bg-navy pt-2 pb-1">
                  <span className="h-1 w-10 rounded-full bg-white/25" aria-hidden="true" />
                </div>
                <div className="bg-navy px-3 pt-2 pb-4 text-white">
                  <div className="h-2 w-12 rounded-full bg-gold" />
                  <div className="mt-2 h-2.5 w-full rounded-full bg-white" />
                  <div className="mt-1 h-2.5 w-3/4 rounded-full bg-white/80" />
                  <div className="mt-3 rounded-md bg-gold px-2 py-1 text-center text-[9px] font-bold text-navy">
                    Inquire Now
                  </div>
                </div>
                <div className="space-y-2 p-2.5">
                  <div className="flex items-center gap-2 rounded-lg bg-surface p-2">
                    <span className="h-4 w-4 shrink-0 rounded bg-teal/20" />
                    <span className="h-1.5 flex-1 rounded-full bg-slate-300" />
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-surface p-2">
                    <span className="h-4 w-4 shrink-0 rounded bg-gold/30" />
                    <span className="h-1.5 flex-1 rounded-full bg-slate-300" />
                  </div>
                </div>
              </div>

              {/* Floating minimal badge */}
              <Link
                href="/pricing"
                className="animate-float-delayed absolute bottom-4 left-2 hidden items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-lg shadow-navy/10 transition-transform hover:scale-[1.03] sm:flex sm:left-0"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-soft text-navy">
                  <Sparkles className="h-5 w-5 text-gold-hover" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                    Packages From
                  </p>
                  <p className="font-display text-base font-bold text-navy">
                    NPR 3,999
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
