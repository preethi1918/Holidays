import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plane, Building2, Package, Search, Sparkles, Heart, Star, MapPin, Calendar, Users, ArrowRight, Clock, ShieldCheck, Award, Compass, ChevronRight } from 'lucide-react';
import { Destination, TravelPackage, CabinClass } from '../types';
import { NavTab } from '../components/Navbar';

interface HomePageProps {
  destinations: Destination[];
  packages: TravelPackage[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectPackage: (pkg: TravelPackage) => void;
  onSearchFlights: (params: { from: string; to: string; departureDate: string; returnDate?: string; travelers: number; cabinClass: CabinClass }) => void;
  onSearchHotels: (params: { destination: string; checkIn: string; checkOut: string; guests: number; rooms: number }) => void;
  onSearchPackages: (destination: string) => void;
  onTriggerAiPlanner: (prompt: string) => void;
  onSelectTab: (tab: NavTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  destinations,
  packages,
  wishlistIds,
  onToggleWishlist,
  onSelectPackage,
  onSearchFlights,
  onSearchHotels,
  onSearchPackages,
  onTriggerAiPlanner,
  onSelectTab,
}) => {
  const [activeSearchTab, setActiveSearchTab] = useState<'flights' | 'hotels' | 'packages'>('flights');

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
  const [hotelRooms, setHotelRooms] = useState(1);

  // Packages search fields
  const [pkgDestination, setPkgDestination] = useState('Bali, Indonesia');
  const [pkgTravelDates, setPkgTravelDates] = useState('2026-10-01 to 2026-10-07');
  const [pkgTravelers, setPkgTravelers] = useState(2);

  // AI Planner input
  const [aiPrompt, setAiPrompt] = useState('');

  const handleFlightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchFlights({
      from: flightFrom,
      to: flightTo,
      departureDate: flightDeparture,
      returnDate: flightReturn,
      travelers: flightTravelers,
      cabinClass: flightCabin
    });
  };

  const handleHotelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchHotels({
      destination: hotelDestination,
      checkIn: hotelCheckIn,
      checkOut: hotelCheckOut,
      guests: hotelGuests,
      rooms: hotelRooms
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
    <div id="home-page-root" className="min-h-screen bg-white">
      {/* 1. HERO SECTION WITH CINEMATIC BACKGROUND & CLEAN OVERLAY */}
      <section
        id="hero-section"
        className="relative min-h-[440px] sm:min-h-[480px] lg:min-h-[500px] flex flex-col justify-center px-6 sm:px-12 pt-12 pb-28 sm:pb-32 bg-gray-900 overflow-visible"
      >
        {/* Background Image with Clean Minimalist Gradient */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80')" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto w-full text-left text-white z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 tracking-tight">
              Explore More.<br />Travel Better.
            </h1>
            <p className="text-base sm:text-xl opacity-90 leading-relaxed font-light mb-6">
              Discover destinations, book flights and hotels, and manage your entire journey in one place.
            </p>
          </div>
        </div>

        {/* 2. FLOATING CLEAN MINIMALISM SEARCH PANEL */}
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div
            id="hero-floating-search-panel"
            className="w-full bg-white rounded-2xl shadow-xl p-5 sm:p-6 border border-gray-100 text-left"
          >
            {/* Search Panel Tabs */}
            <div className="flex space-x-8 mb-6 border-b border-gray-100">
              <button
                type="button"
                id="search-tab-flights"
                onClick={() => setActiveSearchTab('flights')}
                className={`pb-3 text-sm font-semibold transition-colors ${
                  activeSearchTab === 'flights'
                    ? 'border-b-2 border-[#10B981] text-[#10B981]'
                    : 'text-gray-400 font-medium hover:text-gray-600'
                }`}
              >
                Flights
              </button>

              <button
                type="button"
                id="search-tab-hotels"
                onClick={() => setActiveSearchTab('hotels')}
                className={`pb-3 text-sm font-semibold transition-colors ${
                  activeSearchTab === 'hotels'
                    ? 'border-b-2 border-[#10B981] text-[#10B981]'
                    : 'text-gray-400 font-medium hover:text-gray-600'
                }`}
              >
                Hotels
              </button>

              <button
                type="button"
                id="search-tab-packages"
                onClick={() => setActiveSearchTab('packages')}
                className={`pb-3 text-sm font-semibold transition-colors ${
                  activeSearchTab === 'packages'
                    ? 'border-b-2 border-[#10B981] text-[#10B981]'
                    : 'text-gray-400 font-medium hover:text-gray-600'
                }`}
              >
                Packages
              </button>
            </div>

            {/* TAB 1: FLIGHTS FORM */}
            {activeSearchTab === 'flights' && (
              <form onSubmit={handleFlightSubmit} id="flight-search-form" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {/* From */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">From</label>
                    <input
                      type="text"
                      value={flightFrom}
                      onChange={(e) => setFlightFrom(e.target.value)}
                      placeholder="Origin (e.g. New Delhi)"
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* To */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">To</label>
                    <input
                      type="text"
                      value={flightTo}
                      onChange={(e) => setFlightTo(e.target.value)}
                      placeholder="Destination (e.g. Dubai)"
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* Departure Date */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Departure</label>
                    <input
                      type="date"
                      value={flightDeparture}
                      onChange={(e) => setFlightDeparture(e.target.value)}
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* Travelers & Class */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Travelers</label>
                    <div className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 flex items-center justify-between">
                      <select
                        value={flightTravelers}
                        onChange={(e) => setFlightTravelers(Number(e.target.value))}
                        className="bg-transparent font-medium text-gray-900 outline-hidden w-full cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Search Button */}
                  <div className="flex items-end">
                    <button
                      type="submit"
                      id="hero-search-flights-btn"
                      className="w-full bg-[#FFC107] text-black font-bold h-[42px] rounded-lg flex items-center justify-center space-x-2 hover:bg-[#ffca2c] transition-colors shadow-sm cursor-pointer"
                    >
                      <Search className="w-4 h-4 stroke-[2.5]" />
                      <span>Search</span>
                    </button>
                  </div>
                </div>

                {/* Direct Flights & Nearby Filters Row */}
                <div className="flex items-center text-[11px] text-gray-400 space-x-4 pt-1">
                  <label className="flex items-center space-x-1 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-[#10B981] focus:ring-[#10B981]" />
                    <span className="ml-1 text-gray-500 font-medium">Direct Flights Only</span>
                  </label>
                  <label className="flex items-center space-x-1 cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 text-[#10B981] focus:ring-[#10B981]" />
                    <span className="ml-1 text-gray-500 font-medium">Nearby Airports</span>
                  </label>
                </div>
              </form>
            )}

            {/* TAB 2: HOTELS FORM */}
            {activeSearchTab === 'hotels' && (
              <form onSubmit={handleHotelSubmit} id="hotel-search-form" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {/* Destination */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Destination</label>
                    <input
                      type="text"
                      value={hotelDestination}
                      onChange={(e) => setHotelDestination(e.target.value)}
                      placeholder="City or Hotel Name"
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* Check-in */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Check-in</label>
                    <input
                      type="date"
                      value={hotelCheckIn}
                      onChange={(e) => setHotelCheckIn(e.target.value)}
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* Check-out */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Check-out</label>
                    <input
                      type="date"
                      value={hotelCheckOut}
                      onChange={(e) => setHotelCheckOut(e.target.value)}
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* Guests */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Guests & Rooms</label>
                    <div className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 flex items-center justify-between">
                      <select
                        value={hotelGuests}
                        onChange={(e) => setHotelGuests(Number(e.target.value))}
                        className="bg-transparent font-medium text-gray-900 outline-hidden w-full cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6].map((g) => (
                          <option key={g} value={g}>{g} {g === 1 ? 'Guest' : 'Guests'}, 1 Room</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Search Button */}
                  <div className="flex items-end">
                    <button
                      type="submit"
                      id="hero-search-hotels-btn"
                      className="w-full bg-[#FFC107] text-black font-bold h-[42px] rounded-lg flex items-center justify-center space-x-2 hover:bg-[#ffca2c] transition-colors shadow-sm cursor-pointer"
                    >
                      <Search className="w-4 h-4 stroke-[2.5]" />
                      <span>Search</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* TAB 3: PACKAGES FORM */}
            {activeSearchTab === 'packages' && (
              <form onSubmit={handlePackageSubmit} id="package-search-form" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {/* Destination */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Destination</label>
                    <input
                      type="text"
                      value={pkgDestination}
                      onChange={(e) => setPkgDestination(e.target.value)}
                      placeholder="e.g. Dubai, Bali, Santorini"
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* Travel Dates */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Travel Dates</label>
                    <input
                      type="text"
                      value={pkgTravelDates}
                      onChange={(e) => setPkgTravelDates(e.target.value)}
                      placeholder="e.g. Oct 2026 / 7 Days"
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden"
                    />
                  </div>

                  {/* Travelers */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Travelers</label>
                    <select
                      value={pkgTravelers}
                      onChange={(e) => setPkgTravelers(Number(e.target.value))}
                      className="bg-gray-50 border-0 rounded-lg p-2.5 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-[#10B981] outline-hidden cursor-pointer"
                    >
                      {[1, 2, 3, 4, 6].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Traveler' : 'Travelers'}</option>
                      ))}
                    </select>
                  </div>

                  {/* Search Button */}
                  <div className="flex items-end">
                    <button
                      type="submit"
                      id="hero-search-packages-btn"
                      className="w-full bg-[#FFC107] text-black font-bold h-[42px] rounded-lg flex items-center justify-center space-x-2 hover:bg-[#ffca2c] transition-colors shadow-sm cursor-pointer"
                    >
                      <Search className="w-4 h-4 stroke-[2.5]" />
                      <span>Search</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. "WHERE WILL YOU GO NEXT?" DESTINATION CARDS */}
      <section id="destinations-section" className="mt-8 sm:mt-12 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Where will you go next?</h2>
          <button
            onClick={() => onSelectTab('packages')}
            className="text-[#10B981] font-semibold text-sm hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View All Destinations</span>
            <span>→</span>
          </button>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              id={`destination-card-${dest.id}`}
              onClick={() => onSearchPackages(dest.name)}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col"
            >
              {/* Image area with heart icon */}
              <div className="h-36 sm:h-40 bg-gray-200 relative overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(dest.id);
                  }}
                  className="absolute top-3 right-3 bg-white/80 backdrop-blur p-1.5 rounded-full text-gray-600 hover:text-red-500 transition-colors cursor-pointer shadow-xs"
                >
                  <Heart className={`w-4 h-4 ${wishlistIds.includes(dest.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              {/* Card Meta */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-900">{dest.name}</h3>
                    <div className="flex items-center text-[#FFC107] text-xs font-bold">
                      <span>★</span>
                      <span className="ml-0.5 text-gray-700">{dest.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">{dest.country}</p>
                </div>

                <p className="text-sm font-bold text-gray-900">
                  From <span className="text-lg">{dest.currency}{dest.startingPrice.toLocaleString()}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. "FEATURED TRAVEL PACKAGES" SECTION */}
      <section id="featured-packages-section" className="mt-14 py-12 max-w-7xl mx-auto px-4 sm:px-8 border-t border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Handpicked Vacation Packages</h2>
            <p className="text-xs text-gray-500 mt-1">All-inclusive stays, daily breakfasts, and verified local guides.</p>
          </div>
          <button
            onClick={() => onSelectTab('packages')}
            className="text-[#10B981] font-semibold text-sm hover:underline hidden sm:inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Explore All Packages</span>
            <span>→</span>
          </button>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.slice(0, 3).map((pkg) => {
            const isWishlisted = wishlistIds.includes(pkg.id);
            return (
              <div
                key={pkg.id}
                id={`package-card-${pkg.id}`}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Hero image with badge & wishlist button */}
                <div className="h-44 bg-gray-200 relative overflow-hidden">
                  <img
                    src={pkg.heroImage}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {pkg.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#10B981] text-white text-[10px] font-bold shadow-xs">
                      {pkg.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    id={`wishlist-toggle-${pkg.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(pkg.id);
                    }}
                    className="absolute top-3 right-3 bg-white/80 backdrop-blur p-1.5 rounded-full text-gray-600 hover:text-red-500 transition-colors cursor-pointer shadow-xs"
                    aria-label="Save package"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold drop-shadow-md">
                    <span>{pkg.destination}, {pkg.country}</span>
                    <span className="bg-black/50 px-2 py-0.5 rounded-md text-[11px] font-medium">{pkg.duration}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-900 line-clamp-1">{pkg.name}</h3>
                      <div className="flex items-center text-[#FFC107] text-xs font-bold">
                        <span>★</span>
                        <span className="ml-0.5 text-gray-700">{pkg.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">{pkg.tagline}</p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400">Starting from</p>
                      <p className="text-base font-bold text-gray-900">
                        {pkg.currency}{pkg.price.toLocaleString()}
                      </p>
                    </div>

                    <button
                      type="button"
                      id={`view-package-${pkg.id}`}
                      onClick={() => onSelectPackage(pkg)}
                      className="bg-[#FFC107] text-black font-bold text-xs px-4 py-2 rounded-lg hover:bg-[#ffca2c] transition-colors cursor-pointer shadow-xs"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. "DON'T KNOW WHERE TO GO?" AI PLANNER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
        <div className="bg-green-50 px-6 sm:px-12 py-8 rounded-2xl border border-green-100">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Don't know where to go?</h3>
              <p className="text-sm text-gray-600">Let our AI plan your dream trip in seconds.</p>
            </div>

            {/* AI Prompt Bar */}
            <form
              onSubmit={handleAiSubmit}
              className="w-full max-w-lg relative flex items-center"
            >
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Plan a 5-day Dubai trip for 2 people under ₹80,000"
                className="w-full bg-white border-0 rounded-xl px-4 py-3 pr-28 text-sm shadow-sm ring-1 ring-green-100 focus:ring-2 focus:ring-[#10B981] outline-hidden text-gray-800 placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="absolute right-2 top-1.5 bg-[#FFC107] text-black font-bold px-4 py-1.5 rounded-lg text-xs hover:bg-[#ffca2c] transition-colors cursor-pointer"
              >
                Plan My Trip
              </button>
            </form>

            {/* Social Proof Avatars */}
            <div className="flex items-center space-x-3">
              <div className="flex -space-x-2">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Traveler" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Traveler" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Traveler" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              </div>
              <span className="text-xs text-gray-500 self-center">
                <span className="font-bold text-gray-900">12k+</span> trips planned
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FLOATING LIVE DEALS NOTIFICATION PILL */}
      <aside
        aria-label="Live deals updates"
        onClick={() => onSelectTab('flights')}
        className="fixed bottom-6 right-6 z-40 bg-[#10B981] text-white px-4 py-2.5 rounded-full shadow-lg flex items-center space-x-2 animate-bounce cursor-pointer hover:bg-[#0ea571] transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
        </svg>
        <span className="text-sm font-bold">Live deals updated 2m ago</span>
      </aside>
    </div>
  );
};

