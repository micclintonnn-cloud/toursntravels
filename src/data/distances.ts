export const RATE_PER_KM_INR = 11;

export interface CityPoint {
  name: string;
  lat: number;
  lng: number;
}

export const sourceCities: CityPoint[] = [
  { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { name: "Pune", lat: 18.5204, lng: 73.8567 },
  { name: "Beed", lat: 18.9891, lng: 75.7601 },
  { name: "Chhatrapati Sambhajinagar", lat: 19.8762, lng: 75.3433 },
  { name: "Nashik", lat: 19.9975, lng: 73.7898 },
  { name: "Nagpur", lat: 21.1458, lng: 79.0882 },
  { name: "Delhi NCR", lat: 28.6139, lng: 77.209 },
  { name: "Bengaluru", lat: 12.9716, lng: 77.5946 },
  { name: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
  { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Surat", lat: 21.1702, lng: 72.8311 },
  { name: "Indore", lat: 22.7196, lng: 75.8577 },
];

export interface DestinationGeo {
  lat: number;
  lng: number;
  roadReachable: boolean;
  roadFactor?: number;
  note?: string;
}

export const destinationGeoMap: Record<string, DestinationGeo> = {
  kashmir: { lat: 34.0837, lng: 74.7973, roadReachable: true, roadFactor: 1.28 },
  manali: { lat: 32.2432, lng: 77.1892, roadReachable: true, roadFactor: 1.3 },
  ladakh: { lat: 34.1526, lng: 77.5771, roadReachable: true, roadFactor: 1.35 },
  kerala: { lat: 9.9312, lng: 76.2673, roadReachable: true, roadFactor: 1.25 },
  rajasthan: { lat: 26.9124, lng: 75.7873, roadReachable: true, roadFactor: 1.25 },
  goa: { lat: 15.2993, lng: 74.124, roadReachable: true, roadFactor: 1.26 },
  meghalaya: { lat: 25.5788, lng: 91.8933, roadReachable: true, roadFactor: 1.3 },
  uttarakhand: { lat: 30.0869, lng: 78.2676, roadReachable: true, roadFactor: 1.28 },
  maharashtra: { lat: 17.9307, lng: 73.6477, roadReachable: true, roadFactor: 1.25 },
  gokarna: { lat: 14.5479, lng: 74.3188, roadReachable: true, roadFactor: 1.26 },
  pondicherry: { lat: 11.9416, lng: 79.8083, roadReachable: true, roadFactor: 1.25 },
  andaman: {
    lat: 11.6234,
    lng: 92.7265,
    roadReachable: false,
    note: "Island destination reached by flight/ship; ₹11/km applies to local cab transfers or custom road km.",
  },
  lakshadweep: {
    lat: 10.5667,
    lng: 72.6417,
    roadReachable: false,
    note: "Coral island destination reached by flight/ship; enter custom road km if booking mainland transfers.",
  },
  dubai: {
    lat: 25.2048,
    lng: 55.2708,
    roadReachable: false,
    note: "International destination reached by flight; ₹11/km applies to Indian road routes or airport drop.",
  },
  bali: {
    lat: -8.4095,
    lng: 115.1889,
    roadReachable: false,
    note: "International island destination reached by flight; ₹11/km applies to Indian road routes.",
  },
  switzerland: {
    lat: 47.0502,
    lng: 8.3093,
    roadReachable: false,
    note: "International destination reached by flight; ₹11/km applies to Indian road routes.",
  },
};

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const s1 =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(aLat)) *
      Math.cos(toRad(bLat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(s1), Math.sqrt(1 - s1));
  return R * c;
}

export interface DistanceEstimate {
  sourceCity: string;
  destinationSlug: string;
  roadReachable: boolean;
  oneWayKm: number | null;
  roundTripKm: number | null;
  oneWayPriceInr: number | null;
  roundTripPriceInr: number | null;
  note?: string;
}

export function estimateRouteFare(
  sourceCityName: string,
  destinationSlug: string
): DistanceEstimate | null {
  if (!sourceCityName || !destinationSlug) return null;
  const src = sourceCities.find(
    (c) => c.name.toLowerCase() === sourceCityName.toLowerCase()
  );
  const dst = destinationGeoMap[destinationSlug];
  if (!src || !dst) return null;

  if (!dst.roadReachable) {
    return {
      sourceCity: src.name,
      destinationSlug,
      roadReachable: false,
      oneWayKm: null,
      roundTripKm: null,
      oneWayPriceInr: null,
      roundTripPriceInr: null,
      note: dst.note,
    };
  }

  const straightKm = haversineKm(src.lat, src.lng, dst.lat, dst.lng);
  const factor = dst.roadFactor ?? 1.26;
  // Minimum 50 km for same-region trips; round to nearest 5 km for clean estimates
  const rawRoad = Math.max(50, straightKm * factor);
  const oneWayKm = Math.round(rawRoad / 5) * 5;
  const roundTripKm = oneWayKm * 2;

  return {
    sourceCity: src.name,
    destinationSlug,
    roadReachable: true,
    oneWayKm,
    roundTripKm,
    oneWayPriceInr: oneWayKm * RATE_PER_KM_INR,
    roundTripPriceInr: roundTripKm * RATE_PER_KM_INR,
  };
}
