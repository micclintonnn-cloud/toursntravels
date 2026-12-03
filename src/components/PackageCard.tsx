import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { TourPackage, formatInr } from "@/data/packages";

interface PackageCardProps {
  pkg: TourPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white border border-navy-900/12 shadow-sm hover:shadow-lg hover:border-royal-700/35 transition-all duration-300">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-gold-500 px-2.5 py-1 text-[11px] font-bold text-navy-950 shadow-sm">
            {pkg.category}
          </span>
          {pkg.isGroupTour && (
            <span className="rounded-full bg-navy-950/85 px-2.5 py-1 text-[11px] font-medium text-white">
              Group Departure
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-navy-950/80 px-2.5 py-1 text-xs font-medium text-white">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-500" />
          <span className="truncate">{pkg.destinationName}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-charcoal-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0 text-royal-700" />
            <span>{pkg.duration}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{pkg.scope}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-navy-900 group-hover:text-royal-700 transition-colors sm:text-2xl break-words">
          <Link href={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-700 line-clamp-2">
          {pkg.shortDescription}
        </p>

        <div className="mt-5 flex flex-col gap-3 border-t border-navy-900/10 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-charcoal-500">
              Starting from (Sample)
            </span>
            <div className="flex flex-wrap items-baseline gap-1">
              <span className="font-sans text-xl font-bold text-navy-900">
                {formatInr(pkg.startingPriceInr)}
              </span>
              <span className="text-xs text-charcoal-500">/ person</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <Link
              href={`/packages/${pkg.slug}`}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-full border border-navy-900/20 px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-ivory-200 transition-colors sm:flex-initial"
            >
              <span>View Details</span>
            </Link>
            <Link
              href={`/plan-your-trip?package=${pkg.slug}`}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-full bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-royal-700 transition-colors sm:flex-initial"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold-500" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
