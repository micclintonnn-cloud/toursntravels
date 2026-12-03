import React from "react";
import {
  SlidersHorizontal,
  Headphones,
  Map,
  BadgeIndianRupee,
  HeartHandshake,
  CarFront,
} from "lucide-react";

const pillars = [
  {
    title: "Personalized Travel Planning",
    description:
      "Every itinerary is shaped around your pace, family preferences, hotel tier, and departure city rather than rigid templates.",
    icon: SlidersHorizontal,
  },
  {
    title: "Reliable Travel Assistance",
    description:
      "Dedicated point-of-contact support before departure and throughout your trip for transfers, check-ins, and local coordination.",
    icon: Headphones,
  },
  {
    title: "Carefully Planned Itineraries",
    description:
      "Balanced drive times, thoughtful sightseeing order, and proper acclimatization in mountain regions so you never feel rushed.",
    icon: Map,
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear day-by-day inclusions, hotel categories, and exclusions shared upfront with no hidden last-minute surprises.",
    icon: BadgeIndianRupee,
  },
  {
    title: "Customer-First Service",
    description:
      "Honest recommendations on best seasons, route feasibility, and stays—always prioritizing your comfort and safety.",
    icon: HeartHandshake,
  },
  {
    title: "Comfortable Travel Arrangements",
    description:
      "Vetted hotels, clean air-conditioned vehicles, and experienced regional drivers who know local roads and customs.",
    icon: CarFront,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-14 sm:py-20 border-y border-navy-900/10">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="max-w-2xl min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
            The Shubhra Promise
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
            Why Travel with Shubhra Tours &amp; Travels
          </h2>
          <p className="mt-3 text-[clamp(0.875rem,2vw,1rem)] text-charcoal-700">
            Your Journey... Our Responsibility... Every detail is handled with
            care so you can focus on the experience.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="min-w-0 rounded-2xl border border-navy-900/12 bg-ivory-100 p-5 hover:border-royal-700/35 hover:shadow-md transition-all sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-500">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-navy-900 break-words">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
