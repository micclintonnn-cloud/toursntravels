export type TravelStyle =
  | "Family Holidays"
  | "Honeymoon Packages"
  | "Adventure Trips"
  | "Weekend Getaways"
  | "Group Tours"
  | "Luxury Holidays"
  | "Spiritual Journeys"
  | "Corporate Trips"
  | "Beach Holidays";

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
  meals: string;
  stay: string;
}

export interface PackageReview {
  author: string;
  city: string;
  rating: number;
  comment: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  scope: "India";
  category: TravelStyle;
  isGroupTour?: boolean;
  duration: string;
  days: number;
  nights: number;
  startingPriceInr: number;
  shortDescription: string;
  overview: string;
  departureInfo: string;
  accommodation: string;
  transport: string;
  mealsSummary: string;
  image: string;
  gallery: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  cancellationPolicy: string[];
  reviews: PackageReview[];
  featuredOnHome?: boolean;
}

export const travelStyles: {
  name: TravelStyle;
  subtitle: string;
  iconName: string;
}[] = [
  {
    name: "Family Holidays",
    subtitle: "Comfortable pacing & all-age experiences",
    iconName: "Users",
  },
  {
    name: "Honeymoon Packages",
    subtitle: "Private stays & romantic scenic retreats",
    iconName: "Heart",
  },
  {
    name: "Adventure Trips",
    subtitle: "High passes, treks & outdoor trails",
    iconName: "Compass",
  },
  {
    name: "Weekend Getaways",
    subtitle: "Short restorative escapes close to home",
    iconName: "Sun",
  },
  {
    name: "Group Tours",
    subtitle: "Curated departures with tour captains",
    iconName: "Bus",
  },
  {
    name: "Luxury Holidays",
    subtitle: "Heritage palaces & boutique resorts",
    iconName: "Crown",
  },
  {
    name: "Spiritual Journeys",
    subtitle: "Sacred circuits & serene river ghats",
    iconName: "Sparkles",
  },
  {
    name: "Corporate Trips",
    subtitle: "Seamless offsites & executive retreats",
    iconName: "Briefcase",
  },
  {
    name: "Beach Holidays",
    subtitle: "Sunlit coves, coastal calm & island shores",
    iconName: "Waves",
  },
];

export const tourPackages: TourPackage[] = [
  {
    slug: "kashmir-emerald-valleys-retreat",
    title: "Kashmir Emerald Valleys & Houseboat Retreat",
    destinationSlug: "kashmir",
    destinationName: "Kashmir",
    scope: "India",
    category: "Family Holidays",
    duration: "5 Nights / 6 Days",
    days: 6,
    nights: 5,
    startingPriceInr: 28500,
    shortDescription:
      "Dal Lake shikara mornings, Gulmarg Gondola alpine views, and peaceful riverside stays in Pahalgam.",
    overview:
      "Designed for families and unhurried explorers, this 6-day Kashmir journey combines Srinagar's historic Mughal gardens and houseboats with the alpine meadows of Gulmarg and Pahalgam.",
    departureInfo:
      "Flexible daily departures · Pick-up & drop at Srinagar Airport (SXR) · Customizable from Mumbai, Pune, Delhi & Bengaluru",
    accommodation:
      "2 Nights 4-star Srinagar hotel, 1 Night Deluxe Dal Lake Houseboat, 2 Nights Pahalgam riverside resort",
    transport:
      "Private air-conditioned SUV / Innova Crysta (AC switched off in steep hill ascents as per local norms)",
    mealsSummary: "Daily Breakfast & Dinner (MAPAI) included",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "1-hour private Shikara ride on Dal Lake",
      "Mughal Gardens: Nishat Bagh, Shalimar Bagh & Chashme Shahi",
      "Day excursion to Gulmarg meadows & Gondola base",
      "Pahalgam Aru & Betaab Valley scenic circuit",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Srinagar & Dal Lake Shikara",
        location: "Srinagar",
        description:
          "Meet our local representative at Srinagar Airport and transfer to your heritage houseboat. Late afternoon, enjoy a serene 1-hour Shikara glide past floating gardens and wooden markets.",
        meals: "Dinner",
        stay: "Deluxe Houseboat, Dal Lake",
      },
      {
        day: 2,
        title: "Srinagar to Pahalgam via Saffron Fields",
        location: "Pahalgam",
        description:
          "Drive through Pampore's saffron fields and Awantipora ruins toward Pahalgam. Check into your riverside resort and spend the evening walking along the Lidder River.",
        meals: "Breakfast & Dinner",
        stay: "Riverside Resort, Pahalgam",
      },
      {
        day: 3,
        title: "Aru, Betaab & Chandanwari Valleys",
        location: "Pahalgam",
        description:
          "Explore the pine-lined meadows of Aru Valley and cinematic Betaab Valley via local union cab. Afternoon free for leisure or optional pony rides to Baisaran.",
        meals: "Breakfast & Dinner",
        stay: "Riverside Resort, Pahalgam",
      },
      {
        day: 4,
        title: "Pahalgam to Gulmarg Alpine Meadows",
        location: "Gulmarg",
        description:
          "Ascend into the bowl-shaped meadow of Gulmarg. Enjoy panoramic Himalayan vistas and optional Gulmarg Gondola ride (Phase 1 & 2) before returning to Srinagar for the evening.",
        meals: "Breakfast & Dinner",
        stay: "4-Star Hotel, Srinagar",
      },
      {
        day: 5,
        title: "Sonamarg Golden Meadow Excursion",
        location: "Sonamarg",
        description:
          "Full-day scenic drive along the Sindh River to Sonamarg, framed by glaciers and towering peaks. Return to Srinagar for local handicraft and Pashmina browsing.",
        meals: "Breakfast & Dinner",
        stay: "4-Star Hotel, Srinagar",
      },
      {
        day: 6,
        title: "Mughal Gardens & Departure",
        location: "Srinagar",
        description:
          "Morning visit to Nishat Bagh and Shankaracharya Temple viewpoint, followed by a timely transfer to Srinagar Airport for your onward flight.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "5 nights accommodation on twin-sharing basis",
      "Daily breakfast and dinner at hotels & houseboat",
      "Private vehicle for all transfers and sightseeing",
      "1-hour private Shikara ride on Dal Lake",
      "All toll taxes, parking fees, and driver allowances",
    ],
    exclusions: [
      "Airfare or train tickets to/from Srinagar",
      "Gulmarg Gondola tickets & local union cabs in Pahalgam/Sonamarg",
      "Monument entry fees, pony rides, and personal expenses",
      "Travel insurance and 5% GST as applicable",
    ],
    cancellationPolicy: [
      "30+ days before departure: 90% refundable (excluding non-refundable flight/permit bookings)",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable; date rescheduling subject to hotel partner approval",
    ],
    reviews: [
      {
        author: "Kulkarni Family",
        city: "Pune",
        rating: 5,
        comment:
          "Smooth airport pickup, clean houseboat, and a very attentive driver throughout our 6-day trip.",
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: "kerala-backwaters-tea-hills",
    title: "Kerala Backwaters, Munnar Tea Hills & Kochi",
    destinationSlug: "kerala",
    destinationName: "Kerala",
    scope: "India",
    category: "Honeymoon Packages",
    duration: "5 Nights / 6 Days",
    days: 6,
    nights: 5,
    startingPriceInr: 26900,
    shortDescription:
      "Misty tea estates in Munnar, spice trails in Thekkady, and an overnight private houseboat in Alleppey.",
    overview:
      "Crafted for couples and nature lovers, this route traces Kerala's lush Western Ghats before descending to the tranquil emerald canals of Alleppey and Fort Kochi's historic waterfront.",
    departureInfo:
      "Daily flexible departures · Arrival & departure at Cochin International Airport (COK)",
    accommodation:
      "2 Nights Munnar boutique hill resort, 1 Night Thekkady nature lodge, 1 Night Private Alleppey Houseboat, 1 Night Fort Kochi heritage stay",
    transport: "Private air-conditioned sedan or SUV with English/Hindi-speaking chauffeur",
    mealsSummary: "Daily Breakfast + All Meals on Houseboat (Lunch, Tea/Snacks, Dinner)",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Private 1-bedroom Deluxe Houseboat in Alleppey",
      "Munnar Tea Museum, Mattupetty Dam & Top Station views",
      "Guided spice plantation walk in Thekkady",
      "Fort Kochi Chinese Fishing Nets & heritage walk",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kochi & Drive to Munnar",
        location: "Munnar",
        description:
          "Welcome at Cochin Airport and scenic ascent into the Western Ghats, pausing at Cheeyappara and Valara waterfalls before checking into your Munnar hill resort.",
        meals: "Dinner",
        stay: "Boutique Resort, Munnar",
      },
      {
        day: 2,
        title: "Munnar Tea Plantations & Viewpoints",
        location: "Munnar",
        description:
          "Visit Eravikulam National Park (subject to seasonal opening), Tea Museum, Mattupetty Dam, and Echo Point.",
        meals: "Breakfast",
        stay: "Boutique Resort, Munnar",
      },
      {
        day: 3,
        title: "Munnar to Thekkady Spice Country",
        location: "Thekkady",
        description:
          "Drive through cardamom hills to Thekkady. Tour an aromatic spice plantation and enjoy an optional Kathakali cultural performance in the evening.",
        meals: "Breakfast",
        stay: "Nature Lodge, Thekkady",
      },
      {
        day: 4,
        title: "Alleppey Private Houseboat Cruise",
        location: "Alleppey",
        description:
          "Board your private kettuvallam houseboat at noon. Glide past paddy fields, village churches, and coconut groves with freshly prepared Kerala cuisine on board.",
        meals: "Breakfast, Lunch & Dinner",
        stay: "Private Deluxe Houseboat, Alleppey",
      },
      {
        day: 5,
        title: "Alleppey to Fort Kochi Heritage",
        location: "Fort Kochi",
        description:
          "Disembark after breakfast and drive to Fort Kochi. Explore Jew Town, Mattancherry Palace, St. Francis Church, and sunset Chinese Fishing Nets.",
        meals: "Breakfast",
        stay: "Heritage Hotel, Fort Kochi",
      },
      {
        day: 6,
        title: "Kochi Departure",
        location: "Kochi",
        description:
          "Leisurely morning coffee before transfer to Cochin Airport or Ernakulam Junction.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "5 nights accommodation including 1 night private houseboat",
      "Daily breakfast + full board during houseboat cruise",
      "Private AC vehicle for entire itinerary",
      "All tolls, parking, and driver allowances",
    ],
    exclusions: [
      "Flights or rail tickets",
      "Entry tickets to parks, museums, and cultural shows",
      "Lunches & dinners outside the houseboat stay",
      "5% GST & personal expenses",
    ],
    cancellationPolicy: [
      "30+ days before departure: 90% refundable",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [
      {
        author: "Rohan D.",
        city: "Mumbai",
        rating: 5,
        comment:
          "The houseboat crew was wonderful and Munnar's boutique stay had incredible valley views.",
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: "ladakh-pangong-nubra-expedition",
    title: "Ladakh High Passes, Nubra & Pangong Expedition",
    destinationSlug: "ladakh",
    destinationName: "Ladakh",
    scope: "India",
    category: "Adventure Trips",
    isGroupTour: true,
    duration: "6 Nights / 7 Days",
    days: 7,
    nights: 6,
    startingPriceInr: 32900,
    shortDescription:
      "Properly acclimatized Leh itinerary covering Khardung La, Nubra's Hunder dunes, and Pangong Tso.",
    overview:
      "Experience the dramatic high-altitude landscapes of Ladakh with built-in acclimatization, reliable SUV support, and handpicked boutique camps in Nubra and Pangong.",
    departureInfo:
      "Fixed Group Departures & Private Custom Dates (May – September) · Leh Airport (IXL) arrival",
    accommodation:
      "3 Nights Leh boutique hotel, 2 Nights Nubra Valley deluxe camp, 1 Night Pangong lakeside cottage",
    transport: "Innova / Xylo / Tempo Traveller for group departures with experienced mountain drivers",
    mealsSummary: "Daily Breakfast & Dinner included",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Full Day 1 rest in Leh for safe altitude acclimatization",
      "Khardung La Pass & Hunder double-humped camel dunes",
      "Pangong Tso via Shyok river route",
      "Thiksey Monastery & Shanti Stupa sunset",
    ],
    itinerary: [
      {
        day: 1,
        title: "Leh Arrival & Acclimatization Rest",
        location: "Leh",
        description:
          "Airport pickup and complete rest at your hotel to acclimatize to 11,500 ft. Short evening stroll around Leh Market if feeling comfortable.",
        meals: "Dinner",
        stay: "Boutique Hotel, Leh",
      },
      {
        day: 2,
        title: "Sham Valley, Sangam & Hall of Fame",
        location: "Leh",
        description:
          "Gentle sightseeing to Magnetic Hill, Indus-Zanskar Sangam confluence, Pathar Sahib Gurudwara, and Shanti Stupa.",
        meals: "Breakfast & Dinner",
        stay: "Boutique Hotel, Leh",
      },
      {
        day: 3,
        title: "Leh to Nubra Valley via Khardung La",
        location: "Nubra Valley",
        description:
          "Cross Khardung La Pass into the sweeping Shyok valley. Visit Diskit Monastery's towering Maitreya Buddha and Hunder silver sand dunes.",
        meals: "Breakfast & Dinner",
        stay: "Deluxe Camp, Hunder",
      },
      {
        day: 4,
        title: "Turtuk Heritage Village Excursion",
        location: "Turtuk",
        description:
          "Day trip to India's northernmost Balti village of Turtuk, known for apricot orchards and wooden bridges, returning to Hunder by evening.",
        meals: "Breakfast & Dinner",
        stay: "Deluxe Camp, Hunder",
      },
      {
        day: 5,
        title: "Nubra to Pangong Tso via Shyok",
        location: "Pangong Tso",
        description:
          "Scenic drive tracing the Shyok River to Pangong Lake. Watch the high-altitude water shift from turquoise to deep cobalt at dusk.",
        meals: "Breakfast & Dinner",
        stay: "Lakeside Cottage, Pangong",
      },
      {
        day: 6,
        title: "Pangong Sunrise to Leh via Chang La",
        location: "Leh",
        description:
          "Wake up to sunrise over Pangong Tso, then cross Chang La Pass back to Leh, stopping at Thiksey Monastery.",
        meals: "Breakfast & Dinner",
        stay: "Boutique Hotel, Leh",
      },
      {
        day: 7,
        title: "Leh Departure",
        location: "Leh",
        description: "Early morning transfer to Leh Airport for your flight home.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "6 nights accommodation with oxygen cylinder backup in vehicle",
      "Inner Line Permits & Ladakh environmental fees",
      "Daily breakfast & dinner",
      "All transfers & sightseeing by mountain-equipped vehicle",
    ],
    exclusions: [
      "Flights to/from Leh",
      "Lunches, camel rides, monastery entry fees",
      "Personal travel insurance & 5% GST",
    ],
    cancellationPolicy: [
      "30+ days before departure: 90% refundable",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [
      {
        author: "Vikram S.",
        city: "Delhi",
        rating: 5,
        comment:
          "Having Day 1 strictly for rest made all the difference. Everything from permits to camps was spotless.",
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: "royal-rajasthan-heritage-group-tour",
    title: "Royal Rajasthan Heritage & Desert Group Tour",
    destinationSlug: "rajasthan",
    destinationName: "Rajasthan",
    scope: "India",
    category: "Group Tours",
    isGroupTour: true,
    duration: "6 Nights / 7 Days",
    days: 7,
    nights: 6,
    startingPriceInr: 29500,
    shortDescription:
      "Jaipur's pink palaces, Jodhpur's Mehrangarh Fort, and Udaipur's lakeside havelis with an experienced tour captain.",
    overview:
      "A thoughtfully paced small-group journey through Rajasthan's royal capitals, combining iconic forts with heritage haveli stays and authentic Rajasthani hospitality.",
    departureInfo:
      "Monthly Group Departures (Oct – Mar) · Starts in Jaipur, ends in Udaipur (customizable)",
    accommodation: "4-Star Heritage Hotels & Boutique Havelis",
    transport: "Luxury AC Pushback Coach (Group) or Private Innova (Custom)",
    mealsSummary: "Daily Breakfast & 6 Dinners including 1 Heritage Cultural Dinner",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Amer Fort & City Palace guided tour in Jaipur",
      "Mehrangarh Fort & Blue City walk in Jodhpur",
      "Ranakpur Jain Temple marble architecture en route",
      "Lake Pichola sunset boat ride in Udaipur",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Jaipur & Evening Welcome",
        location: "Jaipur",
        description:
          "Arrive in Jaipur, check into your heritage hotel, and enjoy an evening orientation with your tour captain followed by traditional Rajasthani dinner.",
        meals: "Dinner",
        stay: "Heritage Hotel, Jaipur",
      },
      {
        day: 2,
        title: "Amer Fort, Hawa Mahal & Pink City",
        location: "Jaipur",
        description:
          "Morning ascent to Amer Fort, photo stop at Jal Mahal, and afternoon visits to City Palace, Jantar Mantar, and Hawa Mahal.",
        meals: "Breakfast & Dinner",
        stay: "Heritage Hotel, Jaipur",
      },
      {
        day: 3,
        title: "Jaipur to Jodhpur via Ajmer/Pushkar",
        location: "Jodhpur",
        description:
          "Drive west toward the Marwar region, stopping briefly at Pushkar Lake before arriving in Jodhpur by evening.",
        meals: "Breakfast & Dinner",
        stay: "4-Star Hotel, Jodhpur",
      },
      {
        day: 4,
        title: "Mehrangarh Fort & Jaswant Thada",
        location: "Jodhpur",
        description:
          "Explore towering Mehrangarh Fort, Jaswant Thada cenotaph, and Clock Tower spice bazaars.",
        meals: "Breakfast & Dinner",
        stay: "4-Star Hotel, Jodhpur",
      },
      {
        day: 5,
        title: "Jodhpur to Udaipur via Ranakpur",
        location: "Udaipur",
        description:
          "Journey through the Aravalli hills with a stop at the intricately carved Ranakpur Jain Temples before reaching the City of Lakes.",
        meals: "Breakfast & Dinner",
        stay: "Lakeside Hotel, Udaipur",
      },
      {
        day: 6,
        title: "Udaipur Palaces & Lake Pichola Cruise",
        location: "Udaipur",
        description:
          "Visit City Palace, Jagdish Temple, and Saheliyon-ki-Bari, capped off with a golden-hour boat cruise on Lake Pichola.",
        meals: "Breakfast & Dinner",
        stay: "Lakeside Hotel, Udaipur",
      },
      {
        day: 7,
        title: "Udaipur Departure",
        location: "Udaipur",
        description: "Morning transfer to Udaipur Airport or Railway Station.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "6 nights heritage/4-star accommodation",
      "Daily breakfast & dinner",
      "AC coach/vehicle & dedicated tour captain for group departures",
      "Lake Pichola shared boat ride",
    ],
    exclusions: [
      "Air/rail fare, monument entry tickets & camera fees",
      "Lunches and personal expenses",
      "5% GST",
    ],
    cancellationPolicy: [
      "30+ days before departure: 90% refundable",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [
      {
        author: "Nair Couple",
        city: "Bengaluru",
        rating: 5,
        comment:
          "Well-organized group departure with great hotel choices in Jaipur and Udaipur.",
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: "andaman-island-lagoon-escape",
    title: "Andaman Turquoise Islands & Havelock Escape",
    destinationSlug: "andaman",
    destinationName: "Andaman",
    scope: "India",
    category: "Luxury Holidays",
    duration: "5 Nights / 6 Days",
    days: 6,
    nights: 5,
    startingPriceInr: 34900,
    shortDescription:
      "Beachfront resorts on Havelock & Neil Islands, Makruzz ferry transfers, and Radhanagar Beach sunsets.",
    overview:
      "Unwind across India's clearest island waters with seamless inter-island catamaran ferries, beachfront resort stays, and guided reef snorkeling.",
    departureInfo:
      "Daily departures · Port Blair Airport (IXZ) arrival & departure",
    accommodation:
      "2 Nights Port Blair boutique hotel, 2 Nights Havelock beachfront resort, 1 Night Neil Island resort",
    transport: "Private AC cabs on each island + Premium Makruzz/Nautika high-speed ferries",
    mealsSummary: "Daily Breakfast included",
    image:
      "https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Sunset at Radhanagar Beach (Asia's finest shoreline)",
      "Elephant Beach coral reef snorkeling",
      "Neil Island Natural Bridge & Bharatpur Beach",
      "Cellular Jail Light & Sound Show",
    ],
    itinerary: [
      {
        day: 1,
        title: "Port Blair Arrival & Cellular Jail",
        location: "Port Blair",
        description:
          "Airport pickup, hotel check-in, Corbyn's Cove Beach visit, and evening Sound & Light Show at historic Cellular Jail.",
        meals: "None (Arrival Day)",
        stay: "Boutique Hotel, Port Blair",
      },
      {
        day: 2,
        title: "Ferry to Havelock & Radhanagar Beach",
        location: "Havelock Island",
        description:
          "Morning high-speed ferry to Havelock Island. Afternoon leisure followed by sunset at Radhanagar Beach.",
        meals: "Breakfast",
        stay: "Beachfront Resort, Havelock",
      },
      {
        day: 3,
        title: "Elephant Beach Reef Excursion",
        location: "Havelock Island",
        description:
          "Speedboat transfer to Elephant Beach for complimentary introductory snorkeling amid vibrant shallow corals.",
        meals: "Breakfast",
        stay: "Beachfront Resort, Havelock",
      },
      {
        day: 4,
        title: "Havelock to Neil Island",
        location: "Neil Island",
        description:
          "Ferry to serene Neil Island. Visit Laxmanpur Beach for sunset and explore the Natural Rock Bridge.",
        meals: "Breakfast",
        stay: "Island Resort, Neil Island",
      },
      {
        day: 5,
        title: "Return to Port Blair",
        location: "Port Blair",
        description:
          "Morning visit to Bharatpur Beach before boarding the afternoon ferry back to Port Blair.",
        meals: "Breakfast",
        stay: "Boutique Hotel, Port Blair",
      },
      {
        day: 6,
        title: "Port Blair Departure",
        location: "Port Blair",
        description: "Transfer to Veer Savarkar Airport for your flight home.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "5 nights resort & hotel accommodation",
      "Daily breakfast",
      "Private AC island transfers & inter-island premium ferry tickets",
      "Cellular Jail & Elephant Beach boat tickets",
    ],
    exclusions: [
      "Flights to/from Port Blair",
      "Scuba diving, sea walk, lunches & dinners",
      "5% GST",
    ],
    cancellationPolicy: [
      "30+ days before departure: 90% refundable (ferry cancellation charges apply)",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [
      {
        author: "Mehta Family",
        city: "Ahmedabad",
        rating: 5,
        comment:
          "Every ferry transfer and resort check-in was timed to perfection. Radhanagar Beach was unforgettable.",
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: "meghalaya-living-roots-waterfalls",
    title: "Meghalaya Living Root Bridges & Crystal Rivers",
    destinationSlug: "meghalaya",
    destinationName: "Meghalaya",
    scope: "India",
    category: "Adventure Trips",
    duration: "5 Nights / 6 Days",
    days: 6,
    nights: 5,
    startingPriceInr: 25900,
    shortDescription:
      "Walk Nongriat's living root bridges, boat on Dawki's glass river, and explore Cherrapunji's misty canyons.",
    overview:
      "An immersive Northeast India journey through Shillong, Sohra (Cherrapunji), Mawlynnong, and Dawki with curated eco-stays and local Khasi guides.",
    departureInfo:
      "Weekly & Custom Departures · Guwahati Airport (GAU) arrival & departure",
    accommodation: "Boutique Hotels in Shillong & Eco-Resorts in Cherrapunji",
    transport: "Private AC Innova / SUV with experienced hill driver",
    mealsSummary: "Daily Breakfast included",
    image:
      "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Umngot River boating at Dawki",
      "Double-Decker Living Root Bridge trek (Nongriat)",
      "Nohkalikai Falls, Seven Sisters Falls & Mawsmai Caves",
      "Laitlum Canyon & Mawlynnong Cleanest Village",
    ],
    itinerary: [
      {
        day: 1,
        title: "Guwahati to Shillong via Umiam Lake",
        location: "Shillong",
        description:
          "Arrive at Guwahati and drive into the Khasi Hills, stopping at Umiam Lake viewpoint before checking into Shillong.",
        meals: "None",
        stay: "Boutique Hotel, Shillong",
      },
      {
        day: 2,
        title: "Laitlum Canyon & Shillong to Cherrapunji",
        location: "Cherrapunji",
        description:
          "Morning views at dramatic Laitlum Canyon, then drive to Sohra visiting Elephant Falls and Mawkdok Dympep Valley.",
        meals: "Breakfast",
        stay: "Eco Resort, Cherrapunji",
      },
      {
        day: 3,
        title: "Nongriat Double-Decker Root Bridge Trek",
        location: "Nongriat",
        description:
          "Guided descent of 3,500 stone steps through lush rainforest to the iconic Double-Decker Living Root Bridge and Rainbow Falls.",
        meals: "Breakfast",
        stay: "Eco Resort, Cherrapunji",
      },
      {
        day: 4,
        title: "Cherrapunji Waterfalls to Dawki & Mawlynnong",
        location: "Shillong",
        description:
          "Visit Nohkalikai Falls and Mawsmai Caves, then head to Dawki's crystal-clear Umngot River and Mawlynnong Village before returning to Shillong.",
        meals: "Breakfast",
        stay: "Boutique Hotel, Shillong",
      },
      {
        day: 5,
        title: "Shillong Heritage & Krang Suri / Police Bazar",
        location: "Shillong",
        description:
          "Explore Don Bosco Museum, Ward's Lake, and Shillong's lively cafés and local markets.",
        meals: "Breakfast",
        stay: "Boutique Hotel, Shillong",
      },
      {
        day: 6,
        title: "Shillong to Guwahati Departure",
        location: "Guwahati",
        description:
          "Morning drive back to Guwahati Airport (optional Kamakhya Temple stop if flight timing permits).",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "5 nights accommodation with daily breakfast",
      "Private vehicle for all transfers & sightseeing",
      "Local guide for Nongriat Root Bridge trek",
    ],
    exclusions: [
      "Flights to/from Guwahati",
      "Boating fees at Dawki & monument entry tickets",
      "Lunches, dinners & 5% GST",
    ],
    cancellationPolicy: [
      "30+ days before departure: 90% refundable",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [
      {
        author: "Ananya P.",
        city: "Kolkata",
        rating: 5,
        comment:
          "Dawki's river and the Nongriat trek were highlights of the year. Great local guide support.",
      },
    ],
    featuredOnHome: true,
  },
  {
    slug: "uttarakhand-rishikesh-nainital-sanctuary",
    title: "Rishikesh Ganga Aarti & Kumaon Lakes Retreat",
    destinationSlug: "uttarakhand",
    destinationName: "Uttarakhand",
    scope: "India",
    category: "Spiritual Journeys",
    duration: "4 Nights / 5 Days",
    days: 5,
    nights: 4,
    startingPriceInr: 19800,
    shortDescription:
      "Evening Ganga Aarti in Rishikesh, serene temple trails in Haridwar, and peaceful Himalayan foothill stays.",
    overview:
      "A restorative spiritual and nature journey blending sacred river ghats in Haridwar and Rishikesh with forested hill retreats in Mussoorie.",
    departureInfo: "Daily departures from Delhi NCR / Dehradun Airport (DED)",
    accommodation: "4-Star Riverside Retreat in Rishikesh & Hill Resort in Mussoorie",
    transport: "Private AC Sedan / Innova",
    mealsSummary: "Daily Breakfast & Vegetarian Sattvic Dinner",
    image:
      "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Evening Ganga Aarti at Parmarth Niketan & Har Ki Pauri",
      "Laxman Jhula, Ram Jhula & Beatles Ashram",
      "Mussoorie Camel's Back Road & Lal Tibba sunrise",
    ],
    itinerary: [
      {
        day: 1,
        title: "Delhi / Dehradun to Haridwar & Rishikesh",
        location: "Rishikesh",
        description:
          "Arrive and transfer to Rishikesh. Attend the soulful evening Ganga Aarti at Triveni Ghat or Parmarth Niketan.",
        meals: "Dinner",
        stay: "Riverside Retreat, Rishikesh",
      },
      {
        day: 2,
        title: "Rishikesh Ashrams & Spiritual Trails",
        location: "Rishikesh",
        description:
          "Morning yoga session, visit Ram Jhula, Parmarth Niketan, and the serene Beatles Ashram overlooking the Ganges.",
        meals: "Breakfast & Dinner",
        stay: "Riverside Retreat, Rishikesh",
      },
      {
        day: 3,
        title: "Rishikesh to Mussoorie Queen of Hills",
        location: "Mussoorie",
        description:
          "Scenic drive to Mussoorie. Evening stroll along Mall Road and Camel's Back Road.",
        meals: "Breakfast & Dinner",
        stay: "Hill Resort, Mussoorie",
      },
      {
        day: 4,
        title: "Lal Tibba, Kempty & Company Garden",
        location: "Mussoorie",
        description:
          "Visit Landour's cedar-lined lanes, Lal Tibba viewpoint, and Kempty Falls.",
        meals: "Breakfast & Dinner",
        stay: "Hill Resort, Mussoorie",
      },
      {
        day: 5,
        title: "Return to Dehradun / Delhi",
        location: "Departure",
        description: "Morning departure transfer after breakfast.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "4 nights accommodation with breakfast & dinner",
      "Private AC transport throughout",
      "All tolls, parking, and driver allowances",
    ],
    exclusions: [
      "Air/rail tickets, optional rafting fees, entry tickets & 5% GST",
    ],
    cancellationPolicy: [
      "30+ days before departure: 90% refundable",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [
      {
        author: "Joshi Family",
        city: "Nagpur",
        rating: 5,
        comment:
          "Ideal pace for our parents—peaceful Ganga Aarti arrangements and very clean hotels.",
      },
    ],
  },
  {
    slug: "goa-konkan-weekend-getaway",
    title: "South Goa Coastal Calm & Heritage Weekend",
    destinationSlug: "goa",
    destinationName: "Goa",
    scope: "India",
    category: "Weekend Getaways",
    duration: "3 Nights / 4 Days",
    days: 4,
    nights: 3,
    startingPriceInr: 16500,
    shortDescription:
      "Tranquil South Goa beaches, Fontainhas Latin Quarter walk, and a sunset Mandovi cruise.",
    overview:
      "A quick, rejuvenating 4-day coastal escape pairing South Goa's quiet palm-fringed resorts with Panjim's heritage lanes.",
    departureInfo: "Year-round departures · Goa Dabolim (GOI) or Mopa (GOX) Airport",
    accommodation: "4-Star South Goa Beach Resort",
    transport: "Private AC Sedan for airport transfers & 1 full-day heritage tour",
    mealsSummary: "Daily Breakfast included",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Private beach-access resort in Benaulim / Colva",
      "Fontainhas & Old Goa Basilica guided tour",
      "Optional spice plantation & Mandovi cruise",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & South Goa Beach Leisure",
        location: "South Goa",
        description: "Airport pickup and check-in to your coastal resort. Sunset walk along Benaulim Beach.",
        meals: "None",
        stay: "Beach Resort, South Goa",
      },
      {
        day: 2,
        title: "Old Goa Churches & Fontainhas Walk",
        location: "Panjim",
        description:
          "Visit Basilica of Bom Jesus, Se Cathedral, and stroll Fontainhas' colourful Portuguese lanes.",
        meals: "Breakfast",
        stay: "Beach Resort, South Goa",
      },
      {
        day: 3,
        title: "Palolem Cove & Cabo de Rama Fort",
        location: "South Goa",
        description:
          "Relaxed day exploring Cabo de Rama clifftop views and Palolem's crescent bay.",
        meals: "Breakfast",
        stay: "Beach Resort, South Goa",
      },
      {
        day: 4,
        title: "Departure",
        location: "Goa",
        description: "Morning checkout and airport drop.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "3 nights resort stay with daily breakfast",
      "Return airport transfers & 2 days local sightseeing",
    ],
    exclusions: ["Flights, water sports, meals not listed & 5% GST"],
    cancellationPolicy: [
      "15+ days before departure: 80% refundable",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [],
  },
  {
    slug: "maharashtra-sahyadri-corporate-retreat",
    title: "Sahyadri Hills & Mahabaleshwar Corporate Offsite",
    destinationSlug: "maharashtra",
    destinationName: "Maharashtra",
    scope: "India",
    category: "Corporate Trips",
    duration: "2 Nights / 3 Days",
    days: 3,
    nights: 2,
    startingPriceInr: 12900,
    shortDescription:
      "Executive hillside resort stay with conference facilities, team-building trails, and curated dining.",
    overview:
      "Tailored for corporate teams from Mumbai and Pune seeking a refreshing Sahyadri retreat with seamless coach logistics, AV-equipped meeting spaces, and guided outdoor activities.",
    departureInfo: "Custom group dates · Coach pickup from Mumbai or Pune",
    accommodation: "4-Star / 5-Star Hill Resort in Mahabaleshwar or Lonavala",
    transport: "Luxury AC Volvo / Tempo Traveller fleet",
    mealsSummary: "All Meals (Breakfast, Lunch, Hi-Tea & Gala Dinner)",
    image:
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Dedicated conference hall & AV setup",
      "Morning nature trail & team-building activities",
      "Mapro Garden & Panchgani Table Land visit",
    ],
    itinerary: [
      {
        day: 1,
        title: "Coach Departure & Strategy Session",
        location: "Mahabaleshwar",
        description:
          "Morning departure from Pune/Mumbai, resort check-in, afternoon townhall session, and bonfire networking dinner.",
        meals: "Lunch, Hi-Tea & Dinner",
        stay: "Hill Resort, Mahabaleshwar",
      },
      {
        day: 2,
        title: "Team Trail, Sightseeing & Gala Evening",
        location: "Panchgani & Mahabaleshwar",
        description:
          "Guided morning ridge walk, Arthur's Seat & Table Land excursion, and evening awards gala.",
        meals: "Breakfast, Lunch & Gala Dinner",
        stay: "Hill Resort, Mahabaleshwar",
      },
      {
        day: 3,
        title: "Strawberry Farms & Return",
        location: "Return",
        description: "Leisurely breakfast, Mapro Garden stop, and comfortable coach return.",
        meals: "Breakfast & Lunch",
        stay: "Departure",
      },
    ],
    inclusions: [
      "2 nights twin-sharing resort stay",
      "All meals + conference hall usage",
      "Round-trip AC luxury coach from Mumbai/Pune",
    ],
    exclusions: ["Personal expenses, extra AV equipment & applicable GST"],
    cancellationPolicy: [
      "30+ days before departure: 85% refundable",
      "15–29 days before departure: 50% of package cost",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [],
  },
  {
    slug: "gokarna-karwar-coastal-trail",
    title: "Gokarna & Karwar Crescent Beaches Retreat",
    destinationSlug: "gokarna",
    destinationName: "Gokarna",
    scope: "India",
    category: "Beach Holidays",
    duration: "3 Nights / 4 Days",
    days: 4,
    nights: 3,
    startingPriceInr: 18500,
    shortDescription:
      "Beach-hopping trails across Om, Kudle & Paradise beaches paired with peaceful coastal resort stays.",
    overview:
      "Designed for travellers seeking uncrowded Arabian Sea beaches, scenic cliff walks, and relaxed coastal evenings without the rush of crowded boardwalks.",
    departureInfo: "Year-round custom departures · Arrival via Goa (GOI/GOX) or Hubballi (HBX)",
    accommodation: "Boutique Beachfront Cottages in Gokarna",
    transport: "Private AC Sedan / SUV for transfers & coastal sightseeing",
    mealsSummary: "Daily Breakfast included",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Guided coastal walk connecting Kudle, Om & Half Moon beaches",
      "Longtail boat ride to secluded Paradise Beach",
      "Mirjan Fort & Honnavar mangrove boardwalk stop",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Kudle Beach Sunset",
        location: "Gokarna",
        description:
          "Transfer from Goa or Hubballi to your Gokarna seaside retreat. Spend the evening unwinding along Kudle Beach.",
        meals: "None",
        stay: "Seaside Resort, Gokarna",
      },
      {
        day: 2,
        title: "Five-Beach Coastal Trail & Boat Ride",
        location: "Gokarna",
        description:
          "Morning trail across Kudle, Om, and Half Moon beaches, returning by local boat past dolphin-spotting coves.",
        meals: "Breakfast",
        stay: "Seaside Resort, Gokarna",
      },
      {
        day: 3,
        title: "Mirjan Fort & Honnavar Mangrove Walk",
        location: "Karwar / Honnavar",
        description:
          "Half-day excursion to moss-lined Mirjan Fort and peaceful Sharavati backwater boardwalk.",
        meals: "Breakfast",
        stay: "Seaside Resort, Gokarna",
      },
      {
        day: 4,
        title: "Departure",
        location: "Gokarna",
        description: "Morning coastal breakfast and return transfer.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "3 nights beachfront stay with daily breakfast",
      "Private AC transfers & local beach-hop boat excursion",
    ],
    exclusions: ["Flights/train tickets, lunches, dinners & 5% GST"],
    cancellationPolicy: [
      "21+ days before departure: 85% refundable",
      "0–20 days before departure: Non-refundable",
    ],
    reviews: [],
    featuredOnHome: false,
  },
  {
    slug: "lakshadweep-coral-lagoon-getaway",
    title: "Lakshadweep Coral Lagoons & Agatti Escape",
    destinationSlug: "lakshadweep",
    destinationName: "Lakshadweep",
    scope: "India",
    category: "Beach Holidays",
    duration: "4 Nights / 5 Days",
    days: 5,
    nights: 4,
    startingPriceInr: 39900,
    shortDescription:
      "Crystal-clear lagoons in Agatti, Bangaram sandbank excursions, and coral reef snorkeling with permits handled.",
    overview:
      "Experience one of India's cleanest coral island archipelagos with entry permits, Agatti airport transfers, and lagoon boat excursions seamlessly coordinated.",
    departureInfo: "Seasonal departures (Oct – May) · Arrival at Agatti Airport (AGX) via Kochi",
    accommodation: "4 Nights Beachfront Island Resort / Cottage on Agatti",
    transport: "Airport transfers & inter-island lagoon speedboats",
    mealsSummary: "All Meals (Breakfast, Lunch & Dinner) included",
    image:
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "Lakshadweep entry permit & heritage clearance arranged",
      "Full-day Bangaram & Thinnakara sandbank boat trip",
      "Snorkeling & glass-bottom coral reef viewing",
    ],
    itinerary: [
      {
        day: 1,
        title: "Agatti Arrival & Lagoon Orientation",
        location: "Agatti Island",
        description:
          "Fly over turquoise coral atolls into Agatti Airport. Transfer to your beachfront cottage and enjoy sunset on the lagoon.",
        meals: "Lunch & Dinner",
        stay: "Beachfront Cottage, Agatti",
      },
      {
        day: 2,
        title: "Bangaram & Thinnakara Island Excursion",
        location: "Bangaram",
        description:
          "Speedboat excursion across emerald lagoons to Bangaram and Thinnakara's powdery white sandbanks.",
        meals: "Breakfast, Lunch & Dinner",
        stay: "Beachfront Cottage, Agatti",
      },
      {
        day: 3,
        title: "Kalpitti Reef Snorkeling & Kayaking",
        location: "Kalpitti",
        description:
          "Guided shallow-water snorkeling and glass-bottom boat viewing over vibrant coral gardens.",
        meals: "Breakfast, Lunch & Dinner",
        stay: "Beachfront Cottage, Agatti",
      },
      {
        day: 4,
        title: "Island Leisure & Sunset Shore Walk",
        location: "Agatti Island",
        description: "Unhurried day by the beach with optional kayaking or scuba sessions.",
        meals: "Breakfast, Lunch & Dinner",
        stay: "Beachfront Cottage, Agatti",
      },
      {
        day: 5,
        title: "Agatti Departure",
        location: "Agatti",
        description: "Morning transfer to Agatti Airport for your return flight to Kochi.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "4 nights beachfront stay with all meals",
      "Lakshadweep entry permit processing & lagoon boat excursions",
      "Agatti airport pickup & drop",
    ],
    exclusions: ["Flights to/from Agatti, scuba certification dives & 5% GST"],
    cancellationPolicy: [
      "30+ days before departure: 85% refundable (permit fees non-refundable)",
      "0–29 days before departure: Non-refundable",
    ],
    reviews: [],
    featuredOnHome: false,
  },
  {
    slug: "pondicherry-french-quarter-coast",
    title: "Pondicherry French Quarter & Serenity Beach",
    destinationSlug: "pondicherry",
    destinationName: "Pondicherry",
    scope: "India",
    category: "Beach Holidays",
    duration: "3 Nights / 4 Days",
    days: 4,
    nights: 3,
    startingPriceInr: 17200,
    shortDescription:
      "White Town heritage walks, sunrise along Promenade Beach, and boat rides to Chunnambar Paradise Island.",
    overview:
      "A breezy coastal break combining Pondicherry's pastel colonial streets and coastal cafés with quiet mornings along Serenity and Paradise beaches.",
    departureInfo: "Year-round departures · Arrival via Chennai Airport (MAA) or Pondicherry",
    accommodation: "3 Nights White Town Heritage Boutique Hotel",
    transport: "Private AC Sedan / SUV from Chennai & local sightseeing",
    mealsSummary: "Daily Breakfast included",
    image:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80",
    ],
    highlights: [
      "White Town colonial boulevard & café walk",
      "Paradise Beach boat ride from Chunnambar Boathouse",
      "Serenity Beach sunrise & Auroville visit",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chennai to Pondicherry & Promenade Evening",
        location: "Pondicherry",
        description:
          "Scenic East Coast Road drive from Chennai. Evening stroll along Rock / Promenade Beach.",
        meals: "None",
        stay: "Boutique Hotel, White Town",
      },
      {
        day: 2,
        title: "White Town Heritage & Paradise Beach",
        location: "Pondicherry",
        description:
          "Morning walk through White Town's bougainvillea-draped streets, followed by an afternoon boat trip to Paradise Beach.",
        meals: "Breakfast",
        stay: "Boutique Hotel, White Town",
      },
      {
        day: 3,
        title: "Serenity Beach & Auroville",
        location: "Auroville",
        description:
          "Sunrise at Serenity Beach and peaceful visit to Auroville Visitor Centre and local pottery studios.",
        meals: "Breakfast",
        stay: "Boutique Hotel, White Town",
      },
      {
        day: 4,
        title: "Return to Chennai",
        location: "Chennai",
        description: "Morning checkout and drive back to Chennai Airport or station.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
    inclusions: [
      "3 nights boutique hotel stay with breakfast",
      "Private AC transport from Chennai & local sightseeing",
    ],
    exclusions: ["Flights/rail, Chunnambar boat tickets, lunches, dinners & 5% GST"],
    cancellationPolicy: [
      "15+ days before departure: 80% refundable",
      "0–14 days before departure: Non-refundable",
    ],
    reviews: [],
    featuredOnHome: false,
  },
];

export function getPackageBySlug(slug: string): TourPackage | undefined {
  return tourPackages.find((p) => p.slug === slug);
}

export function getPackagesByDestination(destinationSlug: string): TourPackage[] {
  return tourPackages.filter((p) => p.destinationSlug === destinationSlug);
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
