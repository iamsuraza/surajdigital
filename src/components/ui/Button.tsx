import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "navy" | "gold" | "outline" | "outlineLight" | "whatsapp" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AnchorProps = BaseButtonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

type NativeButtonProps = BaseButtonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  navy: "bg-navy text-white hover:bg-navy-soft shadow-sm shadow-navy/15",
  gold: "bg-gold text-navy hover:bg-gold-hover shadow-sm shadow-gold/25 font-semibold",
  outline:
    "border border-navy/20 bg-white text-navy hover:border-navy hover:bg-surface",
  outlineLight:
    "border border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
  whatsapp:
    "bg-whatsapp text-white hover:bg-whatsapp-hover shadow-sm shadow-whatsapp/20",
  ghost: "text-navy hover:bg-surface",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-1.5 rounded-lg",
  md: "px-5 py-2.5 text-sm font-medium gap-2 rounded-xl",
  lg: "px-6 py-3.5 text-[15px] font-medium gap-2 rounded-xl",
};

export function Button(props: AnchorProps | NativeButtonProps) {
  const {
    variant = "navy",
    size = "md",
    className = "",
    children,
    ariaLabel,
  } = props;

  const classes = [
    "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 cursor-pointer select-none",
    "active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(" ");

  if ("href" in props && props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={props.onClick}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        aria-label={ariaLabel}
        onClick={props.onClick}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
