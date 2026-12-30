"use client";

import { useState } from "react";
import { Share2, Check, Link2 } from "lucide-react";
import { siteConfig } from "@/data/site";

interface ShareButtonProps {
  title?: string;
  path?: string;
  className?: string;
}

export function ShareButton({
  title = siteConfig.name,
  path = "/",
  className = "",
}: ShareButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared">("idle");

  const shareUrl = `${siteConfig.url}${path === "/" ? "/" : path}`;

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title,
          text: siteConfig.tagline,
          url: shareUrl,
        });
        setStatus("shared");
        setTimeout(() => setStatus("idle"), 2400);
        return;
      } catch {
        // User cancelled or share failed; fall through only if not AbortError
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 2400);
    } catch {
      setStatus("idle");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Share ${title}`}
      className={`inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-navy/40 hover:bg-surface ${className}`}
    >
      {status === "copied" ? (
        <>
          <Check className="h-4 w-4 text-teal" aria-hidden="true" />
          <span>Link Copied</span>
        </>
      ) : status === "shared" ? (
        <>
          <Check className="h-4 w-4 text-teal" aria-hidden="true" />
          <span>Shared</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4 text-navy/70" aria-hidden="true" />
          <span>Share Page</span>
        </>
      )}
    </button>
  );
}

export function CopyLinkInline({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-surface-alt"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy Link</span>
        </>
      )}
    </button>
  );
}
