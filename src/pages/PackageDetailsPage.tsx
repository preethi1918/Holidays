import React, { useState } from 'react';
import {
  ArrowLeft,
  Star,
  Clock,
  MapPin,
  Check,
  X,
  ShieldCheck,
  Heart,
  ChevronDown,
  ChevronUp,
  Users,
  AlertCircle,
  Building2,
  Plane,
  BadgePercent,
} from 'lucide-react';
import { TravelPackage } from '../types';
import { SafeImage } from '../components/SafeImage';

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
      <div className="min-h-[70vh] bg-[#F1F3F6] flex items-center justify-center p-6 text-center">
        <div className="bg-white border border-slate-200 rounded-md p-8 space-y-4 max-w-md shadow-xs">
          <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Package Not Found</h2>
          <p className="text-xs text-slate-500">
            The travel package you requested might have expired or is temporarily unavailable.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-2.5 rounded-sm bg-[#2874F0] hover:bg-[#1f62d6] text-white text-xs font-bold cursor-pointer"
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
    amenities: ['Free High-Speed Wi-Fi', 'Breakfast Buffet Included', 'Swimming Pool', 'Luxury Spa'],
  };

  const discountPct =
    packageData.originalPrice && packageData.originalPrice > packageData.price
      ? Math.round(((packageData.originalPrice - packageData.price) / packageData.originalPrice) * 100)
      : 0;

  return (
    <div id="package-details-page-root" className="bg-[#F1F3F6] min-h-screen pb-32 lg:pb-16">
      {/* Top Back Navigation Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#F1F3F6] border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#2874F0]" />
            <span>Back to Holiday Packages</span>
          </button>

          <button
            onClick={() => onToggleWishlist(packageData.id)}
            className={`px-3.5 py-1.5 rounded-sm border flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
              isWishlisted
                ? 'bg-red-50 text-red-600 border-red-200'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
            <span>{isWishlisted ? 'Saved to Wishlist' : 'Save Package'}</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* 1. HERO & GALLERY */}
        <div className="bg-white p-4 sm:p-5 rounded-md border border-slate-200 shadow-xs space-y-3">
          <div className="relative aspect-[16/9] md:aspect-[21/8] rounded-md overflow-hidden bg-slate-900">
            <SafeImage
              src={allImages[activeImageIndex] || packageData.heroImage}
              alt={packageData.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-sm bg-[#2874F0] text-white text-xs font-bold">
                    {packageData.destination}, {packageData.country}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-[#388E3C] text-white px-2 py-0.5 rounded-sm text-xs font-bold">
                    {packageData.rating.toFixed(1)}
                    <Star className="w-3 h-3 fill-white text-white" />
                  </span>
                  <span className="text-xs text-slate-200 font-medium">
                    ({packageData.reviewsCount.toLocaleString('en-IN')} Verified Reviews)
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{packageData.name}</h1>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl">{packageData.tagline}</p>
              </div>

              <div className="text-left md:text-right shrink-0">
                <span className="text-[11px] text-slate-300 block font-medium">Special Package Fare</span>
                <div className="flex items-baseline md:justify-end gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#FFE500] tabular-nums">
                    {packageData.currency}{packageData.price.toLocaleString('en-IN')}
                  </span>
                  {packageData.originalPrice && (
                    <span className="text-sm text-slate-300 line-through tabular-nums">
                      {packageData.currency}{packageData.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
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
                  className={`relative w-24 h-16 rounded-sm overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-[#2874F0] shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <SafeImage src={img} alt={`${packageData.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2. GRID DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT 2 COLUMNS: SECTIONS */}
          <div className="lg:col-span-2 space-y-5">
            {/* Quick Fact Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-md border border-slate-200 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-blue-50 text-[#2874F0] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Duration</span>
                  <span className="text-xs font-bold text-slate-900">{packageData.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-emerald-50 text-[#388E3C] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Stay</span>
                  <span className="text-xs font-bold text-slate-900">{hotelDetails.stars} Star Resort</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-yellow-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Transfers</span>
                  <span className="text-xs font-bold text-slate-900">Private Included</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Group Size</span>
                  <span className="text-xs font-bold text-slate-900">Small Group / Pvt</span>
                </div>
              </div>
            </div>

            {/* SECTION 1: OVERVIEW */}
            <section className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-xs space-y-3">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Experience Overview</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{packageData.overview}</p>
            </section>

            {/* SECTION 2: HIGHLIGHTS */}
            <section className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Curated Trip Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {packageData.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-md bg-[#F1F3F6]/70 border border-slate-200/80">
                    <div className="w-5 h-5 rounded-full bg-[#388E3C] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-xs font-semibold text-slate-800">{h}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 3: DAY-BY-DAY ITINERARY ACCORDION */}
            <section className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Day-by-Day Itinerary</h2>
                  <p className="text-xs text-slate-500">Structured schedule crafted for balanced leisure and exploration</p>
                </div>
                <button
                  onClick={() => onViewItinerary(packageData)}
                  className="px-3.5 py-1.5 rounded-sm border border-[#2874F0] text-[#2874F0] hover:bg-blue-50 text-xs font-bold cursor-pointer shrink-0"
                >
                  Full Map View
                </button>
              </div>

              <div className="space-y-3 pt-1">
                {packageData.itinerary.map((day) => {
                  const isOpen = activeDayAccordion === day.dayNumber;
                  return (
                    <div
                      key={day.dayNumber}
                      className={`rounded-md border transition-all ${
                        isOpen ? 'border-[#2874F0] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDayAccordion(isOpen ? null : day.dayNumber)}
                        className="w-full p-4 flex items-center justify-between text-left focus:outline-hidden cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-sm bg-[#2874F0] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                            {day.dayNumber}
                          </span>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">{day.title}</h4>
                            <span className="text-[11px] text-slate-500 font-medium">{day.theme}</span>
                          </div>
                        </div>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-[#2874F0]" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-slate-200/70 space-y-2.5">
                          {day.activities.map((act) => (
                            <div key={act.id} className="flex items-start gap-3 p-3 rounded-md bg-white border border-slate-200/80 shadow-xs">
                              <div className="text-right w-20 shrink-0">
                                <span className="text-xs font-bold text-slate-900 block tabular-nums">{act.time}</span>
                                <span className="text-[10px] text-slate-400">{act.duration}</span>
                              </div>
                              <div className="w-px h-10 bg-slate-200 shrink-0" />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h5 className="text-xs font-bold text-slate-900">{act.title}</h5>
                                  <span className="text-[10px] capitalize px-2 py-0.5 rounded-sm bg-[#F1F3F6] text-slate-600 font-semibold">
                                    {act.category}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{act.description}</p>
                                <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                                  <MapPin className="w-3 h-3 text-[#2874F0]" /> {act.location}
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
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white p-5 rounded-md border border-slate-200 shadow-xs space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#388E3C]" />
                  What's Included
                </h3>
                <ul className="space-y-2">
                  {inclusionsList.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-[#388E3C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-5 rounded-md border border-slate-200 shadow-xs space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  What's Not Included
                </h3>
                <ul className="space-y-2">
                  {exclusionsList.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* SECTION 6: HOTEL INFORMATION */}
            <section className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Included Accommodation</h2>
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <SafeImage
                  src={hotelDetails.photo}
                  alt={hotelDetails.name}
                  className="w-full sm:w-48 h-36 rounded-md object-cover border border-slate-200 shrink-0"
                />
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-sm bg-[#388E3C] text-white text-xs font-bold">
                      {hotelDetails.stars} Star Stay
                    </span>
                    <span className="text-xs text-slate-500">{hotelDetails.location}</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{hotelDetails.name}</h4>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {hotelDetails.amenities.map((am) => (
                      <span key={am} className="text-[11px] font-medium bg-[#F1F3F6] text-slate-700 px-2.5 py-1 rounded-sm border border-slate-200/70">
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 7: IMPORTANT INFORMATION & TERMS */}
            <section className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-xs space-y-3">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">Important Travel Guidelines</h2>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                <li>Valid government photo ID (or passport with 6 months validity for international trips) required.</li>
                <li>Free cancellation up to 72 hours prior to departure date with transparent refund terms.</li>
                <li>Complimentary baggage allowance includes standard cabin and check-in weight as per airline rules.</li>
                <li>Hotel standard check-in is 14:00 and check-out is 11:00 local time.</li>
              </ul>
            </section>
          </div>

          {/* RIGHT COLUMN: BOOKING SIDEBAR WIDGET */}
          <div className="lg:col-span-1">
            <div className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-sm sticky top-24 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold text-slate-400">Holiday Package Fare</span>
                  {discountPct > 0 && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-emerald-50 text-[#388E3C] text-[11px] font-extrabold">
                      <BadgePercent className="w-3 h-3" />
                      {discountPct}% OFF
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
                    {packageData.currency}{packageData.price.toLocaleString('en-IN')}
                  </span>
                  {packageData.originalPrice && (
                    <span className="text-sm text-slate-400 line-through tabular-nums">
                      {packageData.currency}{packageData.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                <span className="text-xs text-[#388E3C] font-bold mt-1 block">
                  Includes hotel stays, sightseeing & all local taxes
                </span>
              </div>

              <div className="p-3.5 rounded-md bg-[#F1F3F6] space-y-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Departure Gateway</span>
                  <span className="font-bold text-slate-900">DEL / BOM / BLR</span>
                </div>
                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="font-bold text-slate-900">{packageData.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hotel Rating</span>
                  <span className="font-bold text-slate-900">{hotelDetails.stars} Stars</span>
                </div>
              </div>

              <button
                type="button"
                id="sidebar-book-package-btn"
                onClick={() => onBookPackage(packageData)}
                className="w-full py-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-sm transition-all shadow-sm active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Package Now</span>
              </button>

              <button
                type="button"
                onClick={() => onViewItinerary(packageData)}
                className="w-full py-2.5 rounded-sm border border-[#2874F0] text-[#2874F0] hover:bg-blue-50 font-bold text-xs transition-colors cursor-pointer"
              >
                View Full Route & Itinerary
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#388E3C]" />
                <span>Friendly Holidays Assured · Instant Confirmation</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. STICKY BOTTOM BAR (MOBILE & TABLET ONLY) */}
      <div className="lg:hidden fixed bottom-12 md:bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-4 py-3 shadow-xl flex items-center justify-between">
        <div>
          <span className="text-[11px] text-slate-500 block font-medium">Per Traveler</span>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-slate-900 tabular-nums">
              {packageData.currency}{packageData.price.toLocaleString('en-IN')}
            </span>
            {discountPct > 0 && (
              <span className="text-xs font-bold text-[#388E3C]">{discountPct}% off</span>
            )}
          </div>
        </div>
        <button
          onClick={() => onBookPackage(packageData)}
          id="sticky-book-package-btn"
          className="px-7 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs sm:text-sm transition-all shadow-sm active:scale-95 cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};
