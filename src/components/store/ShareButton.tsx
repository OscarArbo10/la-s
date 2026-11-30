"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({
  title,
  text,
  url,
  className = "",
}: {
  title: string;
  text?: string;
  url: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareUrl =
      url || (typeof window !== "undefined" ? window.location.href : "");

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch {
        // User cancelled or unsupported; fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-semibold text-zinc-200 transition hover:border-[var(--gold-primary)]/50 ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-400" />
          <span>Enlace copiado</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4 text-[var(--gold-primary)]" />
          <span>Compartir</span>
        </>
      )}
    </button>
  );
}
