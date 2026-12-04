export interface Destination {
  slug: string;
  name: string;
  region: "North India" | "South India" | "West India" | "Northeast India" | "Islands";
  category: "India";
  tagline: string;
  shortDescription: string;
  overview: string;
  bestTime: string;
  idealDuration: string;
  highlights: string[];
  image: string;
  gallery: string[];
  featuredOnHome?: boolean;
  isBeachDestination?: boolean;
}

export const destinations: Destination[] = [
  {
    slug: "kashmir",
    name: "Kashmir",
    region: "North India",
    category: "India",
    tagline: "Lakes, alpine meadows & timeless houseboats",
    shortDescription:
      "Glide across Dal Lake at dawn, wander saffron-scented valleys in Pahalgam, and ride the Gulmarg Gondola above snow-draped peaks.",
    overview:
      "Often celebrated as paradise on earth, Kashmir blends tranquil shikara mornings in Srinagar with dramatic Himalayan passes in Sonamarg and Gulmarg. Our itineraries balance unhurried houseboat stays with private valley excursions.",
    bestTime: "March – October (Spring & Summer), December – February (Snow)",
    idealDuration: "5 to 7 Days",
    highlights: [
      "Private Shikara ride on Dal & Nigeen Lakes",
      "Gulmarg Gondola Phase 1 & 2 alpine ascent",
      "Aru & Betaab Valley trails in Pahalgam",
      "Mughal Gardens & Old Srinagar heritage walk",
    ],
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
  },
  {
    slug: "manali",
    name: "Manali",
    region: "North India",
    category: "India",
    tagline: "Cedar valleys, mountain passes & river retreats",
    shortDescription:
      "Wake up to misty deodar forests in Himachal, cross the Atal Tunnel to Lahaul, and unwind beside the rushing Beas River.",
    overview:
      "Nestled in the Kullu Valley, Manali offers an effortless mix of cozy mountain cafés, ancient wooden temples in Old Manali, and high-altitude excursions through Solang Valley and Sissu.",
    bestTime: "March – June & October – February",
    idealDuration: "4 to 6 Days",
    highlights: [
      "Solang Valley & Atal Tunnel excursion to Sissu",
      "Hadimba Devi Temple & Old Manali village walks",
      "Naggar Castle art gallery & Kullu valley views",
      "Riverside boutique stays with mountain vistas",
    ],
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    region: "North India",
    category: "India",
    tagline: "High-altitude passes, monasteries & sapphire lakes",
    shortDescription:
      "Traverse Khardung La, witness sunrise over Pangong Tso, and experience the serene rhythms of centuries-old cliffside monasteries.",
    overview:
      "A land of stark, sculptural mountains and luminous skies, Ladakh rewards thoughtful pacing. We build proper acclimatization days in Leh before venturing to Nubra Valley's silver dunes and Pangong's shifting blues.",
    bestTime: "May – September",
    idealDuration: "6 to 8 Days",
    highlights: [
      "Acclimatized Leh heritage & Thiksey Monastery sunrise",
      "Nubra Valley via Khardung La & Hunder sand dunes",
      "Pangong Tso lakeside camp experience",
      "Magnetic Hill, Sangam confluence & Shanti Stupa",
    ],
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "South India",
    category: "India",
    tagline: "Emerald backwaters, tea hills & coastal calm",
    shortDescription:
      "Drift along palm-lined canals in Alleppey, breathe in cardamom-scented mist in Munnar, and watch sunset nets in Fort Kochi.",
    overview:
      "Kerala unfolds at a restorative pace—from misty Western Ghats tea estates and Periyar wildlife sanctuaries to private kettuvallam houseboats and Ayurveda-inspired coastal resorts.",
    bestTime: "September – March",
    idealDuration: "5 to 8 Days",
    highlights: [
      "Overnight private houseboat in Alleppey backwaters",
      "Munnar tea plantations & Eravikulam viewpoints",
      "Fort Kochi colonial heritage & Kathakali evening",
      "Thekkady spice gardens & Periyar Lake cruise",
    ],
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
    isBeachDestination: true,
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    region: "West India",
    category: "India",
    tagline: "Royal forts, desert dunes & heritage havelis",
    shortDescription:
      "Explore Jaipur's rose-hued palaces, sail Lake Pichola in Udaipur, and dine beneath star-filled skies in Jaisalmer.",
    overview:
      "Rajasthan is India's grandest tapestry of living heritage. Our journeys pair curated heritage haveli stays with knowledgeable local storytellers across Jaipur, Jodhpur, Udaipur, and Jaisalmer.",
    bestTime: "October – March",
    idealDuration: "6 to 9 Days",
    highlights: [
      "Amer Fort, City Palace & Hawa Mahal in Jaipur",
      "Lake Pichola boat cruise & City Palace in Udaipur",
      "Mehrangarh Fort & Blue City lanes of Jodhpur",
      "Sam Sand Dunes sunset & desert camp in Jaisalmer",
    ],
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
  },
  {
    slug: "goa",
    name: "Goa",
    region: "West India",
    category: "India",
    tagline: "Sunlit coves, Latin quarters & coastal leisure",
    shortDescription:
      "Pair tranquil South Goa beaches with Fontainhas' pastel lanes, heritage churches, and laid-back Konkan culinary trails.",
    overview:
      "Beyond its lively northern shores, Goa reveals Portuguese-era villas, quiet river islands, spice plantations, and golden South Goa beaches ideal for couples, families, and weekend retreats.",
    bestTime: "November – March (Peak), July – September (Monsoon)",
    idealDuration: "3 to 5 Days",
    highlights: [
      "Fontainhas Latin Quarter & Old Goa UNESCO churches",
      "Calm South Goa resorts in Palolem & Benaulim",
      "Mandovi sunset cruise & coastal seafood dining",
      "Dudhsagar & lush Sahyadri spice plantation visit",
    ],
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
    isBeachDestination: true,
  },
  {
    slug: "meghalaya",
    name: "Meghalaya",
    region: "Northeast India",
    category: "India",
    tagline: "Living root bridges, canyon mist & crystal rivers",
    shortDescription:
      "Walk across centuries-old living root bridges in Nongriat, boat over Dawki's glass-clear waters, and chase Cherrapunji waterfalls.",
    overview:
      "The abode of clouds is one of India's most rewarding nature escapes. From Shillong's music-filled cafés to Mawlynnong's spotless village lanes and Laitlum's dramatic gorges, Meghalaya feels untouched and deeply welcoming.",
    bestTime: "October – May",
    idealDuration: "5 to 7 Days",
    highlights: [
      "Double-decker living root bridge trek in Nongriat",
      "Umngot River crystal-water boating in Dawki",
      "Nohkalikai Falls & Mawsmai Caves in Sohra",
      "Laitlum Canyon & Mawlynnong village trail",
    ],
    image:
      "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
  },
  {
    slug: "andaman",
    name: "Andaman",
    region: "Islands",
    category: "India",
    tagline: "Turquoise lagoons, coral reefs & white-sand bays",
    shortDescription:
      "Unwind on Radhanagar Beach in Havelock, snorkel vibrant coral gardens at Elephant Beach, and explore historic Port Blair.",
    overview:
      "Surrounded by the Andaman Sea, Havelock (Swaraj Dweep) and Neil Island (Shaheed Dweep) offer India's clearest turquoise waters, effortless island ferries, and serene beachfront resorts.",
    bestTime: "October – May",
    idealDuration: "5 to 7 Days",
    highlights: [
      "Radhanagar Beach sunset on Havelock Island",
      "Guided snorkeling & reef exploration at Elephant Beach",
      "Natural Rock Bridge & calm coves of Neil Island",
      "Cellular Jail Sound & Light Show in Port Blair",
    ],
    image:
      "https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
    isBeachDestination: true,
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    region: "North India",
    category: "India",
    tagline: "Sacred ghats, Himalayan lakes & forest trails",
    shortDescription:
      "Experience evening Ganga Aarti in Rishikesh, boat across Nainital's emerald lake, and spot wildlife in Jim Corbett.",
    overview:
      "From spiritual sanctuaries along the Ganges in Rishikesh and Haridwar to serene Kumaon hill towns like Nainital, Mussoorie, and Auli, Uttarakhand blends devotion, wellness, and mountain adventure.",
    bestTime: "March – June & September – November",
    idealDuration: "4 to 7 Days",
    highlights: [
      "Ganga Aarti at Parmarth Niketan, Rishikesh",
      "Naini Lake & snow-view ridges in Nainital",
      "Jim Corbett National Park jeep safari",
      "Mussoorie Mall Road & Kempty valley views",
    ],
    image:
      "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    region: "West India",
    category: "India",
    tagline: "Sahyadri hill forts, Konkan shores & heritage caves",
    shortDescription:
      "Discover Lonavala's misty plateaus, Mahabaleshwar's strawberry valleys, Aurangabad's Ajanta-Ellora caves, and Konkan coastal retreats.",
    overview:
      "Maharashtra offers remarkable diversity within easy reach—UNESCO rock-cut wonders at Ajanta & Ellora, cool Sahyadri hill stations, spiritual circuits to Shirdi, and unspoiled Konkan beaches.",
    bestTime: "July – February (Monsoon & Winter)",
    idealDuration: "3 to 5 Days",
    highlights: [
      "Ajanta & Ellora UNESCO rock-cut caves",
      "Mahabaleshwar & Panchgani Sahyadri viewpoints",
      "Lonavala & Khandala monsoon waterfalls",
      "Tarkarli & Alibaug Konkan coastal escapes",
    ],
    image:
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: true,
    isBeachDestination: true,
  },
  {
    slug: "gokarna",
    name: "Gokarna",
    region: "South India",
    category: "India",
    tagline: "Crescent coves, cliffside trails & serene shores",
    shortDescription:
      "Hike between Kudle, Om, Half Moon, and Paradise beaches along Karnataka's tranquil Arabian Sea coastline.",
    overview:
      "A quieter, soulful coastal alternative along the Western Ghats shore, Gokarna pairs scenic headland beach trails and golden sunsets with peaceful seaside cottages and temple heritage.",
    bestTime: "October – March",
    idealDuration: "3 to 5 Days",
    highlights: [
      "Om Beach & Kudle Beach sunset ridge walk",
      "Half Moon & Paradise Beach boat excursion",
      "Mirjan Fort & Honnavar backwater boardwalk",
      "Mahabaleshwar Temple & coastal local cuisine",
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: false,
    isBeachDestination: true,
  },
  {
    slug: "pondicherry",
    name: "Pondicherry",
    region: "South India",
    category: "India",
    tagline: "French boulevards, Bay of Bengal promenade & quiet coves",
    shortDescription:
      "Stroll White Town's mustard-walled lanes, cycle along Rock Beach at sunrise, and unwind at Serenity and Paradise beaches.",
    overview:
      "Blending French colonial charm with Tamil coastal warmth, Pondicherry offers café-lined seaside promenades, Auroville's tranquil gardens, and clean Bay of Bengal beaches.",
    bestTime: "October – March",
    idealDuration: "3 to 4 Days",
    highlights: [
      "White Town French Quarter walking trail",
      "Sunrise along Promenade / Rock Beach",
      "Boat ride to Chunnambar Paradise Beach",
      "Auroville Matrimandir visitor trail & Serenity Beach",
    ],
    image:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: false,
    isBeachDestination: true,
  },
  {
    slug: "lakshadweep",
    name: "Lakshadweep",
    region: "Islands",
    category: "India",
    tagline: "Coral atolls, glass-clear lagoons & unspoiled sands",
    shortDescription:
      "Swim in Agatti and Bangaram's turquoise coral lagoons, kayak over shallow reefs, and experience true island stillness.",
    overview:
      "India's coral archipelago off the Kerala coast offers pristine white-sand beaches, sheltered aquamarine lagoons, and regulated eco-friendly island stays.",
    bestTime: "October – May",
    idealDuration: "4 to 5 Days",
    highlights: [
      "Agatti & Bangaram turquoise lagoon exploration",
      "Guided coral reef snorkeling & glass-bottom boating",
      "Kalpitti & Thinnakara uninhabited sandbank excursion",
      "Beachfront island cottages with fresh coastal meals",
    ],
    image:
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1200&q=80",
    ],
    featuredOnHome: false,
    isBeachDestination: true,
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
