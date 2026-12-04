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
      ? "h-11 w-11 min-[320px]:h-12 min-[320px]:w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
      : size === "lg"
        ? "h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        : "h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20";

  const titleColor = variant === "light" ? "text-white" : "text-navy-900";
  const subColor = variant === "light" ? "text-gold-400" : "text-royal-700";
  const taglineColor =
    variant === "light" ? "text-ivory-200/85" : "text-charcoal-600";

  return (
    <div className="inline-flex min-w-0 max-w-full items-center gap-2.5 sm:gap-3.5 select-none">
      <div
        className={`relative aspect-square shrink-0 overflow-hidden rounded-full ring-2 ring-gold-500/80 bg-navy-950 shadow-sm ${sizeClasses}`}
      >
        <Image
          src="/logo.jpeg"
          alt="Shubhra Tours & Travels Logo"
          width={128}
          height={128}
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
            className={`hidden min-[300px]:inline text-[10px] font-bold uppercase tracking-[0.12em] sm:text-xs ${subColor}`}
          >
            Tours &amp; Travels
          </span>
        </div>
        {showTagline && (
          <span
            className={`mt-1 truncate text-[10px] italic font-medium tracking-wide sm:text-xs ${taglineColor}`}
          >
            Your Journey... Our Responsibility...
          </span>
        )}
      </div>
    </div>
  );
}
