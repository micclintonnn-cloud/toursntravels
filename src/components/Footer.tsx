import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig, getWhatsAppUrl } from "@/config/site";

const popularDestinations = [
  { name: "Kashmir", href: "/destinations/kashmir" },
  { name: "Ladakh", href: "/destinations/ladakh" },
  { name: "Kerala", href: "/destinations/kerala" },
  { name: "Goa & Gokarna Beaches", href: "/destinations?filter=Beaches" },
  { name: "Lakshadweep", href: "/destinations/lakshadweep" },
  { name: "Andaman", href: "/destinations/andaman" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "All Destinations", href: "/destinations" },
  { name: "Tour Packages", href: "/packages" },
  { name: "Plan Your Trip", href: "/plan-your-trip" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

export function Footer() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Shubhra Tours & Travels, I would like to enquire about a holiday package."
  );

  return (
    <footer className="bg-navy-950 text-ivory-200 border-t border-gold-500/40">
      <div className="mx-auto max-w-7xl px-3 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand Column */}
          <div className="min-w-0 space-y-4">
            <BrandLogo variant="light" showTagline size="md" />
            <p className="text-sm leading-relaxed text-ivory-200/80">
              Thoughtfully curated Indian holidays, beach escapes, and group tours
              designed with care, transparent pricing, and dependable travel
              assistance.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                className="inline-flex min-h-[36px] items-center rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-ivory-200 hover:border-gold-500 hover:text-gold-400 transition-colors"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                aria-label="Facebook"
                className="inline-flex min-h-[36px] items-center rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-ivory-200 hover:border-gold-500 hover:text-gold-400 transition-colors"
              >
                Facebook
              </a>
              <a
                href={siteConfig.social.youtube}
                aria-label="YouTube"
                className="inline-flex min-h-[36px] items-center rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-ivory-200 hover:border-gold-500 hover:text-gold-400 transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="min-w-0">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-sm text-ivory-200/80 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="min-w-0">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
              Popular Destinations
            </h3>
            <ul className="mt-4 space-y-2.5">
              {popularDestinations.map((dest) => (
                <li key={dest.name}>
                  <Link
                    href={dest.href}
                    className="inline-block py-0.5 text-sm text-ivory-200/80 hover:text-white transition-colors"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Configurable Contact Column */}
          <div className="min-w-0">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
              Travel Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory-200/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <div className="flex flex-col gap-1">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="break-words hover:text-white transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <a
                    href={siteConfig.contact.secondaryPhoneHref}
                    className="break-words hover:text-white transition-colors"
                  >
                    {siteConfig.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span className="break-words">{siteConfig.contact.officeAddress}</span>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-4 py-2.5 text-xs font-bold text-navy-950 hover:bg-gold-400 transition-colors sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-ivory-200/70 sm:flex-row sm:items-center">
          <p className="break-words">
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
