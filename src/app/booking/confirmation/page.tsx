import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone, ArrowLeft } from "lucide-react";
import { formatInr } from "@/data/packages";
import { RATE_PER_KM_INR } from "@/data/distances";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Booking Request Received",
  description: "Your Shubhra Tours & Travels booking request summary.",
};

export default async function BookingConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{
    ref?: string;
    pkg?: string;
    name?: string;
    source?: string;
    date?: string;
    travellers?: string;
    tier?: string;
    km?: string;
    roadFare?: string;
    estimate?: string;
  }>;
}) {
  const params = await searchParams;
  const refId = params.ref || "STT-REQUEST";
  const pkgTitle = params.pkg || "Selected Tour Package";
  const travellerName = params.name || "Valued Traveller";
  const sourceCity = params.source || "";
  const travelDate = params.date || "To be confirmed";
  const travellers = params.travellers || "2 Travellers";
  const tier = params.tier || "Deluxe 4-Star";
  const kmNum = Number(params.km || "0");
  const roadFareNum = Number(params.roadFare || "0");
  const estimateNum = Number(params.estimate || "0");

  const whatsappHref = getWhatsAppUrl(
    `Hello Shubhra Tours & Travels, I have submitted booking request ${refId} for "${pkgTitle}" starting ${travelDate}${sourceCity ? ` from ${sourceCity}` : ""}.`
  );

  return (
    <section className="bg-ivory-100 py-10 sm:py-20">
      <div className="mx-auto max-w-3xl px-3 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-navy-900/12 bg-white p-5 shadow-sm sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory-200 text-royal-700">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-royal-700 break-words">
            Request Reference: {refId}
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.625rem,5vw,2.5rem)] font-bold text-navy-900">
            Booking Request Received
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
            Thank you,{" "}
            <span className="font-semibold text-navy-900">{travellerName}</span>.
            No online payment has been processed. Our travel desk will verify
            hotel and transport availability for your selected dates and reach out
            with an official confirmation and payment schedule.
          </p>

          <div className="mt-8 rounded-xl border border-navy-900/10 bg-ivory-100 p-4 space-y-3 text-sm sm:p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <span className="text-charcoal-500">Package</span>
              <span className="font-semibold text-navy-900 sm:text-right break-words">
                {pkgTitle}
              </span>
            </div>
            {sourceCity && (
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <span className="text-charcoal-500">Source City</span>
                <span className="font-semibold text-navy-900">{sourceCity}</span>
              </div>
            )}
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <span className="text-charcoal-500">Preferred Start Date</span>
              <span className="font-semibold text-navy-900">{travelDate}</span>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <span className="text-charcoal-500">Travellers</span>
              <span className="font-semibold text-navy-900">{travellers}</span>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
              <span className="text-charcoal-500">Hotel Category</span>
              <span className="font-semibold text-navy-900">{tier}</span>
            </div>
            {kmNum > 0 && roadFareNum > 0 && (
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <span className="text-charcoal-500">
                  Road Transfer (~{kmNum} km &times; &#8377;{RATE_PER_KM_INR}/km)
                </span>
                <span className="font-semibold text-navy-900">
                  {formatInr(roadFareNum)}
                </span>
              </div>
            )}
            {estimateNum > 0 && (
              <div className="flex flex-col gap-1 border-t border-navy-900/10 pt-3 sm:flex-row sm:justify-between sm:gap-4">
                <span className="text-charcoal-600">Combined Estimate</span>
                <span className="font-bold text-navy-900">
                  {formatInr(estimateNum)}
                </span>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Share on WhatsApp</span>
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-navy-900/20 px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-ivory-200 transition-colors sm:w-auto"
            >
              <Phone className="h-4 w-4 shrink-0 text-royal-700" />
              <span>Call {siteConfig.contact.phoneDisplay}</span>
            </a>
            <Link
              href="/packages"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-royal-700 hover:text-navy-900 sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>Browse More Tours</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
