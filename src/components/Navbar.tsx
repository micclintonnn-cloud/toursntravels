"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useSiteConfig } from "./SiteConfigContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "India Tours", href: "/packages?scope=India" },
  { label: "International Tours", href: "/packages?scope=International" },
  { label: "Group Packages", href: "/packages?group=true" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const siteConfig = useSiteConfig();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-navy-900/10"
          : "bg-white/95 backdrop-blur-sm border-b border-navy-900/10"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          aria-label="Shubhra Tours & Travels Home"
          className="min-w-0 shrink"
        >
          <BrandLogo variant="dark" size="sm" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {navLinks.map((link) => {
            const baseHref = link.href.split("?")[0];
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(baseHref);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`py-1 text-sm font-medium transition-colors whitespace-nowrap border-b-2 ${
                  isActive
                    ? "border-gold-500 text-navy-900 font-semibold"
                    : "border-transparent text-charcoal-700 hover:text-navy-900 hover:border-royal-600/40"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-charcoal-700 hover:text-navy-900 transition-colors"
            title="Call our travel desk"
          >
            <Phone className="h-3.5 w-3.5 text-royal-700" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <Link
            href="/plan-your-trip"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-royal-700 transition-colors"
          >
            <span>Book Your Trip</span>
            <ArrowRight className="h-4 w-4 text-gold-500" />
          </Link>
        </div>

        {/* Mobile Menu Button (44px+ accessible touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="xl:hidden inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-navy-900 hover:bg-ivory-200 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden max-h-[calc(100vh-4.25rem)] overflow-y-auto border-t border-navy-900/10 bg-white px-3 pb-6 pt-3 shadow-lg sm:px-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const baseHref = link.href.split("?")[0];
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(baseHref);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:text-base ${
                    isActive
                      ? "border-l-4 border-gold-500 bg-ivory-200 text-navy-900 font-semibold"
                      : "text-charcoal-900 hover:bg-ivory-100 hover:text-royal-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-navy-900/10 pt-4">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-navy-900/20 px-4 py-2.5 text-xs font-semibold text-navy-900 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0 text-royal-700" />
              <span className="truncate">{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.contact.secondaryPhoneHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-navy-900/20 px-4 py-2.5 text-xs font-semibold text-navy-900 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0 text-royal-700" />
              <span className="truncate">{siteConfig.contact.secondaryPhoneDisplay}</span>
            </a>
            <Link
              href="/plan-your-trip"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-gold-400 transition-colors"
            >
              <span>Book Your Trip</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
