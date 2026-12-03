export interface Testimonial {
  id: string;
  name: string;
  city: string;
  trip: string;
  quote: string;
  rating: number;
  isSamplePlaceholder: true;
}

export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    name: "Aarav & Meera Kulkarni",
    city: "Pune (Sample Review)",
    trip: "Kashmir Valley Retreat · 6 Days",
    quote:
      "Every transfer, shikara morning, and hotel check-in was coordinated smoothly. Having a responsive point of contact throughout our family trip gave us complete peace of mind.",
    rating: 5,
    isSamplePlaceholder: true,
  },
  {
    id: "sample-2",
    name: "Rohan Deshmukh",
    city: "Mumbai (Sample Review)",
    trip: "Kerala Backwaters & Munnar · 6 Days",
    quote:
      "The itinerary had the right balance of sightseeing and downtime. Our driver was punctual, courteous, and knew every scenic stop along the Western Ghats.",
    rating: 5,
    isSamplePlaceholder: true,
  },
  {
    id: "sample-3",
    name: "Priya & Siddharth Nair",
    city: "Bengaluru (Sample Review)",
    trip: "Rajasthan Heritage Trail · 7 Days",
    quote:
      "Transparent pricing with no last-minute surprises. The heritage haveli recommendations in Udaipur and Jaipur made the trip feel genuinely special.",
    rating: 5,
    isSamplePlaceholder: true,
  },
];
