import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Clock,
  MapPin,
  BedDouble,
  Car,
  Utensils,
  CalendarCheck,
  Check,
  X,
  ShieldAlert,
  Star,
  Phone,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import {
  tourPackages,
  getPackageBySlug,
  formatInr,
} from "@/data/packages";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export function generateStaticParams() {
  return tourPackages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: pkg.title,
    description: pkg.shortDescription,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const whatsappHref = getWhatsAppUrl(
    `Hello Shubhra Tours & Travels, I am interested in "${pkg.title}" (${pkg.duration}). Please share availability and quote.`
  );

  return (
    <div className="bg-ivory-100 pb-36 lg:pb-16">
      {/* Top Breadcrumb & Header */}
      <section className="bg-navy-950 text-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ivory-200/75">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/packages" className="hover:text-white">
              Packages
            </Link>
            <span>/</span>
            <span className="text-gold-400">{pkg.destinationName}</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-navy-950">
              {pkg.category}
            </span>
            {pkg.isGroupTour && (
              <span className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white">
                Group Departure Available
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory-200">
              <Clock className="h-3.5 w-3.5 shrink-0 text-gold-500" />
              {pkg.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory-200">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-500" />
              {pkg.destinationName} ({pkg.scope})
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(1.75rem,5vw,3.25rem)] font-bold leading-tight break-words">
            {pkg.title}
          </h1>
          <p className="mt-3 max-w-3xl text-[clamp(0.875rem,2vw,1rem)] leading-relaxed text-ivory-200/85">
            {pkg.shortDescription}
          </p>
        </div>
      </section>

      {/* Main Content + Sticky Desktop Booking Panel */}
      <section className="mx-auto max-w-7xl px-3 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {/* Destination Gallery */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12">
          <div
            className={`relative aspect-[16/9] overflow-hidden rounded-2xl bg-navy-900 ${
              pkg.gallery.length > 1 ? "md:col-span-8" : "md:col-span-12"
            }`}
          >
            <Image
              src={pkg.image}
              alt={pkg.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
            />
          </div>
          {pkg.gallery.length > 1 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-4 md:grid-cols-1">
              {pkg.gallery.slice(1, 3).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[16/9] md:aspect-auto md:h-full overflow-hidden rounded-2xl bg-navy-900"
                >
                  <Image
                    src={img}
                    alt={`${pkg.title} view ${i + 2}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12">
          {/* Left Column: Overview, Logistics, Day-wise Itinerary, Policies */}
          <div className="min-w-0 lg:col-span-8 space-y-6 sm:space-y-8">
            {/* Overview */}
            <div className="rounded-2xl border border-navy-900/12 bg-white p-5 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Tour Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-700 sm:text-base">
                {pkg.overview}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-navy-900/10 pt-6 sm:grid-cols-2">
                <div className="flex min-w-0 items-start gap-3">
                  <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-royal-700" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Departure Information
                    </p>
                    <p className="mt-1 text-sm text-charcoal-700">
                      {pkg.departureInfo}
                    </p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <BedDouble className="mt-0.5 h-5 w-5 shrink-0 text-royal-700" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Accommodation Details
                    </p>
                    <p className="mt-1 text-sm text-charcoal-700">
                      {pkg.accommodation}
                    </p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <Car className="mt-0.5 h-5 w-5 shrink-0 text-royal-700" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Transport Information
                    </p>
                    <p className="mt-1 text-sm text-charcoal-700">
                      {pkg.transport}
                    </p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3">
                  <Utensils className="mt-0.5 h-5 w-5 shrink-0 text-royal-700" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Meals Included
                    </p>
                    <p className="mt-1 text-sm text-charcoal-700">
                      {pkg.mealsSummary}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Day-Wise Itinerary */}
            <div
              id="itinerary"
              className="rounded-2xl border border-navy-900/12 bg-white p-5 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
                    Day-by-Day Plan
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    Day-Wise Itinerary
                  </h2>
                </div>
                <span className="text-xs font-medium text-charcoal-500">
                  {pkg.days} Days · {pkg.nights} Nights
                </span>
              </div>

              <div className="mt-6 space-y-4 sm:space-y-5">
                {pkg.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="relative rounded-xl border border-navy-900/10 bg-ivory-100 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-500">
                        Day {step.day}
                      </span>
                      <span className="text-xs font-medium text-royal-700">
                        {step.location}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-navy-900 sm:text-xl break-words">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                      {step.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-navy-900/10 pt-3 text-xs text-charcoal-600">
                      <span>
                        <strong className="text-navy-900">Meals:</strong> {step.meals}
                      </span>
                      <span>
                        <strong className="text-navy-900">Stay:</strong> {step.stay}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-navy-900/12 bg-white p-5 sm:p-6 shadow-sm">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Inclusions
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {pkg.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-sm text-charcoal-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-navy-900/12 bg-white p-5 sm:p-6 shadow-sm">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Exclusions
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {pkg.exclusions.map((exc) => (
                    <li
                      key={exc}
                      className="flex items-start gap-2.5 text-sm text-charcoal-700"
                    >
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Cancellation Policy */}
            <div className="rounded-2xl border border-navy-900/12 bg-white p-5 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 shrink-0 text-royal-700" />
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Cancellation Policy
                </h2>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-charcoal-700 list-disc pl-5">
                {pkg.cancellationPolicy.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>

            {/* Customer Reviews */}
            <div className="rounded-2xl border border-navy-900/12 bg-white p-5 sm:p-8 shadow-sm">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Traveller Reviews
                </h2>
                <span className="text-xs text-charcoal-500">
                  {siteConfig.notices.reviewsDisclaimer}
                </span>
              </div>

              {pkg.reviews.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {pkg.reviews.map((rev, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-navy-900/10 bg-ivory-100 p-4"
                    >
                      <div className="flex items-center gap-1 text-gold-500">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-gold-500 text-gold-500"
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-sm text-charcoal-700">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                      <p className="mt-2 text-xs font-semibold text-navy-900">
                        {rev.author} · {rev.city}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-charcoal-600">
                  Verified customer reviews for this itinerary will appear here once
                  published.
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Booking Panel on Desktop */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-24 rounded-2xl border border-navy-900/15 bg-white p-5 shadow-md sm:p-6">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">
                Illustrative Starting Price
              </span>
              <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                <span className="font-sans text-3xl font-bold text-navy-900">
                  {formatInr(pkg.startingPriceInr)}
                </span>
                <span className="text-xs text-charcoal-500">
                  / person (twin sharing)
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-500">
                {siteConfig.notices.pricingDisclaimer}
              </p>

              <div className="mt-6 space-y-3">
                <Link
                  href={`/booking?package=${pkg.slug}`}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3.5 text-sm font-bold text-navy-950 shadow-sm hover:bg-gold-400 transition-colors"
                >
                  <span>Request Booking</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href={`/plan-your-trip?package=${pkg.slug}`}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-navy-900/20 px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-ivory-200 transition-colors"
                >
                  <span>Customize This Tour</span>
                </Link>
              </div>

              <div className="mt-6 border-t border-navy-900/10 pt-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                  Speak with a Travel Planner
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex min-h-[36px] items-center gap-2 text-sm font-semibold text-navy-900 hover:text-royal-700"
                >
                  <Phone className="h-4 w-4 shrink-0 text-royal-700" />
                  <span className="break-words">{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.contact.secondaryPhoneHref}
                  className="flex min-h-[36px] items-center gap-2 text-sm font-semibold text-navy-900 hover:text-royal-700"
                >
                  <Phone className="h-4 w-4 shrink-0 text-royal-700" />
                  <span className="break-words">{siteConfig.contact.secondaryPhoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 text-sm font-semibold text-royal-700 hover:text-navy-900"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp Quick Enquiry</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Mobile Fixed Bottom CTA Bar (Adapts cleanly from 240px up to 1023px) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/15 bg-white/95 px-3 py-2.5 backdrop-blur-md shadow-lg lg:hidden">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-charcoal-500">
              From (Sample)
            </span>
            <span className="text-base font-bold text-navy-900 sm:text-lg">
              {formatInr(pkg.startingPriceInr)}
            </span>
          </div>
          <div className="flex flex-1 items-center justify-end gap-2 min-w-[160px]">
            <Link
              href={`/plan-your-trip?package=${pkg.slug}`}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-navy-900/20 px-3 py-2 text-xs font-semibold text-navy-900"
            >
              Enquire
            </Link>
            <Link
              href={`/booking?package=${pkg.slug}`}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-gold-500 px-3.5 py-2 text-xs font-bold text-navy-950"
            >
              Book Request
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
