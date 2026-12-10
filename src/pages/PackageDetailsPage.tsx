import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Star, Clock, MapPin, Check, X, ShieldCheck, Heart, ChevronDown, ChevronUp, Users, Calendar, AlertCircle, Building2, Plane, Sparkles } from 'lucide-react';
import { TravelPackage } from '../types';

interface PackageDetailsPageProps {
  packageData: TravelPackage | null;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onBookPackage: (pkg: TravelPackage) => void;
  onBack: () => void;
  onViewItinerary: (pkg: TravelPackage) => void;
}

export const PackageDetailsPage: React.FC<PackageDetailsPageProps> = ({
  packageData,
  isWishlisted,
  onToggleWishlist,
  onBookPackage,
  onBack,
  onViewItinerary,
}) => {
  const [activeDayAccordion, setActiveDayAccordion] = useState<number | null>(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!packageData) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6 text-center">
        <div className="space-y-4 max-w-md">
          <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-neutral-900">Package Not Found</h2>
          <p className="text-xs text-neutral-500">
            The travel package you requested might have expired or is temporarily unavailable.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-bold"
          >
            Return to Explore
          </button>
        </div>
      </div>
    );
  }

  const allImages = [packageData.heroImage, ...(packageData.gallery || [])];
  const inclusionsList = packageData.included || packageData.inclusions || [];
  const exclusionsList = packageData.notIncluded || packageData.exclusions || [];
  const hotelDetails = packageData.includedHotel || {
    name: packageData.hotelInfo?.name || 'Luxury 5-Star Resort',
    stars: packageData.hotelInfo?.rating ? Math.round(packageData.hotelInfo.rating) : 5,
    location: packageData.destination,
    photo: packageData.hotelInfo?.image || packageData.heroImage,
    amenities: ['Free High-Speed Wi-Fi', 'Breakfast Buffet Included', 'Swimming Pool', 'Luxury Spa']
  };

  return (
    <div id="package-details-page-root" className="bg-neutral-50/50 min-h-screen pb-32">
      {/* Top Back Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-neutral-200 text-xs font-bold text-neutral-800 hover:bg-neutral-100 transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Packages</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleWishlist(packageData.id)}
            className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all ${
              isWishlisted
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-emerald-500 text-emerald-500' : ''}`} />
            <span>{isWishlisted ? 'Saved to Wishlist' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* 1. CINEMATIC HERO & GALLERY */}
        <div className="space-y-3">
          <div className="relative aspect-21/9 md:aspect-21/8 rounded-3xl overflow-hidden shadow-lg bg-neutral-900">
            <img
              src={allImages[activeImageIndex] || packageData.heroImage}
              alt={packageData.name}
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold">
                    {packageData.destination}, {packageData.country}
                  </span>
                  <span className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {packageData.rating} ({packageData.reviewsCount} reviews)
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight">{packageData.name}</h1>
                <p className="text-xs sm:text-sm text-neutral-200 mt-1">{packageData.tagline}</p>
              </div>

              <div className="text-left md:text-right shrink-0">
                <span className="text-xs text-neutral-300 block">All-inclusive per traveler</span>
                <span className="text-3xl font-black text-amber-400">
                  {packageData.currency}{packageData.price.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Thumbnail Gallery Row */}
          {allImages.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === idx ? 'border-amber-400 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2. GRID DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT 2 COLUMNS: SECTIONS */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Fact Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold block">Duration</span>
                  <span className="text-xs font-bold text-neutral-900">{packageData.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold block">Stay</span>
                  <span className="text-xs font-bold text-neutral-900">{hotelDetails.stars} Star Resort</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold block">Transfers</span>
                  <span className="text-xs font-bold text-neutral-900">Included</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase font-bold block">Group Size</span>
                  <span className="text-xs font-bold text-neutral-900">Small Group / Pvt</span>
                </div>
              </div>
            </div>

            {/* SECTION 1: OVERVIEW */}
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-4">
              <h2 className="text-lg font-black text-neutral-900">Experience Overview</h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {packageData.overview}
              </p>
            </section>

            {/* SECTION 2: HIGHLIGHTS */}
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-4">
              <h2 className="text-lg font-black text-neutral-900">Curated Trip Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {packageData.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-2xl bg-neutral-50 border border-neutral-100">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-xs font-bold text-neutral-800">{h}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 3: DAY-BY-DAY ITINERARY ACCORDION */}
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-black text-neutral-900">Day-by-Day Itinerary</h2>
                  <p className="text-xs text-neutral-500">Structured schedule crafted for balanced leisure and exploration</p>
                </div>
                <button
                  onClick={() => onViewItinerary(packageData)}
                  className="px-3.5 py-1.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-xs font-bold text-neutral-800"
                >
                  Full Map View
                </button>
              </div>

              <div className="space-y-3 pt-2">
                {packageData.itinerary.map((day) => {
                  const isOpen = activeDayAccordion === day.dayNumber;
                  return (
                    <div
                      key={day.dayNumber}
                      className={`rounded-2xl border transition-all ${
                        isOpen ? 'border-amber-400/80 bg-amber-50/20' : 'border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDayAccordion(isOpen ? null : day.dayNumber)}
                        className="w-full p-4.5 flex items-center justify-between text-left focus:outline-hidden"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-xl bg-amber-400 text-neutral-950 font-black text-xs flex items-center justify-center shrink-0">
                            {day.dayNumber}
                          </span>
                          <div>
                            <h4 className="text-sm font-bold text-neutral-900">{day.title}</h4>
                            <span className="text-[11px] text-neutral-500 font-medium">{day.theme}</span>
                          </div>
                        </div>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-neutral-700" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 border-t border-amber-100/60 space-y-3">
                          {day.activities.map((act) => (
                            <div key={act.id} className="flex items-start gap-3 p-3 rounded-xl bg-white border border-neutral-100 shadow-xs">
                              <div className="text-right w-20 shrink-0">
                                <span className="text-xs font-bold text-neutral-900 block">{act.time}</span>
                                <span className="text-[10px] text-neutral-400">{act.duration}</span>
                              </div>
                              <div className="w-px h-10 bg-neutral-200 shrink-0" />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <h5 className="text-xs font-bold text-neutral-900">{act.title}</h5>
                                  <span className="text-[10px] capitalize px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600">
                                    {act.category}
                                  </span>
                                </div>
                                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{act.description}</p>
                                <span className="text-[10px] text-neutral-400 flex items-center gap-1 mt-1">
                                  <MapPin className="w-3 h-3" /> {act.location}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECTION 4 & 5: WHAT'S INCLUDED & NOT INCLUDED */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Included */}
              <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-xs space-y-3">
                <h3 className="text-sm font-black text-neutral-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  What's Included
                </h3>
                <ul className="space-y-2">
                  {inclusionsList.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Not Included */}
              <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-xs space-y-3">
                <h3 className="text-sm font-black text-neutral-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  What's Not Included
                </h3>
                <ul className="space-y-2">
                  {exclusionsList.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-600">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* SECTION 6: HOTEL INFORMATION */}
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-4">
              <h2 className="text-lg font-black text-neutral-900">Included Accommodation</h2>
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <img
                  src={hotelDetails.photo}
                  alt={hotelDetails.name}
                  className="w-full sm:w-48 h-36 rounded-2xl object-cover"
                />
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-bold">
                      {hotelDetails.stars} Star Stay
                    </span>
                    <span className="text-xs text-neutral-400">{hotelDetails.location}</span>
                  </div>
                  <h4 className="text-base font-bold text-neutral-900">{hotelDetails.name}</h4>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {hotelDetails.amenities.map((am) => (
                      <span key={am} className="text-[11px] font-medium bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-lg">
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 7: IMPORTANT INFORMATION & TERMS */}
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-3">
              <h2 className="text-lg font-black text-neutral-900">Important Travel Guidelines</h2>
              <ul className="space-y-2 text-xs text-neutral-600 leading-relaxed list-disc list-inside">
                <li>Valid passport with at least 6 months validity required for international travel.</li>
                <li>Free cancellation up to 72 hours prior to departure date with full refund.</li>
                <li>Complimentary baggage allowance includes 1x check-in (25kg) and 1x cabin (7kg).</li>
                <li>Hotel check-in standard time is 14:00 and check-out is 11:00 local time.</li>
              </ul>
            </section>
          </div>

          {/* RIGHT COLUMN: BOOKING SIDEBAR WIDGET */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-md sticky top-24 space-y-5">
              <div>
                <span className="text-[10px] uppercase font-bold text-neutral-400 block">Package Price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-neutral-950">
                    {packageData.currency}{packageData.price.toLocaleString()}
                  </span>
                  {packageData.originalPrice && (
                    <span className="text-sm text-neutral-400 line-through">
                      {packageData.currency}{packageData.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                <span className="text-xs text-emerald-600 font-semibold mt-0.5 block">
                  Includes all taxes & airport fees
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-50 space-y-2 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Departure Point</span>
                  <span className="font-bold text-neutral-900">DEL / BOM</span>
                </div>
                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="font-bold text-neutral-900">{packageData.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hotel Rating</span>
                  <span className="font-bold text-neutral-900">{hotelDetails.stars} Stars</span>
                </div>
              </div>

              <button
                type="button"
                id="sidebar-book-package-btn"
                onClick={() => onBookPackage(packageData)}
                className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-sm transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Book Package Now</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Instant Confirmation & Flexible EMI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. STICKY BOTTOM BAR (MOBILE & TABLET CONVENIENCE) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-neutral-200/80 p-4 shadow-xl flex items-center justify-between max-w-7xl mx-auto sm:px-8">
        <div>
          <span className="text-xs text-neutral-500 block font-medium">Starting from</span>
          <span className="text-xl font-black text-neutral-950">
            {packageData.currency}{packageData.price.toLocaleString()}
          </span>
        </div>
        <button
          onClick={() => onBookPackage(packageData)}
          id="sticky-book-package-btn"
          className="px-8 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-xs sm:text-sm transition-all shadow-md active:scale-95"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};
