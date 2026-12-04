export function getSiteConfig() {
  return {
    brandName: "Shubhra Tours & Travels",
    shortName: "Shubhra",
    tagline: "Your Journey... Our Responsibility...",
    description:
      "Thoughtfully planned Indian and international holidays, curated itineraries, and dependable travel assistance.",
    contact: {
      phoneDisplay: process.env.CONTACT_PHONE_DISPLAY || "+91 81698 83255",
      phoneHref: process.env.CONTACT_PHONE_HREF || "tel:+918169883255",
      secondaryPhoneDisplay:
        process.env.CONTACT_PHONE_2_DISPLAY || "+91 74478 52578",
      secondaryPhoneHref:
        process.env.CONTACT_PHONE_2_HREF || "tel:+917447852578",
      whatsappNumber: process.env.WHATSAPP_NUMBER || "918169883255",
      email: process.env.CONTACT_EMAIL || "enquiries@shubhratravels.example",
      officeAddress:
        process.env.OFFICE_ADDRESS ||
        "Configurable Office Address Placeholder, India",
      workingHours:
        process.env.WORKING_HOURS || "Monday – Saturday, 9:30 AM – 7:00 PM IST",
    },
    social: {
      instagram: process.env.INSTAGRAM_URL || "#instagram",
      facebook: process.env.FACEBOOK_URL || "#facebook",
      youtube: process.env.YOUTUBE_URL || "#youtube",
    },
    notices: {
      pricingDisclaimer:
        "Illustrative sample pricing shown per person on twin-sharing basis. Final quote is confirmed based on travel dates and availability.",
      reviewsDisclaimer:
        "Sample placeholder testimonials shown for layout preview until verified customer reviews are published.",
      bookingDisclaimer:
        "Online payment is not processed on this website. Submitting a booking request reserves no seats automatically; our travel desk will confirm availability and share an official payment link.",
    },
  };
}

export type SiteConfig = ReturnType<typeof getSiteConfig>;

export const siteConfig = getSiteConfig();

export function getWhatsAppUrl(
  message: string,
  whatsappNumber?: string
): string {
  const raw = whatsappNumber || getSiteConfig().contact.whatsappNumber;
  const digits = raw.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}
