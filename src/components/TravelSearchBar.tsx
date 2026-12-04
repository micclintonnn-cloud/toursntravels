"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { MapPin, PlaneTakeoff, Calendar, Users, Search, Route } from "lucide-react";
import { destinations } from "@/data/destinations";
import { formatInr } from "@/data/packages";
import {
  RATE_PER_KM_INR,
  sourceCities,
  estimateRouteFare,
} from "@/data/distances";

interface TravelSearchBarProps {
  initialDestination?: string;
  initialDeparture?: string;
  initialDate?: string;
  initialTravellers?: string;
}

export function TravelSearchBar({
  initialDestination = "",
  initialDeparture = "Mumbai",
  initialDate = "",
  initialTravellers = "2 Travellers",
}: TravelSearchBarProps) {
  const router = useRouter();
  const [destination, setDestination] = useState(initialDestination);
  const [departure, setDeparture] = useState(initialDeparture);
  const [travelDate, setTravelDate] = useState(initialDate);
  const [travellers, setTravellers] = useState(initialTravellers);

  const routeEstimate = useMemo(
    () => (destination ? estimateRouteFare(departure, destination) : null),
    [departure, destination]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (departure) params.set("departure", departure);
    if (travelDate) params.set("date", travelDate);
    if (travellers) params.set("travellers", travellers);
    router.push(`/packages?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search Tour Packages"
      className="w-full max-w-full rounded-2xl bg-white p-2.5 shadow-xl ring-1 ring-navy-900/15 sm:p-4"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-2">
        {/* Destination */}
        <div className="lg:col-span-3 flex min-w-0 items-center gap-2.5 rounded-xl px-2.5 py-2 hover:bg-ivory-200/70 transition-colors sm:px-3 sm:py-2.5">
          <MapPin className="h-5 w-5 shrink-0 text-royal-700" />
          <div className="min-w-0 flex-1">
            <label
              htmlFor="search-destination"
              className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
            >
              Destination
            </label>
            <select
              id="search-destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="mt-0.5 min-h-[36px] w-full min-w-0 max-w-full bg-transparent text-sm font-semibold text-navy-900 focus:outline-none"
            >
              <option value="">All Destinations</option>
              {destinations.map((dest) => (
                <option key={dest.slug} value={dest.slug}>
                  {dest.name} ({dest.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Departure / Source City */}
        <div className="lg:col-span-3 flex min-w-0 items-center gap-2.5 rounded-xl px-2.5 py-2 hover:bg-ivory-200/70 transition-colors sm:px-3 sm:py-2.5 lg:border-l lg:border-navy-900/10">
          <PlaneTakeoff className="h-5 w-5 shrink-0 text-royal-700" />
          <div className="min-w-0 flex-1">
            <label
              htmlFor="search-departure"
              className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
            >
              Source City
            </label>
            <select
              id="search-departure"
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
              className="mt-0.5 min-h-[36px] w-full min-w-0 max-w-full bg-transparent text-sm font-semibold text-navy-900 focus:outline-none"
            >
              {sourceCities.map((city) => (
                <option key={city.name} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Travel Date */}
        <div className="lg:col-span-2 flex min-w-0 items-center gap-2.5 rounded-xl px-2.5 py-2 hover:bg-ivory-200/70 transition-colors sm:px-3 sm:py-2.5 lg:border-l lg:border-navy-900/10">
          <Calendar className="h-5 w-5 shrink-0 text-royal-700" />
          <div className="min-w-0 flex-1">
            <label
              htmlFor="search-date"
              className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
            >
              Travel Date
            </label>
            <input
              id="search-date"
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="mt-0.5 min-h-[36px] w-full min-w-0 max-w-full bg-transparent text-sm font-semibold text-navy-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Travellers */}
        <div className="lg:col-span-2 flex min-w-0 items-center gap-2.5 rounded-xl px-2.5 py-2 hover:bg-ivory-200/70 transition-colors sm:px-3 sm:py-2.5 lg:border-l lg:border-navy-900/10">
          <Users className="h-5 w-5 shrink-0 text-royal-700" />
          <div className="min-w-0 flex-1">
            <label
              htmlFor="search-travellers"
              className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"
            >
              Travellers
            </label>
            <select
              id="search-travellers"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              className="mt-0.5 min-h-[36px] w-full min-w-0 max-w-full bg-transparent text-sm font-semibold text-navy-900 focus:outline-none"
            >
              <option value="1 Traveller">1 Traveller</option>
              <option value="2 Travellers">2 Travellers</option>
              <option value="3–4 Travellers">3–4 Travellers</option>
              <option value="5–8 Travellers">5–8 Travellers</option>
              <option value="Group (9+)">Group (9+)</option>
            </select>
          </div>
        </div>

        {/* CTA */}
        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-royal-700 transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4 shrink-0 text-gold-500" />
            <span className="truncate">Explore Packages</span>
          </button>
        </div>
      </div>

      {/* Live Source-to-Destination ₹11/km Fare Strip */}
      {routeEstimate && routeEstimate.roadReachable && routeEstimate.oneWayKm !== null && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-navy-900/10 pt-2.5 text-xs text-charcoal-700">
          <div className="flex items-center gap-2 min-w-0">
            <Route className="h-4 w-4 shrink-0 text-royal-700" />
            <span className="break-words">
              Estimated road distance ({routeEstimate.sourceCity} &rarr;{" "}
              {destinations.find((d) => d.slug === routeEstimate.destinationSlug)?.name}):{" "}
              <strong className="text-navy-900">~{routeEstimate.oneWayKm} km</strong>{" "}
              one-way
            </span>
          </div>
          <span className="font-semibold text-navy-900">
            &#8377;{RATE_PER_KM_INR}/km: {formatInr(routeEstimate.oneWayPriceInr!)} one-way ·{" "}
            {formatInr(routeEstimate.roundTripPriceInr!)} round-trip
          </span>
        </div>
      )}
    </form>
  );
}
