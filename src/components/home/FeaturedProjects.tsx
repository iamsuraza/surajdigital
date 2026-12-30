import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, FolderKanban, Github } from "lucide-react";
import { portfolioProjects } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function FeaturedProjects() {
  const featured = portfolioProjects.filter((p) => p.featured).slice(0, 3);
  const itemsToShow =
    featured.length > 0 ? featured : portfolioProjects.slice(0, 3);

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Portfolio"
            title="Featured Projects"
            description="Selected work published as real client and independent projects are finalized and approved for showcase."
          />
        </Reveal>

        {itemsToShow.length > 0 ? (
          <>
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {itemsToShow.map((project, index) => (
                <Reveal key={project.id} delay={index * 70}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg hover:shadow-navy/[0.06]">
                    {project.image ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                        <Image
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex w-fit rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal">
                        {project.category}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-navy">
                        {project.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                        {project.shortDescription}
                      </p>

                      {project.technologies && project.technologies.length > 0 ? (
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-body"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {project.liveUrl || project.githubUrl ? (
                        <div className="mt-5 flex items-center gap-4 border-t border-border pt-4">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-teal"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                              <span>Live Demo</span>
                            </a>
                          ) : null}
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-teal"
                            >
                              <Github className="h-4 w-4" aria-hidden="true" />
                              <span>GitHub</span>
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button href="/portfolio" variant="outline" size="lg">
                <span>Explore Full Portfolio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </>
        ) : (
          <Reveal delay={80}>
            <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-dashed border-navy/20 bg-surface p-10 text-center sm:p-12">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-navy shadow-sm">
                <FolderKanban className="h-6 w-6 text-gold-hover" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-navy">
                Portfolio Showcase Coming Soon
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                We only publish verified, real-world projects. Our curated
                portfolio gallery is currently being prepared—visit the
                portfolio page or reach out to discuss your project idea.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
                >
                  <span>Visit Portfolio Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Button href="/contact" variant="navy" size="md">
                  <span>Discuss Your Project</span>
                </Button>
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
