import React from "react";
import Link from "next/link";
import {
  Users,
  Heart,
  Compass,
  Sun,
  Bus,
  Crown,
  Sparkles,
  Briefcase,
  Waves,
  ArrowRight,
} from "lucide-react";
import { travelStyles } from "@/data/packages";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Heart,
  Compass,
  Sun,
  Bus,
  Crown,
  Sparkles,
  Briefcase,
  Waves,
};

export function TravelStylesSection() {
  return (
    <section className="bg-ivory-100 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
              Tailored to How You Travel
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
              Explore by Travel Style
            </h2>
          </div>
          <Link
            href="/packages"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-royal-700 hover:text-navy-900 transition-colors shrink-0"
          >
            <span>View all packages</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {travelStyles.map((style) => {
            const Icon = iconMap[style.iconName] || Compass;
            return (
              <Link
                key={style.name}
                href={`/packages?category=${encodeURIComponent(style.name)}`}
                className="group flex min-w-0 items-start gap-3.5 rounded-2xl border border-navy-900/12 bg-white p-4 shadow-sm hover:border-royal-700/40 hover:shadow-md transition-all sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-200 text-navy-900 group-hover:bg-navy-900 group-hover:text-gold-500 transition-colors sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold text-navy-900 group-hover:text-royal-700 transition-colors break-words">
                    {style.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal-600">
                    {style.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
