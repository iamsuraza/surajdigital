"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobileOpen(false);
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      document.body.style.overflow = "";
      menuButtonRef.current?.focus();
    }
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-border/90 bg-white/95 shadow-sm shadow-navy/[0.04] backdrop-blur-md"
            : "border-b border-transparent bg-white/85 backdrop-blur-sm"
        }`}
      >
        <Container size="wide">
          <div className="flex h-[74px] items-center justify-between gap-4">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="flex shrink-0 items-center transition-opacity hover:opacity-90"
            >
              <BrandLogo priority />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "text-navy"
                        : "text-body hover:bg-surface hover:text-navy"
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <span
                        className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex">
              <a
                href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-navy/15 transition-all duration-200 hover:bg-navy-soft active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white text-navy transition-colors hover:bg-surface lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Full-screen accessible mobile navigation overlay */}
      <div
        id="mobile-navigation-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-white transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-[74px] items-center justify-between border-b border-border px-5">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            aria-label={`${siteConfig.name} — Home`}
          >
            <BrandLogo />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-navy transition-colors hover:bg-surface-alt"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6"
        >
          <ul className="space-y-1.5">
            {navItems.map((item, idx) => {
              const active = isActive(item.href);
              return (
                <li
                  key={item.href}
                  style={{
                    transitionDelay: mobileOpen ? `${idx * 35}ms` : "0ms",
                  }}
                  className={`transition-all duration-300 ${
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <Link
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-2xl font-semibold transition-colors ${
                      active
                        ? "bg-gold-soft text-navy"
                        : "text-navy/85 hover:bg-surface hover:text-navy"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {active ? (
                        <span
                          className="h-2 w-2 rounded-full bg-gold"
                          aria-hidden="true"
                        />
                      ) : null}
                      {item.label}
                    </span>
                    <ArrowUpRight
                      className={`h-5 w-5 ${
                        active ? "text-navy" : "text-slate-400"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 space-y-3 border-t border-border pt-6">
            <a
              href={buildWhatsAppUrl(siteConfig.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-soft"
            >
              <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Get Started / Contact</span>
            </Link>
            <p className="pt-1 text-center text-xs text-muted">
              {siteConfig.tagline}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
