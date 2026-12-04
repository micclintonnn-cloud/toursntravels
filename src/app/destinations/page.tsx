import React, { Suspense } from "react";
import type { Metadata } from "next";
import { DestinationsExplorer } from "@/components/DestinationsExplorer";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore curated Indian, beach, island, and international travel destinations with Shubhra Tours & Travels.",
};

export default function DestinationsPage() {
  return (
    <>
      <section className="bg-navy-900 py-12 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Destination Directory
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.75rem,5vw,3.25rem)] font-bold">
            Explore Destinations
          </h1>
          <p className="mt-3 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] leading-relaxed text-ivory-200/85">
            From snow-crowned Himalayan passes and desert palaces to sunlit
            beaches, coral lagoons, and international cityscapes.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-3 py-16 text-sm text-charcoal-500 sm:px-6 lg:px-8">
            Loading destinations...
          </div>
        }
      >
        <DestinationsExplorer />
      </Suspense>
      <CtaBanner />
    </>
  );
}
