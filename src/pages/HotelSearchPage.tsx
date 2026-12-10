import React, { useState, useMemo } from 'react';
import { Building2, Star, MapPin, SlidersHorizontal, RotateCcw, List, Map as MapIcon, Wifi, Sparkles, Coffee, ShieldCheck, Check, ArrowRight, X, Heart } from 'lucide-react';
import { Hotel } from '../types';

interface HotelSearchPageProps {
  hotels: Hotel[];
  loading: boolean;
  searchDestination: string;
  onSelectHotel: (hotel: Hotel) => void;
  onBookHotel: (hotel: Hotel) => void;
}

export const HotelSearchPage: React.FC<HotelSearchPageProps> = ({
  hotels,
  loading,
  searchDestination,
  onSelectHotel,
  onBookHotel,
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [maxPrice, setMaxPrice] = useState<number>(35000);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [activeMapHotel, setActiveMapHotel] = useState<Hotel | null>(null);

  const availableAmenities = ['Free High-Speed Wi-Fi', 'Infinity Pool', 'Luxury Spa', 'Buffet Breakfast Included', 'Fitness Center', 'Private Beach'];

  const toggleStar = (star: number) => {
    if (selectedStars.includes(star)) {
      setSelectedStars(selectedStars.filter((s) => s !== star));
    } else {
      setSelectedStars([...selectedStars, star]);
    }
  };

  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const resetFilters = () => {
    setMaxPrice(35000);
    setSelectedStars([]);
    setMinRating(0);
    setSelectedAmenities([]);
  };

  // Filter logic
  const filteredHotels = useMemo(() => {
    return hotels.filter((h) => {
      if (h.pricePerNight > maxPrice) return false;
      if (selectedStars.length > 0 && !selectedStars.includes(h.stars)) return false;
      if (minRating > 0 && h.rating < minRating) return false;
      if (selectedAmenities.length > 0) {
        const hasAll = selectedAmenities.every((req) =>
          h.amenities.some((a) => a.toLowerCase().includes(req.toLowerCase()))
        );
        if (!hasAll) return false;
      }
      return true;
    });
  }, [hotels, maxPrice, selectedStars, minRating, selectedAmenities]);

  return (
    <div id="hotel-search-page-root" className="bg-neutral-50/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-xs">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Verified Stays & Resorts
            </span>
            <h1 className="text-2xl font-black text-neutral-900 tracking-tight">
              Hotels in {searchDestination || 'Global Destinations'}
            </h1>
            <p className="text-xs text-neutral-500 mt-0.5">
              Showing {filteredHotels.length} luxury & boutique accommodations
            </p>
          </div>

          {/* List / Map Toggle */}
          <div className="flex items-center gap-2">
            <div className="flex bg-neutral-100 p-1 rounded-2xl border border-neutral-200">
              <button
                type="button"
                id="view-mode-list-btn"
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'list' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <List className="w-4 h-4" />
                <span>List View</span>
              </button>
              <button
                type="button"
                id="view-mode-map-btn"
                onClick={() => {
                  setViewMode('map');
                  if (filteredHotels.length > 0 && !activeMapHotel) {
                    setActiveMapHotel(filteredHotels[0]);
                  }
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'map' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <MapIcon className="w-4 h-4 text-emerald-600" />
                <span>Interactive Map</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* LEFT SIDEBAR FILTERS */}
          <aside
            id="hotel-filters-sidebar"
            className="lg:col-span-1 bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-xs space-y-6 self-start sticky top-24"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-neutral-700" />
                <h3 className="text-sm font-black text-neutral-900">Filter Hotels</h3>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-amber-600 hover:text-amber-700 font-bold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Price Per Night Slider */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-neutral-700">Max Price / Night</label>
                <span className="font-black text-neutral-900">₹{maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={3000}
                max={40000}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-400">
                <span>₹3,000</span>
                <span>₹40,000</span>
              </div>
            </div>

            {/* Star Rating */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-100">
              <label className="block text-xs font-bold text-neutral-700">Property Class</label>
              <div className="grid grid-cols-3 gap-2">
                {[5, 4, 3].map((star) => {
                  const isChecked = selectedStars.includes(star);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => toggleStar(star)}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                        isChecked
                          ? 'border-amber-400 bg-amber-50 text-neutral-900'
                          : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                      }`}
                    >
                      <span>{star}</span>
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Rating Score */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-100">
              <label className="block text-xs font-bold text-neutral-700">Guest Review Score</label>
              <div className="space-y-1.5">
                {[
                  { val: 0, label: 'Any Rating' },
                  { val: 8.5, label: '8.5+ Very Good' },
                  { val: 9.0, label: '9.0+ Exceptional' },
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setMinRating(item.val)}
                    className={`w-full p-2 rounded-xl text-left text-xs font-medium transition-all ${
                      minRating === item.val
                        ? 'bg-neutral-900 text-white font-bold'
                        : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-100">
              <label className="block text-xs font-bold text-neutral-700">Key Amenities</label>
              <div className="space-y-2">
                {availableAmenities.map((amenity) => {
                  const isChecked = selectedAmenities.includes(amenity);
                  return (
                    <label
                      key={amenity}
                      className="flex items-center justify-between text-xs text-neutral-700 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAmenity(amenity)}
                          className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400 border-neutral-300"
                        />
                        <span>{amenity}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RIGHT RESULTS AREA */}
          <main className="lg:col-span-3">
            {/* VIEW 1: LIST VIEW */}
            {viewMode === 'list' && (
              <div className="space-y-6">
                {loading && (
                  <div className="space-y-4">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="bg-white p-6 rounded-3xl border border-neutral-200/80 animate-pulse h-48" />
                    ))}
                  </div>
                )}

                {!loading && filteredHotels.length === 0 && (
                  <div className="bg-white p-12 rounded-3xl border border-neutral-200/80 text-center space-y-4">
                    <Building2 className="w-12 h-12 text-neutral-300 mx-auto" />
                    <h3 className="text-base font-bold text-neutral-800">No hotels matched your selected filters</h3>
                    <p className="text-xs text-neutral-500">Try broadening your star rating or price range.</p>
                    <button
                      onClick={resetFilters}
                      className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-bold text-xs"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}

                {!loading &&
                  filteredHotels.map((hotel) => (
                    <div
                      key={hotel.id}
                      id={`hotel-card-${hotel.id}`}
                      className="bg-white rounded-3xl overflow-hidden border border-neutral-200/80 hover:border-neutral-300 hover:shadow-lg transition-all flex flex-col md:flex-row group"
                    >
                      {/* Thumbnail Image */}
                      <div className="relative md:w-72 h-56 md:h-auto shrink-0 overflow-hidden bg-neutral-100">
                        <img
                          src={hotel.thumbnail}
                          alt={hotel.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-white/90 backdrop-blur-md text-xs font-bold text-neutral-900 flex items-center gap-1 shadow-xs">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{hotel.stars} Star</span>
                        </div>
                      </div>

                      {/* Info & Pricing */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-lg font-black text-neutral-900 group-hover:text-amber-600 transition-colors">
                                {hotel.name}
                              </h3>
                              <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                                {hotel.address}, {hotel.city}
                              </p>
                            </div>

                            {/* Rating Badge */}
                            <div className="text-right shrink-0">
                              <span className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-extrabold">
                                {hotel.rating} / 10
                              </span>
                              <span className="block text-[10px] text-neutral-400 mt-0.5">
                                {hotel.reviewsCount} verified reviews
                              </span>
                            </div>
                          </div>

                          {/* Room Type & Description */}
                          <p className="text-xs text-neutral-600 mt-2 line-clamp-2 leading-relaxed">
                            {hotel.description}
                          </p>

                          {/* Amenities Tags */}
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {hotel.amenities.slice(0, 4).map((am) => (
                              <span
                                key={am}
                                className="text-[11px] font-semibold text-neutral-600 bg-neutral-100 px-2.5 py-0.5 rounded-lg"
                              >
                                {am}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Pricing & CTA */}
                        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-neutral-400 block">Nightly rate</span>
                            <div className="text-xl font-black text-neutral-950">
                              {hotel.currency}{hotel.pricePerNight.toLocaleString()}
                              <span className="text-xs font-normal text-neutral-500"> / night</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onBookHotel(hotel)}
                              id={`book-hotel-${hotel.id}`}
                              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-xs transition-all shadow-xs active:scale-95 flex items-center gap-1.5"
                            >
                              <span>Reserve Now</span>
                              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* VIEW 2: INTERACTIVE MAP VIEW */}
            {viewMode === 'map' && (
              <div id="hotel-interactive-map-view" className="relative h-[600px] bg-neutral-900 rounded-3xl overflow-hidden shadow-lg border border-neutral-800">
                {/* Visual Map Canvas Representation with Realistic Styling */}
                <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] bg-neutral-900 flex items-center justify-center">
                  <div className="text-center opacity-20 text-white select-none pointer-events-none">
                    <Building2 className="w-24 h-24 mx-auto mb-2" />
                    <p className="text-sm font-bold uppercase tracking-widest">Interactive Geographic Map Engine</p>
                  </div>
                </div>

                {/* Map Pins overlay based on coordinates */}
                <div className="absolute inset-0 p-8">
                  {filteredHotels.map((h, index) => {
                    const isSelected = activeMapHotel?.id === h.id;
                    const topOffsets = ['20%', '45%', '65%', '30%', '55%'];
                    const leftOffsets = ['25%', '60%', '35%', '75%', '50%'];
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setActiveMapHotel(h)}
                        style={{
                          top: topOffsets[index % topOffsets.length],
                          left: leftOffsets[index % leftOffsets.length],
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full font-black text-xs transition-all duration-300 shadow-xl flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-amber-400 text-neutral-950 scale-125 ring-4 ring-amber-400/30 z-30'
                            : 'bg-white text-neutral-900 hover:scale-110 z-10'
                        }`}
                      >
                        <Building2 className="w-3.5 h-3.5" />
                        <span>₹{h.pricePerNight.toLocaleString()}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Floating Hotel Card Preview on Map */}
                {activeMapHotel && (
                  <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-96 bg-white rounded-3xl p-4 shadow-2xl border border-neutral-100 z-40 animate-in fade-in slide-in-from-bottom-4">
                    <div className="relative aspect-16/9 rounded-2xl overflow-hidden mb-3">
                      <img
                        src={activeMapHotel.thumbnail}
                        alt={activeMapHotel.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => setActiveMapHotel(null)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-amber-600">{activeMapHotel.stars} Star Luxury</span>
                        <span className="text-xs font-black text-emerald-600">{activeMapHotel.rating} / 10</span>
                      </div>
                      <h4 className="text-sm font-black text-neutral-900 line-clamp-1">{activeMapHotel.name}</h4>
                      <p className="text-xs text-neutral-500 line-clamp-1">{activeMapHotel.address}</p>
                    </div>
                    <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center justify-between">
                      <div>
                        <span className="text-base font-black text-neutral-950">
                          ₹{activeMapHotel.pricePerNight.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-neutral-400"> / night</span>
                      </div>
                      <button
                        onClick={() => onBookHotel(activeMapHotel)}
                        className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-bold text-xs"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
