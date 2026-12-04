"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, Send, Route } from "lucide-react";
import { destinations } from "@/data/destinations";
import { tourPackages, travelStyles, formatInr } from "@/data/packages";
import {
  RATE_PER_KM_INR,
  sourceCities,
  estimateRouteFare,
} from "@/data/distances";
import { getWhatsAppUrl } from "@/config/site";
import { useSiteConfig } from "./SiteConfigContext";

interface EnquiryFormProps {
  defaultPackageSlug?: string;
  defaultDestinationSlug?: string;
  mode?: "plan" | "contact";
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function EnquiryForm({
  defaultPackageSlug = "",
  defaultDestinationSlug = "",
  mode = "plan",
}: EnquiryFormProps) {
  const siteConfig = useSiteConfig();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState(defaultDestinationSlug);
  const [selectedPackage, setSelectedPackage] = useState(defaultPackageSlug);
  const [travelStyle, setTravelStyle] = useState("Family Holidays");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [departureCity, setDepartureCity] = useState("Mumbai");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (mode === "contact" && (!message.trim() || message.trim().length < 8)) {
      nextErrors.message = "Please share a brief note about your enquiry.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const matchedDest = destinations.find((d) => d.slug === destination);
  const routeEstimate =
    mode === "plan" && destination
      ? estimateRouteFare(departureCity, destination)
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    const matchedPkg = tourPackages.find((p) => p.slug === selectedPackage);

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: mode,
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          departureCity: departureCity.trim(),
          destination: matchedDest?.name || destination,
          packageTitle: matchedPkg?.title || (selectedPackage || "Custom Itinerary"),
          travelStyle: mode === "plan" ? travelStyle : "",
          travelDate,
          travellers: mode === "plan" ? travellers : "",
          distanceKm: routeEstimate?.roundTripKm ?? "",
          tripType: routeEstimate?.roadReachable ? "round-trip" : "",
          ratePerKm: routeEstimate?.roadReachable ? RATE_PER_KM_INR : "",
          estimatedTotal: routeEstimate?.roundTripPriceInr ?? "",
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitError(
          data.error || "Unable to submit your enquiry right now. Please try WhatsApp."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while submitting your enquiry. Please try again or use WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Hello Shubhra Tours & Travels, I would like to enquire about a trip.\nName: ${fullName || "Traveller"}\nDestination: ${destination || "Open to suggestions"}\nPackage: ${selectedPackage || "Custom Itinerary"}\nTravel Date: ${travelDate || "Flexible"}\nTravellers: ${travellers}\nDeparture City: ${departureCity}`;

  if (submitted) {
    return (
      <div className="rounded-2xl border border-royal-700/25 bg-white p-6 shadow-sm text-center sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ivory-200 text-royal-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">
          Enquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal-700">
          Thank you, <span className="font-semibold text-navy-900">{fullName}</span>.
          Your travel enquiry has been recorded. Our travel planner will review your
          preferences and reach out with a tailored itinerary and quote.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={getWhatsAppUrl(whatsappSummary, siteConfig.contact.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-royal-700 transition-colors sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-gold-500" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="min-h-[44px] w-full rounded-full border border-navy-900/20 px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-ivory-200 transition-colors cursor-pointer sm:w-auto"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-navy-900/12 bg-white p-4 shadow-sm sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="min-w-0">
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Ananya Sharma"
            className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-gold-600">{errors.fullName}</p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
          >
            Mobile / WhatsApp Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-gold-600">{errors.phone}</p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
          >
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-gold-600">{errors.email}</p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor="enquiry-departure"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
          >
            Source / Departure City
          </label>
          <input
            id="enquiry-departure"
            type="text"
            list="enquiry-source-cities"
            value={departureCity}
            onChange={(e) => setDepartureCity(e.target.value)}
            placeholder="e.g. Mumbai / Pune / Beed"
            className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
          />
          <datalist id="enquiry-source-cities">
            {sourceCities.map((c) => (
              <option key={c.name} value={c.name} />
            ))}
          </datalist>
        </div>

        {mode === "plan" && (
          <>
            <div className="min-w-0">
              <label
                htmlFor="enquiry-destination"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Preferred Destination
              </label>
              <select
                id="enquiry-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              >
                <option value="">Open to recommendations</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} ({d.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="enquiry-package"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Interested Package (Optional)
              </label>
              <select
                id="enquiry-package"
                value={selectedPackage}
                onChange={(e) => setSelectedPackage(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              >
                <option value="">Custom Itinerary</option>
                {tourPackages.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="enquiry-style"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
              >
                Travel Style
              </label>
              <select
                id="enquiry-style"
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
              >
                {travelStyles.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 min-w-0">
              <div className="min-w-0">
                <label
                  htmlFor="enquiry-date"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
                >
                  Travel Date
                </label>
                <input
                  id="enquiry-date"
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none"
                />
              </div>
              <div className="min-w-0">
                <label
                  htmlFor="enquiry-travellers"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
                >
                  Travellers
                </label>
                <input
                  id="enquiry-travellers"
                  type="number"
                  min={1}
                  max={60}
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </>
        )}

        <div className="sm:col-span-2 min-w-0">
          <label
            htmlFor="enquiry-message"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700"
          >
            {mode === "contact" ? "Your Message *" : "Special Preferences / Notes"}
          </label>
          <textarea
            id="enquiry-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              mode === "contact"
                ? "Tell us how our team can assist you..."
                : "Share hotel category preferences, dietary needs, senior-friendly pacing, or occasion details..."
            }
            className="mt-1.5 w-full min-w-0 rounded-xl border border-navy-900/15 bg-ivory-100 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-600 focus:bg-white focus:outline-none sm:px-4"
          />
          {errors.message && (
            <p className="mt-1 text-xs font-medium text-gold-600">{errors.message}</p>
          )}
        </div>
      </div>

      {routeEstimate && routeEstimate.roadReachable && routeEstimate.roundTripKm !== null && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy-900/12 bg-ivory-200 px-4 py-3 text-xs text-charcoal-700">
          <span className="inline-flex items-center gap-2 font-medium">
            <Route className="h-4 w-4 shrink-0 text-royal-700" />
            <span>
              Estimated road distance ({routeEstimate.sourceCity} &rarr;{" "}
              {matchedDest?.name}): ~{routeEstimate.oneWayKm} km one-way / ~
              {routeEstimate.roundTripKm} km round-trip
            </span>
          </span>
          <span className="font-bold text-navy-900">
            &#8377;{RATE_PER_KM_INR}/km: {formatInr(routeEstimate.oneWayPriceInr!)} one-way ·{" "}
            {formatInr(routeEstimate.roundTripPriceInr!)} round-trip
          </span>
        </div>
      )}

      {submitError && (
        <p className="mt-4 rounded-xl border border-gold-500/40 bg-gold-100 px-4 py-2.5 text-xs font-semibold text-navy-900">
          {submitError}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-royal-700 disabled:opacity-60 transition-colors cursor-pointer sm:w-auto"
        >
          <Send className="h-4 w-4 shrink-0 text-gold-500" />
          <span>
            {submitting
              ? "Submitting..."
              : mode === "contact"
                ? "Send Message"
                : "Request Custom Quote"}
          </span>
        </button>

        <a
          href={getWhatsAppUrl(whatsappSummary, siteConfig.contact.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-navy-900/20 px-5 py-3 text-xs font-semibold text-navy-900 hover:bg-ivory-200 transition-colors sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-royal-700" />
          <span>Enquire via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
