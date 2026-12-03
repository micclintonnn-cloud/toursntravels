import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { TravelSearchBar } from "./TravelSearchBar";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* Background Cinematic Photography with clean Deep Navy scrim */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=2000&q=85"
          alt="Serene Himalayan lake and mountain peaks in Kashmir, India"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-navy-950/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-3 pt-12 pb-14 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="max-w-3xl min-w-0">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold-500/50 bg-navy-950/80 px-3 py-1.5 text-[11px] font-medium tracking-wide text-gold-300 sm:text-xs">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-500" />
            <span className="break-words">
              Shubhra Tours &amp; Travels · Your Journey... Our Responsibility...
            </span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(1.75rem,6vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white break-words">
            Discover India. Experience the Extraordinary.
          </h1>

          <p className="mt-4 max-w-2xl text-[clamp(0.9375rem,2.2vw,1.125rem)] leading-relaxed text-ivory-200/95">
            Explore beautiful destinations, thoughtfully planned holidays and
            unforgettable journeys.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/packages"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 shadow-sm hover:bg-gold-400 transition-colors sm:w-auto"
            >
              <span>Browse Curated Tours</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="/plan-your-trip"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors sm:w-auto"
            >
              <span>Customize My Itinerary</span>
            </Link>
          </div>
        </div>

        {/* Integrated Travel Search Interface */}
        <div className="mt-10 lg:mt-12">
          <TravelSearchBar />
        </div>
      </div>
    </section>
  );
}
