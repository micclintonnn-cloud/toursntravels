"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, MessageCircle, Route } from "lucide-react";
import { destinations } from "@/data/destinations";
import { formatInr } from "@/data/packages";
import {
  RATE_PER_KM_INR,
  sourceCities,
  estimateRouteFare,
} from "@/data/distances";
import { getWhatsAppUrl } from "@/config/site";
import { useSiteConfig } from "./SiteConfigContext";

export function RoutePriceCalculator() {
  const siteConfig = useSiteConfig();
  const [sourceCity, setSourceCity] = useState("Pune");
  const [destinationSlug, setDestinationSlug] = useState("goa");
  const [tripType, setTripType] = useState<"round-trip" | "one-way">("round-trip");
  const [customKm, setCustomKm] = useState<string>("");

  const estimate = useMemo(
    () => estimateRouteFare(sourceCity, destinationSlug),
    [sourceCity, destinationSlug]
  );

  const selectedDest = destinations.find((d) => d.slug === destinationSlug);
  const parsedCustomKm = Number(customKm);
  const hasCustomKm = customKm.trim() !== "" && !Number.isNaN(parsedCustomKm) && parsedCustomKm > 0;

  const baseOneWayKm = hasCustomKm
    ? Math.round(parsedCustomKm)
    : estimate?.oneWayKm ?? null;

  const billableKm =
    baseOneWayKm !== null
      ? tripType === "round-trip"
        ? baseOneWayKm * 2
        : baseOneWayKm
      : null;

  const totalFare = billableKm !== null ? billableKm * RATE_PER_KM_INR : null;

  const whatsappMessage = totalFare
    ? `Hello Shubhra Tours & Travels, I checked the route fare from ${sourceCity} to ${selectedDest?.name || destinationSlug} (${tripType}, ~${billableKm} km @ ₹${RATE_PER_KM_INR}/km = ${formatInr(totalFare)}). Please confirm availability.`
    : `Hello Shubhra Tours & Travels, I would like a travel quote from ${sourceCity} to ${selectedDest?.name || destinationSlug}.`;

  const bookingQuery = new URLSearchParams({
    source: sourceCity,
    destination: destinationSlug,
    tripType,
    ...(billableKm ? { km: String(billableKm) } : {}),
  }).toString();

  return (
    <section
      id="fare-calculator"
      className="bg-white py-14 sm:py-20 border-t border-navy-900/10"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
                <Calculator className="h-4 w-4 shrink-0" />
                <span>Transparent Per-Kilometre Pricing</span>
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
                Route Fare Calculator (&#8377;{RATE_PER_KM_INR}/km)
              </h2>
              <p className="mt-2 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] text-charcoal-700">
                Calculate an instant road travel estimate from your source city to
                your destination at a flat &#8377;{RATE_PER_KM_INR} per kilometre
                rate, or enter your own distance in km.
              </p>
            </div>

            <div className="rounded-2xl border border-navy-900/12 bg-ivory-100 p-4 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="calc-source"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
                  >
                    Source City
                  </label>
                  <select
                    id="calc-source"
                    value={sourceCity}
                    onChange={(e) => setSourceCity(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy-900 focus:border-royal-600 focus:outline-none"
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
                    htmlFor="calc-destination"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
                  >
                    Destination
                  </label>
                  <select
                    id="calc-destination"
                    value={destinationSlug}
                    onChange={(e) => setDestinationSlug(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy-900 focus:border-royal-600 focus:outline-none"
                  >
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name} ({d.category})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    Trip Type
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setTripType("round-trip")}
                      className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        tripType === "round-trip"
                          ? "border-gold-500 bg-navy-900 text-white"
                          : "border-navy-900/15 bg-white text-navy-900 hover:bg-ivory-200"
                      }`}
                    >
                      Round Trip (2&times;)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTripType("one-way")}
                      className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        tripType === "one-way"
                          ? "border-gold-500 bg-navy-900 text-white"
                          : "border-navy-900/15 bg-white text-navy-900 hover:bg-ivory-200"
                      }`}
                    >
                      One Way
                    </button>
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="calc-custom-km"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
                  >
                    Custom One-Way km (Optional)
                  </label>
                  <input
                    id="calc-custom-km"
                    type="number"
                    min={1}
                    max={10000}
                    value={customKm}
                    onChange={(e) => setCustomKm(e.target.value)}
                    placeholder={
                      estimate?.oneWayKm
                        ? `Auto: ~${estimate.oneWayKm} km`
                        : "Enter km (e.g. 120)"
                    }
                    className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live Fare Breakdown Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-lg sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-4">
                <div className="flex items-center gap-2 min-w-0">
                  <Route className="h-5 w-5 shrink-0 text-gold-500" />
                  <span className="font-display text-xl font-bold truncate">
                    {sourceCity} &rarr; {selectedDest?.name}
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-navy-950">
                  &#8377;{RATE_PER_KM_INR}/km
                </span>
              </div>

              {totalFare !== null && billableKm !== null ? (
                <div className="space-y-3">
                  <div className="flex justify-between gap-3 text-sm text-ivory-200/85">
                    <span>Estimated One-Way Distance</span>
                    <span className="font-semibold text-white">~{baseOneWayKm} km</span>
                  </div>
                  <div className="flex justify-between gap-3 text-sm text-ivory-200/85">
                    <span>
                      Billable Distance ({tripType === "round-trip" ? "Round Trip" : "One Way"})
                    </span>
                    <span className="font-semibold text-white">~{billableKm} km</span>
                  </div>
                  <div className="flex justify-between gap-3 text-sm text-ivory-200/85">
                    <span>Rate per Kilometre</span>
                    <span className="font-semibold text-white">&#8377;{RATE_PER_KM_INR} / km</span>
                  </div>

                  <div className="border-t border-white/15 pt-4">
                    <span className="block text-xs uppercase tracking-wider text-gold-400 font-semibold">
                      Estimated Road Fare
                    </span>
                    <p className="mt-1 font-sans text-3xl font-extrabold text-white sm:text-4xl">
                      {formatInr(totalFare)}
                    </p>
                    <p className="mt-1.5 text-xs text-ivory-200/75">
                      Calculated as {billableKm} km &times; &#8377;{RATE_PER_KM_INR}/km.
                      Toll, state permit &amp; parking billed as actuals.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-white/15 bg-navy-950/60 p-4 text-sm leading-relaxed text-ivory-200/90">
                  {estimate?.note ||
                    "Enter a custom one-way distance in km above to calculate road transfer fare at ₹11/km."}
                </div>
              )}

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <Link
                  href={`/booking?${bookingQuery}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
                >
                  <span>Book This Route</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <a
                  href={getWhatsAppUrl(whatsappMessage, siteConfig.contact.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/30 px-4 py-3 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold-500" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
