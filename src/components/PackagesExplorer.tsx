"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, RotateCcw, Route } from "lucide-react";
import { tourPackages, travelStyles, formatInr } from "@/data/packages";
import { destinations } from "@/data/destinations";
import {
  RATE_PER_KM_INR,
  sourceCities,
  estimateRouteFare,
} from "@/data/distances";
import { PackageCard } from "./PackageCard";
import { siteConfig } from "@/config/site";

export function PackagesExplorer() {
  const searchParams = useSearchParams();
  const initialRegion = searchParams.get("region") || "All";
  const initialDest = searchParams.get("destination") || "";
  const initialCategory = searchParams.get("category") || "All";
  const initialGroup = searchParams.get("group") === "true";
  const initialDeparture = searchParams.get("departure") || "Mumbai";

  const [regionFilter, setRegionFilter] = useState(initialRegion);
  const [destinationSlug, setDestinationSlug] = useState(initialDest);
  const [sourceCity, setSourceCity] = useState(initialDeparture);
  const [category, setCategory] = useState(initialCategory);
  const [groupOnly, setGroupOnly] = useState(initialGroup);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "duration"
  >("featured");

  const routeEstimate = useMemo(
    () => (destinationSlug ? estimateRouteFare(sourceCity, destinationSlug) : null),
    [sourceCity, destinationSlug]
  );

  const filtered = useMemo(() => {
    const list = tourPackages.filter((pkg) => {
      if (regionFilter !== "All") {
        const dest = destinations.find((d) => d.slug === pkg.destinationSlug);
        if (!dest || dest.region !== regionFilter) return false;
      }
      if (destinationSlug && pkg.destinationSlug !== destinationSlug) return false;
      if (category !== "All" && pkg.category !== category) return false;
      if (groupOnly && !pkg.isGroupTour) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.startingPriceInr - b.startingPriceInr);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.startingPriceInr - a.startingPriceInr);
    }
    if (sortBy === "duration") {
      return [...list].sort((a, b) => a.days - b.days);
    }
    return list;
  }, [regionFilter, destinationSlug, category, groupOnly, sortBy]);

  const resetFilters = () => {
    setRegionFilter("All");
    setDestinationSlug("");
    setSourceCity("Mumbai");
    setCategory("All");
    setGroupOnly(false);
    setSortBy("featured");
  };

  return (
    <section className="bg-ivory-100 py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Filter Controls */}
        <div className="rounded-2xl border border-navy-900/12 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-900/10 pb-3.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-royal-700" />
              <span>Filter Packages &amp; Route Estimate</span>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-royal-700 hover:text-navy-900 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" />
              <span>Reset all</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
            <div className="min-w-0">
              <label
                htmlFor="filter-source"
                className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
              >
                Source City
              </label>
              <select
                id="filter-source"
                value={sourceCity}
                onChange={(e) => setSourceCity(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3 py-2 text-sm font-medium text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none"
              >
                {sourceCities.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="filter-dest"
                className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
              >
                Destination
              </label>
              <select
                id="filter-dest"
                value={destinationSlug}
                onChange={(e) => setDestinationSlug(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3 py-2 text-sm font-medium text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none"
              >
                <option value="">All Destinations</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="filter-region"
                className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
              >
                Region
              </label>
              <select
                id="filter-region"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3 py-2 text-sm font-medium text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none"
              >
                <option value="All">All Regions</option>
                <option value="North India">North India</option>
                <option value="South India">South India</option>
                <option value="West India">West India</option>
                <option value="Northeast India">Northeast India</option>
                <option value="Islands">Islands</option>
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="filter-style"
                className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
              >
                Travel Style
              </label>
              <select
                id="filter-style"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3 py-2 text-sm font-medium text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none"
              >
                <option value="All">All Travel Styles</option>
                {travelStyles.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="filter-sort"
                className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as
                      | "featured"
                      | "price-asc"
                      | "price-desc"
                      | "duration"
                  )
                }
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3 py-2 text-sm font-medium text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration">Duration: Shortest First</option>
              </select>
            </div>

            <div className="flex items-end">
              <label className="flex min-h-[44px] w-full cursor-pointer items-center gap-2.5 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2 text-sm font-medium text-navy-900 hover:bg-ivory-200 transition-colors">
                <input
                  type="checkbox"
                  checked={groupOnly}
                  onChange={(e) => setGroupOnly(e.target.checked)}
                  className="h-4 w-4 shrink-0 rounded border-navy-900/30 text-royal-700 focus:ring-royal-600"
                />
                <span>Group Only</span>
              </label>
            </div>
          </div>

          {routeEstimate && routeEstimate.roadReachable && routeEstimate.oneWayKm !== null && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy-900/10 bg-ivory-200 px-4 py-3 text-xs text-charcoal-700">
              <span className="inline-flex items-center gap-2 font-medium">
                <Route className="h-4 w-4 shrink-0 text-royal-700" />
                <span>
                  Road estimate ({routeEstimate.sourceCity} &rarr;{" "}
                  {destinations.find((d) => d.slug === routeEstimate.destinationSlug)?.name}):
                  ~{routeEstimate.oneWayKm} km one-way / ~{routeEstimate.roundTripKm} km round-trip
                </span>
              </span>
              <span className="font-bold text-navy-900">
                &#8377;{RATE_PER_KM_INR}/km: {formatInr(routeEstimate.oneWayPriceInr!)} one-way ·{" "}
                {formatInr(routeEstimate.roundTripPriceInr!)} round-trip
              </span>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-charcoal-700">
            Showing <span className="font-bold text-navy-900">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "package" : "packages"}
          </p>
          <p className="text-xs text-charcoal-500">
            {siteConfig.notices.pricingDisclaimer}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-navy-900/12 bg-white p-6 text-center sm:p-10">
            <h3 className="font-display text-2xl font-bold text-navy-900">
              No matching packages found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-charcoal-700">
              Try clearing a filter, or request a custom itinerary built around your
              exact dates and destination.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 min-h-[44px] rounded-full bg-navy-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-royal-700 cursor-pointer"
            >
              Show All Packages
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
