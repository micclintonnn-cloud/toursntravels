import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { travelStories } from "@/data/stories";

export function TravelInspirationSection() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
              Editorial Journal
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold text-navy-900">
              Travel Inspiration &amp; Planning Notes
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-royal-700 hover:text-navy-900 transition-colors shrink-0"
          >
            <span>Explore destinations</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 sm:mt-10 md:grid-cols-3 md:gap-8">
          {travelStories.map((story) => (
            <article key={story.slug} className="group flex min-w-0 flex-col">
              <Link
                href={`/destinations/${story.destinationSlug}`}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy-900"
              >
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-royal-700">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{story.category}</span>
                </span>
                <span className="text-charcoal-400">·</span>
                <span className="text-charcoal-500 font-medium">{story.readTime}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold leading-snug text-navy-900 group-hover:text-royal-700 transition-colors sm:text-2xl break-words">
                <Link href={`/destinations/${story.destinationSlug}`}>
                  {story.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                {story.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
