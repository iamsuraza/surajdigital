import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import {
  FacebookIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div
        className="bg-dot-light pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
      />
      <div
        className="h-1 w-full bg-gradient-to-r from-navy via-gold to-teal"
        aria-hidden="true"
      />

      <Container className="relative pt-16 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="inline-block"
            >
              <BrandLogo variant="footer" />
            </Link>
            <p className="mt-5 font-display text-sm font-semibold tracking-wide text-gold">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suraj Digital on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suraj Digital on TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suraj Digital on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-whatsapp hover:bg-whatsapp hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-gold"
                  >
                    {item.label === "About" ? "About Us" : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-start gap-1 text-sm text-slate-300 transition-colors hover:text-gold"
                  >
                    <span>{service.shortTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" />
                  <span>{siteConfig.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold"
                >
                  <FacebookIcon className="h-4 w-4 shrink-0 text-gold" />
                  <span>Facebook {siteConfig.social.facebookHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold"
                >
                  <TikTokIcon className="h-4 w-4 shrink-0 text-gold" />
                  <span>TikTok {siteConfig.social.tiktokHandle}</span>
                </a>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-navy transition-all hover:bg-gold-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            {siteConfig.businessType} &bull; {siteConfig.country}
          </p>
        </div>
      </Container>
    </footer>
  );
}
