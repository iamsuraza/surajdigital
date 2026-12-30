"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, FolderOpen, Github, Layers } from "lucide-react";
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
} from "@/data/portfolio";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

export function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All Projects");

  const filteredProjects =
    selectedCategory === "All Projects"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {portfolioCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                active
                  ? "bg-navy text-white shadow-sm shadow-navy/20"
                  : "border border-border bg-white text-body hover:border-navy/40 hover:text-navy"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results Area */}
      <div className="mt-12" role="tabpanel" aria-live="polite">
        {filteredProjects.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg hover:shadow-navy/[0.06]"
              >
                {project.image ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-surface text-slate-400">
                    <Layers className="h-8 w-8" aria-hidden="true" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal">
                      {project.category}
                    </span>
                    {project.featured ? (
                      <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                        Featured
                      </span>
                    ) : null}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-navy">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.shortDescription}
                  </p>

                  {project.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {project.description}
                    </p>
                  ) : null}

                  {project.technologies && project.technologies.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-navy"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {project.liveUrl || project.githubUrl ? (
                    <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-border pt-5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-teal"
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
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-teal"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-navy/20 bg-surface px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-white text-navy shadow-sm">
              <FolderOpen className="h-7 w-7 text-gold-hover" aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-navy">
              {selectedCategory === "All Projects"
                ? "Verified Projects Will Be Published Here"
                : `No Published Projects in "${selectedCategory}" Yet`}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-[15px]">
              {selectedCategory === "All Projects"
                ? "Suraj Digital keeps this portfolio authentic—no fabricated mockups or placeholder case studies. Real project entries will be added as they are finalized and approved for showcase."
                : "There are currently no published projects in this category. Select another filter or reach out directly to discuss your specific project idea."}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {selectedCategory !== "All Projects" ? (
                <Button
                  variant="outline"
                  onClick={() => setSelectedCategory("All Projects")}
                >
                  Show All Categories
                </Button>
              ) : null}
              <Button
                href={buildWhatsAppUrl(
                  "Hello Suraj Digital, I would like to discuss a website or digital project idea."
                )}
                external
                variant="whatsapp"
                size="md"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Start a Project Inquiry</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
