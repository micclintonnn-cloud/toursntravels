export interface TravelStory {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  destinationSlug: string;
}

export const travelStories: TravelStory[] = [
  {
    slug: "slow-mornings-on-dal-lake",
    title: "Slow Mornings on Dal Lake: How to Pace a Kashmir Holiday",
    category: "Destination Guide",
    readTime: "4 min read",
    excerpt:
      "From floating vegetable markets at dawn to unhurried afternoons in Pahalgam's cedar valleys, here is how to experience Kashmir without rushing.",
    image:
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1000&q=80",
    destinationSlug: "kashmir",
  },
  {
    slug: "kerala-backwaters-beyond-the-crowds",
    title: "Kerala Backwaters & Tea Hills: Crafting the Classic 6-Day Route",
    category: "Itinerary Craft",
    readTime: "5 min read",
    excerpt:
      "Pairing misty Munnar ridge trails with quiet Kumarakom canals creates one of South India's most restorative family and honeymoon journeys.",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=80",
    destinationSlug: "kerala",
  },
  {
    slug: "acclimatizing-right-in-ladakh",
    title: "First Time in Ladakh: Altitude Pacing, Passes & Packing Essentials",
    category: "Travel Planning",
    readTime: "6 min read",
    excerpt:
      "Why your first 48 hours in Leh matter most—and how thoughtful routing makes Nubra Valley and Pangong Tso effortless and memorable.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80",
    destinationSlug: "ladakh",
  },
];
