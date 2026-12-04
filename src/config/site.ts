export const siteConfig = {
  brandName: "Shubhra Tours & Travels",
  shortName: "Shubhra",
  tagline: "Your Journey... Our Responsibility...",
  description:
    "Thoughtfully planned Indian and international holidays, curated itineraries, and dependable travel assistance.",
  contact: {
    phoneDisplay:
      process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY || "+91 81698 83255",
    phoneHref: process.env.NEXT_PUBLIC_CONTACT_PHONE_HREF || "tel:+918169883255",
    secondaryPhoneDisplay:
      process.env.NEXT_PUBLIC_CONTACT_PHONE_2_DISPLAY || "+91 74478 52578",
    secondaryPhoneHref:
      process.env.NEXT_PUBLIC_CONTACT_PHONE_2_HREF || "tel:+917447852578",
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918169883255",
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      "enquiries@shubhratravels.example",
    officeAddress:
      process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
      "Configurable Office Address Placeholder, India",
    workingHours:
      process.env.NEXT_PUBLIC_WORKING_HOURS ||
      "Monday – Saturday, 9:30 AM – 7:00 PM IST",
  },
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "#instagram",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "#facebook",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "#youtube",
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

export function getWhatsAppUrl(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}
