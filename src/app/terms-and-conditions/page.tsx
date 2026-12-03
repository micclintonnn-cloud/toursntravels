import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.brandName}.`,
};

export default function TermsPage() {
  return (
    <section className="bg-ivory-100 py-10 sm:py-20">
      <div className="mx-auto max-w-3xl px-3 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-navy-900/12 bg-white p-5 shadow-sm sm:p-10 space-y-6">
          <h1 className="font-display text-[clamp(1.75rem,5vw,2.5rem)] font-bold text-navy-900">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm leading-relaxed text-charcoal-700">
            All tour packages, itineraries, and illustrative INR pricing displayed
            on {siteConfig.brandName} are subject to availability and seasonal
            revisions at the time of final confirmation.
          </p>
          <div className="space-y-3 text-sm leading-relaxed text-charcoal-700">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Quotations &amp; Bookings
            </h2>
            <p>
              Submitting a booking request or enquiry through this website does not
              process an online payment or guarantee room/flight inventory until
              confirmed in writing by our travel desk.
            </p>
            <h2 className="font-display text-xl font-bold text-navy-900">
              Cancellations &amp; Amendments
            </h2>
            <p>
              Cancellation and rescheduling terms vary by hotel, airline, and
              permit authority, and are shared clearly in your final booking
              proposal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
