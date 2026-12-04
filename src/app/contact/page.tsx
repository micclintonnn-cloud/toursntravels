import React from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Shubhra Tours & Travels team for package enquiries, group bookings, and custom itineraries.",
};

export default function ContactPage() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Shubhra Tours & Travels, I would like to connect with your travel team."
  );

  return (
    <>
      <section className="bg-navy-900 py-12 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Get in Touch
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.75rem,5vw,3.25rem)] font-bold">
            Contact Our Team
          </h1>
          <p className="mt-3 max-w-2xl text-[clamp(0.875rem,2vw,1rem)] leading-relaxed text-ivory-200/85">
            Have questions about an itinerary, group departure, or custom family
            holiday? Reach out to our travel specialists.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-navy-900/12 bg-white p-5 shadow-sm space-y-5 sm:p-6">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Travel Desk Details
                </h2>

                <div className="flex min-w-0 items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-royal-700 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Phone
                    </p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="mt-0.5 block break-words text-sm font-semibold text-navy-900 hover:text-royal-700"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <a
                      href={siteConfig.contact.secondaryPhoneHref}
                      className="mt-0.5 block break-words text-sm font-semibold text-navy-900 hover:text-royal-700"
                    >
                      {siteConfig.contact.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-royal-700 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 block break-all text-sm font-semibold text-navy-900 hover:text-royal-700"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-royal-700 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Office Address
                    </p>
                    <p className="mt-0.5 break-words text-sm text-charcoal-700">
                      {siteConfig.contact.officeAddress}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-royal-700 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                      Working Hours
                    </p>
                    <p className="mt-0.5 break-words text-sm text-charcoal-700">
                      {siteConfig.contact.workingHours}
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-8">
              <EnquiryForm mode="contact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
