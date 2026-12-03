import React from "react";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/site";

export function TestimonialsSection() {
  return (
    <section className="bg-ivory-100 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
              Traveller Stories
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
              Voices from Our Journeys
            </h2>
          </div>
          <span className="inline-flex max-w-full items-center rounded-2xl border border-navy-900/12 bg-white px-3.5 py-2 text-xs font-medium leading-snug text-charcoal-500 sm:rounded-full">
            {siteConfig.notices.reviewsDisclaimer}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-3 md:gap-6">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl bg-white p-5 shadow-sm border border-navy-900/12 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-gold-500"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-gold-500 text-gold-500"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 shrink-0 text-navy-900/15" />
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-charcoal-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-navy-900/10 pt-4">
                <p className="text-sm font-semibold text-navy-900">{item.name}</p>
                <p className="text-xs text-charcoal-500">{item.city}</p>
                <p className="mt-1 text-xs font-medium text-royal-700">{item.trip}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
