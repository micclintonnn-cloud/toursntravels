import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.brandName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-ivory-100 py-10 sm:py-20">
      <div className="mx-auto max-w-3xl px-3 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-navy-900/12 bg-white p-5 shadow-sm sm:p-10 space-y-6">
          <h1 className="font-display text-[clamp(1.75rem,5vw,2.5rem)] font-bold text-navy-900">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-charcoal-700">
            {siteConfig.brandName} respects your privacy and handles travel enquiry
            information solely to prepare quotes, coordinate itineraries, and
            assist with travel arrangements.
          </p>
          <div className="space-y-3 text-sm leading-relaxed text-charcoal-700">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Information We Collect
            </h2>
            <p>
              When you submit an enquiry or booking request, we collect your name,
              contact details, preferred travel dates, and itinerary preferences to
              respond to your request.
            </p>
            <h2 className="font-display text-xl font-bold text-navy-900">
              Contact for Privacy Requests
            </h2>
            <p>
              For questions regarding your information, please contact{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="break-all font-semibold text-royal-700 underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
