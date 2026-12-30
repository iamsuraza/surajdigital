import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  actions?: ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  breadcrumbLabel,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-teal/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1.5 text-sm text-muted">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-navy"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </li>
            <li aria-current="page" className="font-medium text-navy">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            {kicker}
          </span>
          <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-navy sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
          {actions ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
