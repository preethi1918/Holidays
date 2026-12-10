import React, { useState, useMemo, useRef } from 'react';
import {
  Plane,
  Building2,
  Package,
  Search,
  Sparkles,
  Star,
  ShieldCheck,
  Award,
  Headphones,
  CreditCard,
  ArrowRight,
  Tag,
  MapPin,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';
import { Destination, TravelPackage, CabinClass } from '../types';
import { NavTab, HolidayCategory } from '../components/Navbar';
import { PackageCard } from '../components/PackageCard';
import { SafeImage } from '../components/SafeImage';
import { TRAVEL_IMAGES } from '../assets/travelImages';

interface HomePageProps {
  destinations: Destination[];
  packages: TravelPackage[];
  wishlistIds: string[];
  activeCategory: HolidayCategory;
  searchQuery: string;
  onSelectCategory: (category: HolidayCategory) => void;
  onClearSearch: () => void;
  onToggleWishlist: (id: string) => void;
  onSelectPackage: (pkg: TravelPackage) => void;
  onBookPackage: (pkg: TravelPackage) => void;
  onSearchFlights: (params: {
    from: string;
    to: string;
    departureDate: string;
    returnDate?: string;
    travelers: number;
    cabinClass: CabinClass;
  }) => void;
  onSearchHotels: (params: {
    destination: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    rooms: number;
  }) => void;
  onSearchPackages: (destination: string) => void;
  onTriggerAiPlanner: (prompt: string) => void;
  onSelectTab: (tab: NavTab) => void;
}

const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Ananya Sharma',
    city: 'Bengaluru',
    trip: 'Kerala Backwaters & Munnar Bliss',
    rating: 5.0,
    comment: 'Our private houseboat in Alleppey and tea estate resort in Munnar were arranged seamlessly. Transparent ₹ pricing with zero hidden surprises at check-in.'
  },
  {
    id: 'rev-2',
    name: 'Rohan & Meera Nair',
    city: 'Mumbai',
    trip: 'Maldives Overwater Romance Escape',
    rating: 4.9,
    comment: 'Friendly Holidays handled our speedboat transfers and candlelight beach dinner effortlessly. Booking felt as smooth and reliable as shopping online.'
  },
  {
    id: 'rev-3',
    name: 'Vikramaditya Rao',
    city: 'New Delhi',
    trip: 'Majestic Dubai & Desert Romance',
    rating: 4.9,
    comment: 'Saved over ₹12,000 per person compared to other portals. Burj Khalifa tickets and Emirates flight timings matched the itinerary to the minute.'
  }
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Best Price Guarantee',
    description: 'Direct resort & airline partnerships deliver unmatched festive and seasonal discounts in INR.',
    icon: Award
  },
  {
    title: 'Verified Stays & Flights',
    description: 'Every 4-star and 5-star hotel is personally audited for hygiene, location, and guest comfort.',
    icon: ShieldCheck
  },
  {
    title: '24/7 Holiday Concierge',
    description: 'Dedicated travel specialists available round the clock before, during, and after your trip.',
    icon: Headphones
  },
  {
    title: 'Easy EMI & Free Cancel',
    description: 'Lock your holiday at 20% advance with zero-cost EMI options and transparent cancellation terms.',
    icon: CreditCard
  }
];

export const HomePage: React.FC<HomePageProps> = ({
  destinations,
  packages,
  wishlistIds,
  activeCategory,
  searchQuery,
  onSelectCategory,
  onClearSearch,
  onToggleWishlist,
  onSelectPackage,
  onBookPackage,
  onSearchFlights,
  onSearchHotels,
  onSearchPackages,
  onTriggerAiPlanner,
  onSelectTab,
}) => {
  const [activeSearchTab, setActiveSearchTab] = useState<'packages' | 'flights' | 'hotels'>('packages');
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'rating'>('recommended');

  // Flight search fields
  const [flightFrom, setFlightFrom] = useState('Delhi (DEL)');
  const [flightTo, setFlightTo] = useState('Dubai (DXB)');
  const [flightDeparture, setFlightDeparture] = useState('2026-09-15');
  const [flightReturn, setFlightReturn] = useState('2026-09-22');
  const [flightTravelers, setFlightTravelers] = useState(2);
  const [flightCabin, setFlightCabin] = useState<CabinClass>('economy');

  // Hotel search fields
  const [hotelDestination, setHotelDestination] = useState('Dubai, UAE');
  const [hotelCheckIn, setHotelCheckIn] = useState('2026-09-15');
  const [hotelCheckOut, setHotelCheckOut] = useState('2026-09-20');
  const [hotelGuests, setHotelGuests] = useState(2);

  // Packages quick filter fields
  const [pkgDestination, setPkgDestination] = useState('Bali, Indonesia');
  const [pkgBudget, setPkgBudget] = useState('All Budgets');
  const [pkgTravelers, setPkgTravelers] = useState(2);

  // AI Planner quick input
  const [aiPrompt, setAiPrompt] = useState('');

  const catalogSectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToPackages = () => {
    catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Filtered Packages for activeCategory or searchQuery
  const isFilteredView = activeCategory !== 'all' || searchQuery.trim().length > 0;

  const filteredPackages = useMemo(() => {
    let list = [...packages];

    if (activeCategory !== 'all') {
      list = list.filter((p) => {
        if (activeCategory === 'domestic') return p.isDomestic === true || p.country === 'India' || p.categories?.includes('domestic');
        if (activeCategory === 'international') return p.isDomestic === false || (p.country !== 'India' && !p.isDomestic) || p.categories?.includes('international');
        if (activeCategory === 'honeymoon') return p.category === 'honeymoon' || p.categories?.includes('honeymoon');
        if (activeCategory === 'adventure') return p.category === 'adventure' || p.categories?.includes('adventure');
        if (activeCategory === 'weekend') return p.category === 'weekend' || p.categories?.includes('weekend');
        if (activeCategory === 'offers') return p.isOffer === true || p.categories?.includes('offers') || (p.originalPrice && p.originalPrice > p.price);
        return true;
      });
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.destination.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [packages, activeCategory, searchQuery, sortBy]);

  // Curated Home Collections
  const bestSellingPackages = useMemo(
    () => packages.filter((p) => p.isBestSeller || p.rating >= 4.85).slice(0, 4),
    [packages]
  );
  const internationalPackages = useMemo(
    () => packages.filter((p) => p.country !== 'India' && !p.isDomestic).slice(0, 4),
    [packages]
  );
  const domesticPackages = useMemo(
    () => packages.filter((p) => p.country === 'India' || p.isDomestic).slice(0, 4),
    [packages]
  );
  const specialOfferPackages = useMemo(
    () => packages.filter((p) => p.isOffer || (p.originalPrice && p.originalPrice > p.price)).slice(0, 4),
    [packages]
  );

  const categoryHeadingMap: Record<HolidayCategory, string> = {
    all: 'All Holiday Packages',
    domestic: 'Domestic Holiday Packages',
    international: 'International Tour Packages',
    honeymoon: 'Romantic Honeymoon Packages',
    adventure: 'Adventure & Thrill Trips',
    weekend: 'Weekend Getaways',
    offers: 'Exclusive Holiday Offers & Deals',
  };

  const handleFlightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchFlights({
      from: flightFrom,
      to: flightTo,
      departureDate: flightDeparture,
      returnDate: flightReturn,
      travelers: flightTravelers,
      cabinClass: flightCabin,
    });
  };

  const handleHotelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchHotels({
      destination: hotelDestination,
      checkIn: hotelCheckIn,
      checkOut: hotelCheckOut,
      guests: hotelGuests,
      rooms: 1,
    });
  };

  const handlePackageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchPackages(pkgDestination);
  };

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = aiPrompt.trim() || 'Plan a 5-day Dubai trip for 2 people under ₹80,000.';
    onTriggerAiPlanner(query);
  };

  return (
    <div id="home-page-root" className="min-h-screen bg-[#F1F3F6] pb-20 md:pb-10">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-6 pt-3 sm:pt-4 space-y-4 sm:space-y-5">

        {/* 1. HOMEPAGE HERO PROMOTIONAL BANNER */}
        {!isFilteredView && (
          <section
            id="hero-section"
            className="bg-white rounded-md shadow-xs border border-slate-200/80 overflow-hidden"
          >
            <div className="relative min-h-[340px] sm:min-h-[400px] flex items-center">
              {/* Background Travel Photography */}
              <SafeImage
                src={TRAVEL_IMAGES.heroAdventure}
                alt="Scenic coastal paradise resort"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Measured Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b2347]/92 via-[#123873]/75 to-transparent" />

              <div className="relative z-10 px-6 sm:px-12 py-10 max-w-2xl text-white space-y-4">
                <p className="text-xs sm:text-sm font-bold text-[#FFE500] tracking-wide">
                  Friendly Holidays · Season Finale Travel Sale
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight text-balance">
                  Discover Your Next Adventure
                </h1>
                <p className="text-sm sm:text-lg text-slate-100 leading-relaxed max-w-xl">
                  Explore unforgettable destinations at amazing prices.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    id="hero-explore-packages-cta"
                    onClick={scrollToPackages}
                    className="px-7 py-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-sm shadow-md transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>Explore Packages</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectTab('ai-planner')}
                    className="px-5 py-3 rounded-sm bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white border border-white/30 font-bold text-sm transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#FFE500]" />
                    <span>Custom AI Trip</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Integrated Multi-Service Search Strip (Packages / Flights / Hotels) */}
            <div className="border-t border-slate-200 bg-white px-4 sm:px-6 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2 sm:gap-4">
                  <button
                    type="button"
                    id="search-tab-packages"
                    onClick={() => setActiveSearchTab('packages')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-bold transition-colors cursor-pointer ${
                      activeSearchTab === 'packages'
                        ? 'bg-[#2874F0] text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>Holiday Packages</span>
                  </button>
                  <button
                    type="button"
                    id="search-tab-flights"
                    onClick={() => setActiveSearchTab('flights')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-bold transition-colors cursor-pointer ${
                      activeSearchTab === 'flights'
                        ? 'bg-[#2874F0] text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Plane className="w-3.5 h-3.5" />
                    <span>Flights</span>
                  </button>
                  <button
                    type="button"
                    id="search-tab-hotels"
                    onClick={() => setActiveSearchTab('hotels')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-bold transition-colors cursor-pointer ${
                      activeSearchTab === 'hotels'
                        ? 'bg-[#2874F0] text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Hotels</span>
                  </button>
                </div>
                <span className="text-xs text-slate-500 hidden sm:inline">
                  Instant PNR & Hotel Confirmation
                </span>
              </div>

              {activeSearchTab === 'packages' && (
                <form onSubmit={handlePackageSubmit} id="package-search-form" className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Destination</label>
                    <input
                      type="text"
                      value={pkgDestination}
                      onChange={(e) => setPkgDestination(e.target.value)}
                      placeholder="e.g. Kerala, Dubai, Bali"
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Budget Range</label>
                    <select
                      value={pkgBudget}
                      onChange={(e) => setPkgBudget(e.target.value)}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    >
                      <option value="All Budgets">All Budgets</option>
                      <option value="Under ₹20,000">Under ₹20,000</option>
                      <option value="₹20,000 – ₹50,000">₹20,000 – ₹50,000</option>
                      <option value="₹50,000+">₹50,000+ Luxury</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Travelers</label>
                    <select
                      value={pkgTravelers}
                      onChange={(e) => setPkgTravelers(Number(e.target.value))}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    >
                      {[1, 2, 3, 4, 6].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Traveler' : 'Travelers'}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      id="hero-search-packages-btn"
                      className="w-full py-2 px-4 rounded-sm bg-[#2874F0] hover:bg-[#1c5ed6] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                      <span>Find Packages</span>
                    </button>
                  </div>
                </form>
              )}

              {activeSearchTab === 'flights' && (
                <form onSubmit={handleFlightSubmit} id="flight-search-form" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">From</label>
                    <input
                      type="text"
                      value={flightFrom}
                      onChange={(e) => setFlightFrom(e.target.value)}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">To</label>
                    <input
                      type="text"
                      value={flightTo}
                      onChange={(e) => setFlightTo(e.target.value)}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Departure</label>
                    <input
                      type="date"
                      value={flightDeparture}
                      onChange={(e) => setFlightDeparture(e.target.value)}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Travelers & Cabin</label>
                    <select
                      value={flightTravelers}
                      onChange={(e) => setFlightTravelers(Number(e.target.value))}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'} · {flightCabin}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      id="hero-search-flights-btn"
                      className="w-full py-2 px-4 rounded-sm bg-[#2874F0] hover:bg-[#1c5ed6] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                      <span>Search Flights</span>
                    </button>
                  </div>
                </form>
              )}

              {activeSearchTab === 'hotels' && (
                <form onSubmit={handleHotelSubmit} id="hotel-search-form" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">City or Resort</label>
                    <input
                      type="text"
                      value={hotelDestination}
                      onChange={(e) => setHotelDestination(e.target.value)}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Check-in</label>
                    <input
                      type="date"
                      value={hotelCheckIn}
                      onChange={(e) => setHotelCheckIn(e.target.value)}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Check-out</label>
                    <input
                      type="date"
                      value={hotelCheckOut}
                      onChange={(e) => setHotelCheckOut(e.target.value)}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Guests</label>
                    <select
                      value={hotelGuests}
                      onChange={(e) => setHotelGuests(Number(e.target.value))}
                      className="w-full bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#2874F0] outline-hidden"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}, 1 Room</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      id="hero-search-hotels-btn"
                      className="w-full py-2 px-4 rounded-sm bg-[#2874F0] hover:bg-[#1c5ed6] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                      <span>Search Hotels</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}

        {/* 2. PROMOTIONAL OFFER BANNERS STRIP */}
        {!isFilteredView && (
          <section aria-label="Promotional Offers" className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onSelectCategory('domestic')}
              className="bg-[#2874F0] text-white p-5 rounded-md shadow-xs hover:shadow-md transition-all text-left flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div>
                <p className="text-[11px] font-bold text-[#FFE500] uppercase tracking-wider">Domestic Flash Sale</p>
                <h3 className="text-lg font-extrabold mt-0.5">Up to 27% Off India Getaways</h3>
                <p className="text-xs text-blue-100 mt-1">Kerala, Goa & Himachal from ₹11,999</p>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0 text-[#FFE500] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onSelectCategory('honeymoon')}
              className="bg-white border border-slate-200 p-5 rounded-md shadow-xs hover:shadow-md transition-all text-left flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div>
                <p className="text-[11px] font-bold text-[#388E3C] uppercase tracking-wider">Honeymoon Privileges</p>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">Free Candlelight Dinner & Villa Upgrade</h3>
                <p className="text-xs text-slate-500 mt-1">Valid on Maldives & Bali stays</p>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0 text-[#2874F0] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onSelectCategory('offers')}
              className="bg-[#FFE500] text-slate-900 p-5 rounded-md shadow-xs hover:shadow-md transition-all text-left flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div>
                <p className="text-[11px] font-bold text-[#2874F0] uppercase tracking-wider">Bank & EMI Offer</p>
                <h3 className="text-lg font-extrabold mt-0.5">No-Cost EMI + Zero Fee</h3>
                <p className="text-xs text-slate-800 mt-1">Reserve with 20% advance on all tours</p>
              </div>
              <Tag className="w-5 h-5 shrink-0 text-[#2874F0] group-hover:scale-110 transition-transform" />
            </button>
          </section>
        )}

        {/* FILTERED CATEGORY / SEARCH CATALOG VIEW */}
        {isFilteredView && (
          <section ref={catalogSectionRef} className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {searchQuery.trim()
                    ? `Search results for "${searchQuery}"`
                    : categoryHeadingMap[activeCategory]}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  Showing {filteredPackages.length} holiday {filteredPackages.length === 1 ? 'package' : 'packages'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Sort packages"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-[#F1F3F6] border border-slate-200 rounded-sm px-3 py-2 text-xs font-semibold text-slate-800 outline-hidden"
                >
                  <option value="recommended">Sort: Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    onClearSearch();
                  }}
                  className="px-3.5 py-2 rounded-sm border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset View</span>
                </button>
              </div>
            </div>

            {filteredPackages.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <p className="text-base font-bold text-slate-800">No matching holiday packages found</p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Try another keyword, reset filters, or let our AI Trip Planner build a bespoke itinerary for your destination.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory('all');
                      onClearSearch();
                    }}
                    className="px-5 py-2 rounded-sm bg-[#2874F0] text-white text-xs font-bold cursor-pointer"
                  >
                    Browse All Packages
                  </button>
                  <button
                    type="button"
                    onClick={() => onTriggerAiPlanner(searchQuery || 'Plan a custom holiday package')}
                    className="px-5 py-2 rounded-sm bg-[#FFE500] text-slate-900 text-xs font-bold cursor-pointer"
                  >
                    Ask AI Trip Planner
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredPackages.map((pkg) => (
                  <PackageCard
                    key={pkg.id}
                    pkg={pkg}
                    isWishlisted={wishlistIds.includes(pkg.id)}
                    onToggleWishlist={onToggleWishlist}
                    onSelectPackage={onSelectPackage}
                    onBookPackage={onBookPackage}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* 3. TRENDING DESTINATIONS */}
        {!isFilteredView && (
          <section id="destinations-section" className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Trending Destinations</h2>
                <p className="text-xs text-slate-500 mt-0.5">Most booked domestic & global hotspots this season</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('international')}
                className="px-4 py-1.5 rounded-sm bg-[#2874F0] hover:bg-[#1c5ed6] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                VIEW ALL
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
              {destinations.slice(0, 8).map((dest) => (
                <button
                  key={dest.id}
                  id={`destination-card-${dest.id}`}
                  type="button"
                  onClick={() => onSearchPackages(dest.name)}
                  className="group text-left bg-white border border-slate-200 rounded-md overflow-hidden hover:border-[#2874F0]/50 hover:shadow-md transition-all flex flex-col cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative">
                    <SafeImage
                      src={dest.image}
                      alt={dest.name}
                      fallbackTitle={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#2874F0] truncate">
                          {dest.name}
                        </h3>
                        <span className="inline-flex items-center gap-0.5 bg-[#388E3C] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm shrink-0 tabular-nums">
                          {dest.rating.toFixed(1)} ★
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{dest.country}</p>
                    </div>
                    <p className="text-xs font-semibold text-slate-600 mt-2 tabular-nums">
                      From <span className="text-sm font-extrabold text-slate-900">{dest.currency}{dest.startingPrice.toLocaleString('en-IN')}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 4. BEST SELLING HOLIDAY PACKAGES */}
        {!isFilteredView && (
          <section id="featured-packages-section" ref={catalogSectionRef} className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Best Selling Holiday Packages</h2>
                <p className="text-xs text-slate-500 mt-0.5">Top-rated all-inclusive itineraries loved by Indian travelers</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('offers')}
                className="px-4 py-1.5 rounded-sm bg-[#2874F0] hover:bg-[#1c5ed6] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                VIEW ALL
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {bestSellingPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  isWishlisted={wishlistIds.includes(pkg.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelectPackage={onSelectPackage}
                  onBookPackage={onBookPackage}
                />
              ))}
            </div>
          </section>
        )}

        {/* 5. INTERNATIONAL TOUR PACKAGES */}
        {!isFilteredView && (
          <section id="international-packages-section" className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">International Tour Packages</h2>
                <p className="text-xs text-slate-500 mt-0.5">Dubai, Bali, Switzerland, Maldives & Vietnam with visa assistance</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('international')}
                className="px-4 py-1.5 rounded-sm bg-[#2874F0] hover:bg-[#1c5ed6] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                EXPLORE MORE
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {internationalPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  isWishlisted={wishlistIds.includes(pkg.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelectPackage={onSelectPackage}
                  onBookPackage={onBookPackage}
                />
              ))}
            </div>
          </section>
        )}

        {/* 6. DOMESTIC TOUR PACKAGES */}
        {!isFilteredView && (
          <section id="domestic-packages-section" className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Domestic Tour Packages</h2>
                <p className="text-xs text-slate-500 mt-0.5">Curated escapes across Kerala, Goa, Himachal & scenic India</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('domestic')}
                className="px-4 py-1.5 rounded-sm bg-[#2874F0] hover:bg-[#1c5ed6] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                EXPLORE MORE
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {domesticPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  isWishlisted={wishlistIds.includes(pkg.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelectPackage={onSelectPackage}
                  onBookPackage={onBookPackage}
                />
              ))}
            </div>
          </section>
        )}

        {/* 7. SPECIAL OFFERS & AI TRIP PLANNER */}
        {!isFilteredView && (
          <section id="special-offers-section" className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Special Offers</h2>
                <p className="text-xs text-slate-500 mt-0.5">Limited-period price drops & complimentary upgrades</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('offers')}
                className="px-4 py-1.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 text-xs font-extrabold transition-colors cursor-pointer"
              >
                ALL DEALS
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {specialOfferPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  isWishlisted={wishlistIds.includes(pkg.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelectPackage={onSelectPackage}
                  onBookPackage={onBookPackage}
                />
              ))}
            </div>

            {/* AI Trip Architect Banner */}
            <div className="bg-[#2874F0] text-white rounded-md p-5 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-5">
              <div className="space-y-1 text-center lg:text-left">
                <h3 className="text-lg sm:text-xl font-extrabold">Want a custom itinerary built to your exact budget?</h3>
                <p className="text-xs sm:text-sm text-blue-100">
                  Describe your destination, dates, and budget — our AI Trip Planner crafts a day-by-day schedule instantly.
                </p>
              </div>
              <form onSubmit={handleAiSubmit} className="w-full max-w-lg flex items-center bg-white rounded-sm overflow-hidden shadow-md p-1">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Plan a 5-day Bali trip for 2 under ₹60,000..."
                  className="flex-1 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-hidden"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs rounded-sm whitespace-nowrap cursor-pointer"
                >
                  Plan My Trip
                </button>
              </form>
            </div>
          </section>
        )}

        {/* 8. CUSTOMER REVIEWS */}
        <section id="customer-reviews-section" className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6">
          <div className="mb-4 pb-3 border-b border-slate-100">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Customer Reviews</h2>
            <p className="text-xs text-slate-500 mt-0.5">Verified feedback from Friendly Holidays travelers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CUSTOMER_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-md border border-slate-200 bg-[#F1F3F6]/50 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 bg-[#388E3C] text-white text-xs font-bold px-2 py-0.5 rounded-sm tabular-nums">
                      {rev.rating.toFixed(1)} <Star className="w-3 h-3 fill-white" />
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#388E3C]" />
                      Verified Booking
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80">
                  <p className="text-xs font-bold text-slate-900">{rev.name} · {rev.city}</p>
                  <p className="text-[11px] text-[#2874F0] font-semibold flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {rev.trip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. WHY CHOOSE FRIENDLY HOLIDAYS? */}
        <section id="why-choose-section" className="bg-white rounded-md shadow-xs border border-slate-200/80 p-4 sm:p-6">
          <div className="mb-4 pb-3 border-b border-slate-100">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Why Choose Friendly Holidays?</h2>
            <p className="text-xs text-slate-500 mt-0.5">Built for transparent pricing, reliable support, and stress-free journeys</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-md border border-slate-200 hover:border-[#2874F0]/40 transition-colors space-y-2"
                >
                  <div className="w-10 h-10 rounded-md bg-blue-50 text-[#2874F0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
