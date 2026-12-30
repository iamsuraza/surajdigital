import type { Metadata } from "next";
import Image from "next/image";
import {
  Target,
  Eye,
  HeartHandshake,
  Briefcase,
  Rocket,
  UserRound,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { siteConfig, targetAudiences } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Suraj Digital—a Nepal-based website development and digital solutions business focused on making professional, affordable websites accessible for individuals, startups, and small businesses.",
  path: "/about",
  keywords: ["about Suraj Digital", "web development brand Nepal"],
});

const audienceIcons = [Briefcase, Rocket, UserRound, GraduationCap];

const commitments = [
  {
    title: "Honest, Clear Communication",
    description:
      "Every project begins with a straightforward discussion about your requirements, scope, and budget so there are no surprises.",
  },
  {
    title: "Practical & Modern Design",
    description:
      "Websites are structured to load smoothly, stay easy to navigate, and look clean across mobile phones, tablets, and desktops.",
  },
  {
    title: "Accessible & Affordable Focus",
    description:
      "Digital solutions are planned around genuine needs so individuals and small businesses can build a credible online presence responsibly.",
  },
  {
    title: "Customer-Focused Delivery",
    description:
      "We tailor layouts and digital services to each client's actual content and goals rather than pushing unnecessary complexity.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About Suraj Digital"
        title="Making Professional Web Solutions Accessible in Nepal"
        description={siteConfig.description}
        breadcrumbLabel="About Us"
        actions={
          <>
            <Button href="/services" variant="navy" size="lg">
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              <span>Contact Us</span>
            </Button>
          </>
        }
      />

      {/* Brand overview + custom illustration */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-3 shadow-lg shadow-navy/[0.05]">
                  <Image
                    src="/images/about-illustration.jpg"
                    alt="Minimal geometric illustration blending Himalayan mountain peaks with modern web browser layouts and growth paths"
                    width={1200}
                    height={800}
                    className="h-auto w-full rounded-2xl object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={80}>
                <SectionHeading
                  kicker="Who We Are"
                  title="Independent, Practical, and Built Around Your Online Presence"
                  align="left"
                />
                <p className="mt-5 text-base leading-relaxed text-body">
                  {siteConfig.description}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {siteConfig.secondaryDescription} Whether you need a clean
                  business website, a personal portfolio, a focused landing
                  page, or guidance with Google Business Profile and .com.np
                  domain registration, Suraj Digital focuses on solutions that
                  serve a clear purpose.
                </p>

                <div className="mt-7 rounded-2xl border border-gold/40 bg-gold-soft/65 p-5">
                  <p className="font-display text-sm font-bold text-navy">
                    Our Tagline
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-navy">
                    &ldquo;{siteConfig.tagline}&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-border bg-surface py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              kicker="Purpose & Direction"
              title="Our Mission & Vision"
              description="Everything we build is guided by a clear commitment to affordability, practicality, and trust."
            />
          </Reveal>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            <Reveal delay={40}>
              <div className="flex h-full flex-col rounded-3xl border border-border bg-white p-8 shadow-sm sm:p-10">
                <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-navy text-gold">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold text-navy">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-body">
                  {siteConfig.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex h-full flex-col rounded-3xl border border-navy bg-navy p-8 text-white shadow-xl shadow-navy/15 sm:p-10">
                <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gold text-navy">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold text-white">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-200">
                  {siteConfig.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Who We Serve */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              kicker="Who We Serve"
              title="Digital Solutions for Diverse Goals"
              description="Supporting people and businesses across Nepal at different stages of building their online presence."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {targetAudiences.map((audience, idx) => {
              const Icon = audienceIcons[idx] ?? Briefcase;
              return (
                <Reveal key={audience.title} delay={idx * 60}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-200 hover:border-gold/70 hover:bg-white hover:shadow-md hover:shadow-navy/[0.04]">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">
                      {audience.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {audience.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Commitment & Approach */}
      <section className="border-t border-border bg-surface py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy">
                  <HeartHandshake className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                  Our Approach
                </span>
                <h2 className="font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
                  Built on Clarity, Affordability, and Care
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Suraj Digital focuses on delivering practical digital value
                  without unnecessary jargon or exaggerated claims. We work
                  closely with each client to understand what matters most
                  before starting development.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {commitments.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 55}>
                  <div className="h-full rounded-2xl border border-border bg-white p-6">
                    <CheckCircle2
                      className="h-5 w-5 text-teal"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-display text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FinalCta
        title="Have a Website Idea in Mind?"
        description="Let us discuss your requirements and plan a practical, affordable solution tailored to your goals."
      />
    </>
  );
}
