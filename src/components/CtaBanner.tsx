import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-14 text-white sm:py-20">
      <div className="relative mx-auto max-w-5xl px-3 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-500">
          Shubhra Tours &amp; Travels
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.75rem,5vw,3rem)] font-bold tracking-tight text-white">
          Your Next Journey Starts Here.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] leading-relaxed text-ivory-200/90">
          Share your preferred dates, destinations, and travel style. Our specialists
          will craft a clear, well-paced itinerary tailored around your comfort.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/plan-your-trip"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3 text-sm font-bold text-navy-950 shadow-sm hover:bg-gold-400 transition-colors sm:w-auto"
          >
            <span>Plan Your Trip</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors sm:w-auto"
          >
            <PhoneCall className="h-4 w-4 shrink-0 text-gold-500" />
            <span>Contact Our Team</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
