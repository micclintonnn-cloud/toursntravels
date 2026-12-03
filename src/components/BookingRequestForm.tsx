"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck, Info, ArrowRight } from "lucide-react";
import { tourPackages, formatInr } from "@/data/packages";
import { siteConfig } from "@/config/site";

export function BookingRequestForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("package") || tourPackages[0].slug;

  const [packageSlug, setPackageSlug] = useState(initialSlug);
  const [departureCity, setDepartureCity] = useState("Mumbai");
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomTier, setRoomTier] = useState<
    "Standard 3-Star" | "Deluxe 4-Star" | "Luxury 5-Star"
  >("Deluxe 4-Star");
  const [leadName, setLeadName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const selectedPkg =
    tourPackages.find((p) => p.slug === packageSlug) || tourPackages[0];

  const tierMultiplier =
    roomTier === "Standard 3-Star" ? 0.9 : roomTier === "Luxury 5-Star" ? 1.35 : 1;

  const estimatedTotal = Math.round(
    selectedPkg.startingPriceInr * tierMultiplier * (adults + children * 0.7)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!leadName.trim() || leadName.trim().length < 2) {
      setError("Please enter the lead traveller's full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!travelDate) {
      setError("Please select your preferred travel start date.");
      return;
    }
    if (!agreed) {
      setError("Please acknowledge the booking request terms before submitting.");
      return;
    }

    const refId = `STT-${Math.floor(100000 + Math.random() * 900000)}`;
    const query = new URLSearchParams({
      ref: refId,
      pkg: selectedPkg.title,
      name: leadName.trim(),
      date: travelDate,
      travellers: `${adults} Adult(s)${children > 0 ? `, ${children} Child(ren)` : ""}`,
      tier: roomTier,
      estimate: String(estimatedTotal),
    });
    router.push(`/booking/confirmation?${query.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="min-w-0 lg:col-span-8 space-y-6">
        <div className="rounded-2xl border border-navy-900/12 bg-white p-4 shadow-sm space-y-5 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-navy-900">
            1. Trip &amp; Package Selection
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0 sm:col-span-2">
              <label
                htmlFor="booking-package"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Selected Tour Package
              </label>
              <select
                id="booking-package"
                value={packageSlug}
                onChange={(e) => setPackageSlug(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              >
                {tourPackages.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title} ({p.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="booking-date"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Preferred Start Date *
              </label>
              <input
                id="booking-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="booking-city"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Departure City
              </label>
              <input
                id="booking-city"
                type="text"
                value={departureCity}
                onChange={(e) => setDepartureCity(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="booking-adults"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Adults (12+ yrs)
              </label>
              <input
                id="booking-adults"
                type="number"
                min={1}
                max={30}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="booking-children"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Children (2–11 yrs)
              </label>
              <input
                id="booking-children"
                type="number"
                min={0}
                max={20}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>

            <div className="min-w-0 sm:col-span-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                Preferred Hotel Category
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {(
                  ["Standard 3-Star", "Deluxe 4-Star", "Luxury 5-Star"] as const
                ).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setRoomTier(tier)}
                    className={`min-h-[44px] rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                      roomTier === tier
                        ? "border-gold-500 bg-navy-900 text-white ring-1 ring-gold-500"
                        : "border-navy-900/15 bg-ivory-100 text-navy-900 hover:bg-ivory-200"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-navy-900/12 bg-white p-4 shadow-sm space-y-5 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-navy-900">
            2. Lead Traveller Details
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0 sm:col-span-2">
              <label
                htmlFor="lead-name"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Full Name (as on Govt ID) *
              </label>
              <input
                id="lead-name"
                type="text"
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder="Enter full name"
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="lead-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Mobile Number *
              </label>
              <input
                id="lead-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="lead-email"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Email Address *
              </label>
              <input
                id="lead-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>

            <div className="min-w-0 sm:col-span-2">
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Special Requests (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Room bedding preference, vegetarian/Jain meals, senior citizen assistance..."
                className="mt-1.5 w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 text-xs leading-relaxed text-charcoal-700 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-navy-900/30 text-royal-700"
            />
            <span>
              I understand this is a booking availability request. No online
              payment is charged now, and final confirmation is subject to hotel
              and transport availability.
            </span>
          </label>

          {error && (
            <p className="rounded-xl border border-gold-500/40 bg-gold-100 px-4 py-2.5 text-xs font-semibold text-navy-900">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* Right Summary Panel */}
      <aside className="min-w-0 lg:col-span-4">
        <div className="lg:sticky lg:top-24 rounded-2xl border border-navy-900/15 bg-white p-5 shadow-md space-y-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-royal-700">
              Booking Request Summary
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-navy-900 break-words">
              {selectedPkg.title}
            </h3>
            <p className="mt-1 text-xs text-charcoal-500">
              {selectedPkg.duration} · {roomTier}
            </p>
          </div>

          <div className="space-y-2 border-y border-navy-900/10 py-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-charcoal-600">Travellers</span>
              <span className="font-semibold text-navy-900">
                {adults} Adult(s){children > 0 ? `, ${children} Child(ren)` : ""}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-charcoal-600">Illustrative Estimate</span>
              <span className="text-xl font-bold text-navy-900">
                {formatInr(estimatedTotal)}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-ivory-200 p-3.5 text-xs leading-relaxed text-charcoal-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />
            <span>{siteConfig.notices.bookingDisclaimer}</span>
          </div>

          <button
            type="submit"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-sm hover:bg-gold-400 transition-colors cursor-pointer"
          >
            <span>Submit Booking Request</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>

          <div className="flex items-center justify-center gap-2 text-xs text-charcoal-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-royal-700" />
            <span>No advance payment required to enquire</span>
          </div>
        </div>
      </aside>
    </form>
  );
}
