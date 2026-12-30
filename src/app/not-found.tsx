import { ArrowLeft, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] items-center bg-surface pt-24 pb-20">
      <Container size="narrow" className="text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-gold shadow-md">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.14em] text-teal">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          The page you are looking for may have moved or does not exist. Let us
          help you get back on track.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="navy" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            <span>Contact Us</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
