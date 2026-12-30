interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {kicker ? (
        <span
          className={`mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${
            isDark
              ? "border border-gold/30 bg-gold/15 text-gold"
              : "border border-gold/40 bg-gold-soft text-navy"
          }`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-gold"
            aria-hidden="true"
          />
          {kicker}
        </span>
      ) : null}
      <h2
        className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            isDark ? "text-slate-300" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
