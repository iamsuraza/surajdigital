import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PricingPreview } from "@/components/home/PricingPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FaqPreview } from "@/components/home/FaqPreview";
import { DomainBanner } from "@/components/home/DomainBanner";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = buildPageMetadata({
  title: "Affordable Web Solutions & Website Development in Nepal",
  description:
    "Suraj Digital is a Nepal-based website development and digital solutions business offering affordable business websites, portfolio sites, landing pages, Google Business Profile services, maintenance, and .com.np domain assistance.",
  path: "/",
  keywords: [
    "business website development",
    "personal portfolio website development",
    "landing page development",
    "Google Business Profile services",
    "website maintenance in Nepal",
    ".com.np domain assistance",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <WhyChoose />
      <ProcessSection />
      <PricingPreview />
      <FeaturedProjects />
      <FaqPreview />
      <DomainBanner />
      <FinalCta />
    </>
  );
}
