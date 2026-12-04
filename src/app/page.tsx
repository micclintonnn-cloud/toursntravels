import React from "react";
import Link from "next/link";
import { ArrowRight, Waves } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { DestinationCard } from "@/components/DestinationCard";
import { PackageCard } from "@/components/PackageCard";
import { TravelStylesSection } from "@/components/TravelStylesSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { TravelInspirationSection } from "@/components/TravelInspirationSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { RoutePriceCalculator } from "@/components/RoutePriceCalculator";
import { destinations } from "@/data/destinations";
import { tourPackages } from "@/data/packages";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const featuredDestinations = destinations.filter((d) => d.featuredOnHome);
  const beachDestinations = destinations
    .filter((d) => d.isBeachDestination)
    .filter((d) =>
      ["goa", "gokarna", "pondicherry", "lakshadweep"].includes(d.slug)
    );
  const popularPackages = tourPackages.filter((p) => p.featuredOnHome);

  return (
    <>
      <HeroSection />

      {/* Featured Destinations */}
      <section className="bg-ivory-100 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
                Curated Regions Across India
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
                Featured Destinations
              </h2>
              <p className="mt-2 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] text-charcoal-700">
                From Himalayan valleys and desert forts to tropical islands and
                emerald backwaters, discover India&apos;s finest regions.
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-royal-700 hover:text-navy-900 transition-colors shrink-0"
            >
              <span>All destinations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tour Packages */}
      <section className="bg-white py-14 sm:py-20 border-t border-navy-900/10">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
                Handpicked Itineraries
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
                Popular Tour Packages
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-charcoal-500">
                {siteConfig.notices.pricingDisclaimer}
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-royal-700 hover:text-navy-900 transition-colors shrink-0"
            >
              <span>Explore all packages</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {popularPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Beaches & Coastal Escapes */}
      <section className="bg-ivory-200 py-14 sm:py-20 border-t border-navy-900/10">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
                <Waves className="h-4 w-4 shrink-0" />
                <span>Sun, Sand &amp; Turquoise Lagoons</span>
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
                Beaches &amp; Coastal Escapes
              </h2>
              <p className="mt-2 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] text-charcoal-700">
                Unwind along serene Konkan and Malabar shorelines, French-inspired
                coastal boulevards, and pristine coral island lagoons.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/destinations?filter=Beaches"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-royal-700 hover:text-navy-900 transition-colors"
              >
                <span>All beach destinations</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/packages?category=Beach%20Holidays"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-royal-700 transition-colors"
              >
                <span>Beach Packages</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-500" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {beachDestinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      <TravelStylesSection />
      <RoutePriceCalculator />
      <WhyChooseUs />
      <TravelInspirationSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
