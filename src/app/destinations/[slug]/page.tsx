import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { getPackagesByDestination } from "@/data/packages";
import { PackageCard } from "@/components/PackageCard";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: `${dest.name} Tour Packages & Travel Guide`,
    description: dest.shortDescription,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const relatedPackages = getPackagesByDestination(dest.slug);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={dest.image}
            alt={dest.name}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-navy-950/70" />
        </div>

        <div className="relative mx-auto max-w-7xl px-3 py-14 sm:px-6 sm:py-24 lg:px-8">
          <Link
            href="/destinations"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-400 hover:text-gold-300"
          >
            &larr; All Destinations
          </Link>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            {dest.region} · {dest.category}
          </p>
          <h1 className="mt-2 font-display text-[clamp(2rem,6vw,3.75rem)] font-bold break-words">
            {dest.name}
          </h1>
          <p className="mt-3 max-w-2xl text-[clamp(0.9375rem,2.2vw,1.125rem)] text-ivory-200/90">
            {dest.tagline}
          </p>
        </div>
      </section>

      {/* Overview & Highlights */}
      <section className="bg-ivory-100 py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8 space-y-8">
              <div className="rounded-2xl border border-navy-900/12 bg-white p-5 sm:p-8 shadow-sm">
                <h2 className="font-display text-[clamp(1.5rem,4vw,2rem)] font-bold text-navy-900">
                  About {dest.name}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-700 sm:text-base">
                  {dest.overview}
                </p>

                <h3 className="mt-8 font-display text-2xl font-bold text-navy-900">
                  Signature Experiences
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {dest.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {dest.gallery.length > 1 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {dest.gallery.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy-900"
                    >
                      <Image
                        src={img}
                        alt={`${dest.name} gallery ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <aside className="min-w-0 lg:col-span-4">
              <div className="lg:sticky lg:top-24 rounded-2xl border border-navy-900/12 bg-white p-5 shadow-sm space-y-5 sm:p-6">
                <h3 className="font-display text-2xl font-bold text-navy-900">
                  Planning Essentials
                </h3>
                <div className="space-y-4 border-t border-navy-900/10 pt-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-5 w-5 text-royal-700 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                        Best Time to Visit
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-navy-900">
                        {dest.bestTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 text-royal-700 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                        Ideal Duration
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-navy-900">
                        {dest.idealDuration}
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/plan-your-trip?destination=${dest.slug}`}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
                >
                  <span>Plan a {dest.name} Trip</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Packages for this destination */}
          <div className="mt-14 sm:mt-16">
            <h2 className="font-display text-[clamp(1.5rem,4vw,2rem)] font-bold text-navy-900">
              {dest.name} Tour Packages
            </h2>
            {relatedPackages.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPackages.map((pkg) => (
                  <PackageCard key={pkg.slug} pkg={pkg} />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-navy-900/12 bg-white p-6 sm:p-8">
                <p className="text-sm text-charcoal-700">
                  We craft custom {dest.name} itineraries tailored to your dates,
                  hotel category, and departure city.
                </p>
                <Link
                  href={`/plan-your-trip?destination=${dest.slug}`}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-royal-700"
                >
                  <span>Request Custom {dest.name} Itinerary</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold-500" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
