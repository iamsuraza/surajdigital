import Image from "next/image";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  variant?: "default" | "footer";
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "default",
  priority = false,
  className = "",
}: BrandLogoProps) {
  // Use the transparent trimmed official logo for navbar,
  // and render it inside a clean crisp white badge on dark footer backgrounds
  // so original logo colors and proportions are 100% preserved.
  if (variant === "footer") {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm ${className}`}
      >
        <Image
          src={siteConfig.logoLightPath}
          alt={`${siteConfig.name} official logo`}
          width={704}
          height={475}
          className="h-10 w-auto object-contain"
          sizes="160px"
        />
      </span>
    );
  }

  return (
    <Image
      src={siteConfig.logoPath}
      alt={`${siteConfig.name} official logo`}
      width={704}
      height={475}
      priority={priority}
      className={`h-10 w-auto object-contain sm:h-11 ${className}`}
      sizes="160px"
    />
  );
}
