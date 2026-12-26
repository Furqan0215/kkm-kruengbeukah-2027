"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";

export interface ShareButtonProps {
  title: string;
  text?: string;
  url?: string;
  label?: string;
  variant?: "light" | "dark" | "outline";
  className?: string;
}

type ShareFeedback = "idle" | "copied" | "error";

export function ShareButton({
  title,
  text,
  url,
  label = "Bagikan Portal",
  variant = "outline",
  className = "",
}: ShareButtonProps) {
  const [feedback, setFeedback] = useState<ShareFeedback>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showTemporaryFeedback = (next: ShareFeedback) => {
    setFeedback(next);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setFeedback("idle");
      timerRef.current = null;
    }, 2200);
  };

  const handleShare = async () => {
    const shareUrl = url || window.location.href;
    const shareData: ShareData = {
      title,
      ...(text ? { text } : {}),
      url: shareUrl,
    };

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showTemporaryFeedback("copied");
    } catch {
      try {
        const helper = document.createElement("textarea");
        helper.value = shareUrl;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(helper);
        showTemporaryFeedback(ok ? "copied" : "error");
      } catch {
        showTemporaryFeedback("error");
      }
    }
  };

  const variantClasses =
    variant === "light"
      ? "border-emerald-deep bg-paper-surface text-emerald-deep shadow-[3px_3px_0_0_#081c18] hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-emerald-deep"
      : variant === "dark"
        ? "border-white/75 bg-emerald-dark/80 text-paper-surface shadow-[3px_3px_0_0_#081c18] hover:border-lime-accent hover:text-lime-accent focus-visible:ring-lime-accent"
        : "border-white/35 bg-emerald-deep/70 text-paper-surface shadow-[3px_3px_0_0_#081c18] hover:border-lime-accent hover:text-lime-accent focus-visible:ring-lime-accent";

  const displayLabel =
    feedback === "copied"
      ? "Tersalin!"
      : feedback === "error"
        ? "Gagal menyalin"
        : label;

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-live="polite"
      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-extrabold tracking-wide uppercase transition-colors focus-visible:ring-2 ${variantClasses} ${className}`}
    >
      {feedback === "copied" ? (
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{displayLabel}</span>
    </button>
  );
}
