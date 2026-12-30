import {
  Globe,
  UserRound,
  Rocket,
  MapPin,
  Wrench,
  AtSign,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Star,
  Clock,
  RefreshCw,
  FileCheck2,
  MousePointerClick,
} from "lucide-react";
import type { ServiceId } from "@/data/services";

interface ServiceVisualProps {
  id: ServiceId;
}

export function ServiceVisual({ id }: ServiceVisualProps) {
  switch (id) {
    case "business-website":
      return (
        <div className="relative rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-lg shadow-navy/8">
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal/70" />
              </div>
              <span className="rounded bg-white px-2.5 py-0.5 text-[10px] font-medium text-muted">
                Business Website Preview
              </span>
              <Globe className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            </div>
            <div className="bg-navy p-5 text-white">
              <div className="h-2 w-20 rounded-full bg-gold" />
              <div className="mt-3 h-4 w-4/5 rounded-full bg-white" />
              <div className="mt-2 h-2.5 w-3/5 rounded-full bg-white/40" />
              <div className="mt-4 flex gap-2">
                <span className="rounded-md bg-gold px-3 py-1 text-[10px] font-bold text-navy">
                  Contact Us
                </span>
                <span className="rounded-md border border-white/25 px-3 py-1 text-[10px] text-white">
                  Services
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 p-4">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-border bg-surface p-3"
                >
                  <div className="h-6 w-6 rounded-lg bg-teal-soft" />
                  <div className="mt-2 h-2 w-4/5 rounded-full bg-navy/70" />
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-300" />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-navy shadow-sm">
            <Smartphone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            <span>Responsive across desktop, tablet &amp; mobile</span>
          </div>
        </div>
      );

    case "portfolio-website":
      return (
        <div className="relative rounded-3xl border border-border bg-gold-soft/55 p-6 sm:p-8">
          <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-lg shadow-navy/8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold">
                <UserRound className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-2/3 rounded-full bg-navy" />
                <div className="h-2.5 w-1/2 rounded-full bg-teal/60" />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-3">
                <div className="h-16 rounded-lg bg-gradient-to-br from-navy to-teal/80" />
                <div className="mt-2.5 h-2 w-3/4 rounded-full bg-navy/80" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-slate-300" />
              </div>
              <div className="rounded-xl border border-border bg-surface p-3">
                <div className="h-16 rounded-lg bg-gradient-to-br from-gold/80 to-gold-soft" />
                <div className="mt-2.5 h-2 w-2/3 rounded-full bg-navy/80" />
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-slate-300" />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Skills", "Projects", "Experience", "Contact"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold text-navy"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case "landing-page":
      return (
        <div className="relative rounded-3xl border border-navy/10 bg-navy p-6 text-white sm:p-8">
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[11px] font-semibold text-gold">
                <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                Focused Campaign Layout
              </span>
              <MousePointerClick className="h-4 w-4 text-gold" aria-hidden="true" />
            </div>
            <div className="mt-5 space-y-2.5">
              <div className="h-4 w-11/12 rounded-full bg-white" />
              <div className="h-4 w-3/5 rounded-full bg-white/80" />
              <div className="mt-2 h-2 w-full rounded-full bg-white/30" />
              <div className="h-2 w-4/5 rounded-full bg-white/25" />
            </div>
            <div className="mt-6 flex items-center justify-between rounded-xl bg-gold px-4 py-3 text-navy">
              <span className="text-xs font-bold">Clear Call to Action</span>
              <span className="text-xs font-bold">&rarr;</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {["Offer", "Benefits", "Inquiry"].map((step) => (
                <div
                  key={step}
                  className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-2.5 text-center text-[11px] font-medium text-slate-200"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "google-business-profile":
      return (
        <div className="relative rounded-3xl border border-border bg-teal-soft/50 p-6 sm:p-8">
          <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-lg shadow-navy/8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-2.5 py-1 text-[11px] font-semibold text-teal">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Business Profile Checklist
                </span>
                <div className="mt-3 h-3.5 w-44 rounded-full bg-navy" />
                <div className="mt-2 flex items-center gap-1 text-gold" aria-hidden="true">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span className="ml-1 text-[11px] font-medium text-muted">
                    Accurate Profile Presentation
                  </span>
                </div>
              </div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
            <div className="mt-6 space-y-2.5">
              {[
                { label: "Business details & categories", icon: CheckCircle2 },
                { label: "Clear service descriptions", icon: CheckCircle2 },
                { label: "Contact & hours presentation", icon: Clock },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-navy"
                >
                  <row.icon className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <span>{row.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "website-maintenance":
      return (
        <div className="relative rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-lg shadow-navy/8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-navy">
                    Maintenance Scope
                  </p>
                  <p className="text-[11px] text-muted">
                    Agreed before work begins
                  </p>
                </div>
              </div>
              <RefreshCw className="h-4 w-4 text-teal" aria-hidden="true" />
            </div>

            <div className="mt-5 space-y-3">
              {[
                "Text & content updates",
                "Image & media replacements",
                "Technical refinements & checks",
                "Scope-based website support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-xs font-medium text-navy"
                >
                  <span>{item}</span>
                  <CheckCircle2 className="h-4 w-4 text-teal" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "com-np-domain":
      return (
        <div className="relative rounded-3xl border border-gold/45 bg-gradient-to-br from-gold-soft to-white p-6 sm:p-8">
          <div className="rounded-2xl border border-navy/10 bg-navy p-6 text-white shadow-xl shadow-navy/15">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-[11px] font-semibold text-gold">
                <AtSign className="h-3.5 w-3.5" aria-hidden="true" />
                .com.np Assistance
              </span>
              <ShieldCheck className="h-4 w-4 text-teal" aria-hidden="true" />
            </div>
            <div className="mt-6 rounded-xl border border-white/15 bg-white/5 px-4 py-4">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Sample Domain Structure
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                yourname<span className="text-gold">.com.np</span>
              </p>
            </div>
            <div className="mt-5 space-y-2 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>Guidance on eligibility requirements</span>
              </div>
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>Subject to registry verification &amp; approval</span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}
