import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { CtaBanner } from "@/components/CtaBanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.brandName} — ${siteConfig.tagline}`,
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-900 py-12 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Our Philosophy
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.75rem,5vw,3.25rem)] font-bold break-words">
            About {siteConfig.brandName}
          </h1>
          <p className="mt-3 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] text-ivory-200/85">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-900 shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80"
                  alt="Heritage architecture in India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
                Thoughtful Travel Planning
              </p>
              <h2 className="font-display text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-navy-900">
                Designed Around Clarity, Comfort &amp; Care
              </h2>
              <p className="text-sm leading-relaxed text-charcoal-700 sm:text-base">
                At {siteConfig.brandName}, we believe a memorable holiday begins
                long before you board your flight or step into a mountain cab. It
                begins with honest advice, realistic pacing, and someone taking
                genuine responsibility for every detail.
              </p>
              <p className="text-sm leading-relaxed text-charcoal-700 sm:text-base">
                Whether you are planning a multi-generation family holiday in
                Kashmir, a quiet backwater retreat in Kerala, a high-altitude
                Ladakh expedition, or a curated group departure, we build
                itineraries with transparent inclusions and dependable ground
                support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CtaBanner />
    </>
  );
}
