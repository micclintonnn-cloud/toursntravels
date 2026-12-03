import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  variant = "dark",
  showTagline = false,
  size = "md",
}: BrandLogoProps) {
  const sizeClasses =
    size === "sm"
      ? "h-9 w-9 sm:h-11 sm:w-11"
      : size === "lg"
        ? "h-12 w-12 sm:h-14 sm:w-14"
        : "h-10 w-10 sm:h-12 sm:w-12";

  const titleColor = variant === "light" ? "text-white" : "text-navy-900";
  const subColor = variant === "light" ? "text-gold-400" : "text-royal-700";
  const taglineColor =
    variant === "light" ? "text-ivory-200/85" : "text-charcoal-600";

  return (
    <div className="inline-flex min-w-0 max-w-full items-center gap-2 sm:gap-3 select-none">
      <div
        className={`relative aspect-square shrink-0 overflow-hidden rounded-full ring-1 ring-gold-500/70 bg-navy-950 ${sizeClasses}`}
      >
        <Image
          src="/logo.jpeg"
          alt="Shubhra Tours & Travels Logo"
          width={64}
          height={64}
          priority
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex min-w-0 flex-col leading-none">
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span
            className={`font-display text-lg font-extrabold tracking-tight sm:text-2xl ${titleColor}`}
          >
            Shubhra
          </span>
          <span
            className={`hidden min-[300px]:inline text-[10px] font-bold uppercase tracking-[0.12em] sm:text-[11px] ${subColor}`}
          >
            Tours &amp; Travels
          </span>
        </div>
        {showTagline && (
          <span
            className={`mt-1 truncate text-[10px] italic font-medium tracking-wide sm:text-[11px] ${taglineColor}`}
          >
            Your Journey... Our Responsibility...
          </span>
        )}
      </div>
    </div>
  );
}
