"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "./DestinationCard";

const regionFilters = [
  "All",
  "Beaches",
  "North India",
  "South India",
  "West India",
  "Northeast India",
  "Islands",
  "International",
] as const;

export function DestinationsExplorer() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get("filter") || "All";
  const [selectedRegion, setSelectedRegion] = useState<string>(initialFilter);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return destinations.filter((dest) => {
      const matchesRegion =
        selectedRegion === "All"
          ? true
          : selectedRegion === "Beaches"
            ? Boolean(dest.isBeachDestination)
            : dest.region === selectedRegion;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.tagline.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q);
      return matchesRegion && matchesSearch;
    });
  }, [selectedRegion, searchQuery]);

  return (
    <section className="bg-ivory-100 py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {regionFilters.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`min-h-[40px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:px-4 ${
                  selectedRegion === region
                    ? "bg-navy-900 text-white ring-2 ring-gold-500"
                    : "bg-white text-charcoal-700 border border-navy-900/12 hover:bg-ivory-200"
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search destination..."
            aria-label="Search destinations"
            className="min-h-[44px] w-full min-w-0 rounded-full border border-navy-900/15 bg-white px-4 py-2 text-sm text-navy-900 focus:border-royal-600 focus:outline-none md:w-64"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((dest) => (
            <DestinationCard key={dest.slug} destination={dest} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-navy-900/12 bg-white p-6 text-center sm:p-10">
            <p className="text-base font-semibold text-navy-900">
              No destinations match your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedRegion("All");
                setSearchQuery("");
              }}
              className="mt-4 min-h-[44px] rounded-full bg-navy-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-royal-700 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
