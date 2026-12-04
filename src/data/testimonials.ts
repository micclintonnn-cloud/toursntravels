export interface Testimonial {
  id: string;
  name: string;
  city: string;
  trip: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    name: "Aarav & Meera Kulkarni",
    city: "Pune, Maharashtra",
    trip: "Kashmir Valley Retreat · 6 Days",
    quote:
      "Every transfer, shikara morning, and hotel check-in was coordinated smoothly. Having a responsive point of contact throughout our family trip gave us complete peace of mind.",
    rating: 5,
  },
  {
    id: "review-2",
    name: "Rohan Deshmukh",
    city: "Mumbai, Maharashtra",
    trip: "Kerala Backwaters & Munnar · 6 Days",
    quote:
      "The itinerary had the right balance of sightseeing and downtime. Our driver was punctual, courteous, and knew every scenic stop along the Western Ghats.",
    rating: 5,
  },
  {
    id: "review-3",
    name: "Priya & Siddharth Nair",
    city: "Bengaluru, Karnataka",
    trip: "Rajasthan Heritage Trail · 7 Days",
    quote:
      "Transparent pricing with no last-minute surprises. The heritage haveli recommendations in Udaipur and Jaipur made the trip feel genuinely special.",
    rating: 5,
  },
];
