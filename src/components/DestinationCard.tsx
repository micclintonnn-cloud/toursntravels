import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white border border-navy-900/12 shadow-sm hover:shadow-lg hover:border-royal-700/35 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
        <Image
          src={destination.image}
          alt={`${destination.name} — ${destination.tagline}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
        <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-navy-950/80 px-2.5 py-1 text-[11px] font-medium text-white">
          {destination.region}
        </span>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 sm:left-4 sm:right-4">
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl truncate">
              {destination.name}
            </h3>
            <p className="text-xs text-gold-400 font-medium truncate">
              {destination.idealDuration}
            </p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 transition-transform duration-300 group-hover:bg-gold-500 sm:h-9 sm:w-9">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-charcoal-700 line-clamp-3">
          {destination.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-navy-900/10 pt-3 text-xs font-semibold text-royal-700">
          <span className="truncate">Explore {destination.name}</span>
          <span className="shrink-0 group-hover:translate-x-1 transition-transform">
            &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
