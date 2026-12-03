import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BookingRequestForm } from "@/components/BookingRequestForm";

export const metadata: Metadata = {
  title: "Request Booking",
  description:
    "Submit a tour booking request with Shubhra Tours & Travels. No online payment is charged until availability is confirmed.",
};

export default function BookingPage() {
  return (
    <>
      <section className="bg-navy-900 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Reservation Enquiry
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.75rem,5vw,3.25rem)] font-bold">
            Request Your Booking
          </h1>
          <p className="mt-3 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] leading-relaxed text-ivory-200/85">
            Review your package preferences and submit your request. Our team
            will confirm hotel and transport availability before sharing an
            official payment link.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="text-sm text-charcoal-500">
                Loading booking form...
              </div>
            }
          >
            <BookingRequestForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
