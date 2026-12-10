export type CabinClass = 'economy' | 'premium_economy' | 'business' | 'first';

export type TripType = 'one_way' | 'round_trip' | 'multi_city';

export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  airlineLogo: string;
  flightNumber: string;
  fromCity: string;
  fromAirport: string;
  fromCode: string;
  toCity: string;
  toAirport: string;
  toCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string; // e.g. "2h 15m"
  durationMinutes: number;
  stops: number; // 0 = nonstop
  stopDetails?: string;
  price: number;
  currency: string;
  cabinClass: CabinClass;
  seatsAvailable: number;
  baggage: {
    cabin: string;
    checkIn: string;
  };
  refundable: boolean;
  aircraft: string;
  mealsIncluded: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  tagline: string;
  city: string;
  country: string;
  address: string;
  rating: number; // e.g. 4.8
  reviewCount?: number;
  reviewsCount?: number;
  reviewLabel?: string; // "Exceptional", "Excellent", "Very Good"
  stars: number; // 3, 4, 5
  pricePerNight: number;
  originalPrice?: number;
  currency: string;
  images?: string[];
  thumbnail: string;
  amenities: string[];
  locationCoords?: {
    lat: number;
    lng: number;
  };
  distanceFromCenter?: string;
  roomType: string;
  description?: string;
  freeCancellation?: boolean;
  breakfastIncluded?: boolean;
  featured?: boolean;
}

export interface ItineraryActivity {
  id: string;
  time: string;
  location: string;
  title: string;
  description: string;
  duration: string;
  cost?: string;
  category: 'sightseeing' | 'food' | 'adventure' | 'relaxation' | 'cultural' | 'transit';
  icon?: string;
  image?: string;
  lat?: number;
  lng?: number;
}

export type ActivityItem = ItineraryActivity;

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  dateStr?: string;
  theme: string;
  activities: ItineraryActivity[];
}

export interface ItineraryPlan {
  id?: string;
  title: string;
  destination: string;
  country?: string;
  duration?: string;
  daysCount?: number;
  totalEstimatedCost?: number;
  currency?: string;
  overview?: string;
  highlights?: string[];
  days: ItineraryDay[];
}

export interface TravelPackage {
  id: string;
  name: string;
  destination: string;
  country: string;
  tagline: string;
  duration: string; // "5 Days / 4 Nights"
  daysCount: number;
  nightsCount: number;
  rating: number;
  reviewsCount: number;
  price: number;
  originalPrice?: number;
  currency: string;
  heroImage: string;
  gallery?: string[];
  badge?: string;
  overview: string;
  highlights: string[];
  included?: string[];
  notIncluded?: string[];
  inclusions?: string[];
  exclusions?: string[];
  includedHotel?: {
    name: string;
    stars: number;
    location: string;
    photo: string;
    amenities: string[];
  };
  hotelInfo?: {
    name: string;
    rating: number;
    roomType: string;
    description: string;
    image: string;
  };
  importantInfo?: {
    visaPolicy: string;
    cancellationPolicy: string;
    paymentTerms: string;
    bestTimeToVisit: string;
  };
  category?: 'domestic' | 'international' | 'honeymoon' | 'adventure' | 'weekend';
  categories?: string[];
  isDomestic?: boolean;
  isBestSeller?: boolean;
  isOffer?: boolean;
  itinerary: ItineraryDay[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  isDomestic?: boolean;
  image: string;
  rating: number;
  reviewsCount: number;
  startingPrice: number;
  currency: string;
  popularFor: string[];
  weather: string;
}

export interface TripBooking {
  id: string;
  bookingRef: string;
  tripName: string;
  destination: string;
  destinationImage: string;
  startDate: string;
  endDate: string;
  travelDates: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  bookingType: 'flight' | 'hotel' | 'package' | 'custom_ai';
  indicators: {
    flight: boolean;
    hotel: boolean;
    itinerary: boolean;
  };
  totalAmount: number;
  currency: string;
  passengers: {
    name: string;
    type: 'adult' | 'child';
  }[];
  flightDetails?: {
    airline: string;
    flightNumber: string;
    route: string;
    departure: string;
  };
  hotelDetails?: {
    hotelName: string;
    roomType: string;
    nights: number;
  };
  itinerarySummary?: {
    days: number;
    highlights: string[];
  };
  bookingDate: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  avatarUrl: string;
  preferences: string[];
  passportExpiry?: string;
  frequentFlyer?: string;
}

export interface AiTripPlanResponse {
  title: string;
  destination: string;
  country: string;
  duration: string;
  estimatedBudget: string;
  travelers: string;
  summary: string;
  recommendedFlight: {
    airline: string;
    route: string;
    estPrice: string;
  };
  recommendedHotel: {
    name: string;
    stars: number;
    estPricePerNight: string;
    location: string;
  };
  itinerary: ItineraryDay[];
  travelTips: string[];
  budgetBreakdown: {
    flights: string;
    hotels: string;
    activities: string;
    food: string;
    misc: string;
  };
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  quickReplies?: string[];
  isError?: boolean;
}
