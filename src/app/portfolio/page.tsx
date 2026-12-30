import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio",
  description:
    "Explore projects published by Suraj Digital across web development, web applications, AI & machine learning, data science, and other digital work.",
  path: "/portfolio",
  keywords: ["web development portfolio Nepal", "Suraj Digital projects"],
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        kicker="Our Portfolio"
        title="Projects Built with Clarity and Purpose"
        description="Filter published work by category. Every project displayed here comes from real, verified project details—never fabricated previews or placeholder case studies."
        breadcrumbLabel="Portfolio"
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <PortfolioGrid />
        </Container>
      </section>

      <FinalCta
        title="Want to Build Something Together?"
        description="Tell us about your website, portfolio, or landing page goals and let us map out a clear plan."
      />
    </>
  );
}
