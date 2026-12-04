import React from "react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Plan Your Trip",
  description:
    "Request a personalized Indian holiday or beach getaway itinerary from Shubhra Tours & Travels.",
};

export default async function PlanYourTripPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; destination?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className="bg-navy-900 py-12 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Custom Holiday Planner
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.75rem,5vw,3.25rem)] font-bold">
            Plan Your Trip
          </h1>
          <p className="mt-3 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] leading-relaxed text-ivory-200/85">
            Tell us where you wish to travel, your preferred dates, and group size.
            We will prepare a transparent day-by-day proposal.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-3 sm:px-6 lg:px-8">
          <EnquiryForm
            mode="plan"
            defaultPackageSlug={params.package || ""}
            defaultDestinationSlug={params.destination || ""}
          />
        </div>
      </section>
    </>
  );
}
