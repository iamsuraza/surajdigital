export type PortfolioCategory =
  | "All Projects"
  | "Web Development"
  | "Web Applications"
  | "AI & Machine Learning"
  | "Data Science"
  | "Other Projects";

export const portfolioCategories: PortfolioCategory[] = [
  "All Projects",
  "Web Development",
  "Web Applications",
  "AI & Machine Learning",
  "Data Science",
  "Other Projects",
];

export interface PortfolioProject {
  id: string;
  title: string;
  shortDescription: string;
  description?: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  technologies?: string[];
  image?: string;
  imageAlt?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

/**
 * Add verified, real projects here when ready.
 * Leave this array empty until genuine project information and screenshots are supplied.
 *
 * Example shape:
 * {
 *   id: "example-project",
 *   title: "Project Title",
 *   shortDescription: "Concise one-sentence summary of what the project does.",
 *   description: "Optional longer explanation.",
 *   category: "Web Development",
 *   technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
 *   image: "/images/portfolio/example.png",
 *   imageAlt: "Screenshot of Project Title",
 *   githubUrl: "https://github.com/...",
 *   liveUrl: "https://...",
 *   featured: true,
 * }
 */
export const portfolioProjects: PortfolioProject[] = [];
