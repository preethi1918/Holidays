import React, { useState, useMemo } from 'react';
import {
  Building2,
  Star,
  MapPin,
  SlidersHorizontal,
  RotateCcw,
  List,
  Map as MapIcon,
  ArrowRight,
  X,
} from 'lucide-react';
import { Hotel } from '../types';
import { SafeImage } from '../components/SafeImage';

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
  onBookHotel,
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [maxPrice, setMaxPrice] = useState<number>(35000);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [activeMapHotel, setActiveMapHotel] = useState<Hotel | null>(null);

  const availableAmenities = [
    'Free WiFi',
    'Infinity Pool',
    'Spa',
    'Breakfast',
    'Fitness Center',
    'Private Beach',
  ];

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
    <div id="hotel-search-page-root" className="bg-[#F1F3F6] min-h-screen py-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-5 rounded-md border border-slate-200 shadow-xs">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2874F0]">
              Friendly Holidays Verified Stays
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Hotels in {searchDestination || 'Top Destinations'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing {filteredHotels.length} handpicked hotels & resorts
            </p>
          </div>

          {/* List / Map Toggle */}
          <div className="flex items-center gap-2">
            <div className="flex bg-[#F1F3F6] p-1 rounded-sm border border-slate-200">
              <button
                type="button"
                id="view-mode-list-btn"
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-sm text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'list' ? 'bg-white text-[#2874F0] shadow-xs' : 'text-slate-600 hover:text-slate-900'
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
                className={`flex items-center gap-2 px-4 py-1.5 rounded-sm text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'map' ? 'bg-white text-[#2874F0] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MapIcon className="w-4 h-4 text-[#388E3C]" />
                <span>Interactive Map</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* LEFT SIDEBAR FILTERS */}
          <aside
            id="hotel-filters-sidebar"
            className="lg:col-span-1 bg-white p-5 rounded-md border border-slate-200 shadow-xs space-y-5 self-start sticky top-24"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#2874F0]" />
                <h3 className="text-sm font-extrabold text-slate-900">Filter Hotels</h3>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-[#2874F0] hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Price Per Night Slider */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-slate-700">Max Price / Night</label>
                <span className="font-extrabold text-slate-900 tabular-nums">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={3000}
                max={40000}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#2874F0] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
                <span>₹3,000</span>
                <span>₹40,000</span>
              </div>
            </div>

            {/* Star Rating */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">Property Class</label>
              <div className="grid grid-cols-3 gap-2">
                {[5, 4, 3].map((star) => {
                  const isChecked = selectedStars.includes(star);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => toggleStar(star)}
                      className={`p-2 rounded-sm border text-center text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                        isChecked
                          ? 'border-[#2874F0] bg-[#2874F0] text-white'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{star}</span>
                      <Star className={`w-3 h-3 ${isChecked ? 'fill-[#FFE500] text-[#FFE500]' : 'fill-amber-400 text-amber-400'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Rating Score */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">Guest Review Score</label>
              <div className="space-y-1.5">
                {[
                  { val: 0, label: 'Any Rating' },
                  { val: 4.5, label: '4.5★ & Above' },
                  { val: 4.8, label: '4.8★ & Exceptional' },
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setMinRating(item.val)}
                    className={`w-full p-2 rounded-sm text-left text-xs font-semibold transition-all cursor-pointer ${
                      minRating === item.val
                        ? 'bg-[#2874F0] text-white font-bold'
                        : 'bg-[#F1F3F6] text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">Key Amenities</label>
              <div className="space-y-2">
                {availableAmenities.map((amenity) => {
                  const isChecked = selectedAmenities.includes(amenity);
                  return (
                    <label
                      key={amenity}
                      className="flex items-center justify-between text-xs text-slate-700 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAmenity(amenity)}
                          className="w-4 h-4 rounded-xs accent-[#2874F0] border-slate-300"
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
            {viewMode === 'list' && (
              <div className="space-y-4">
                {loading && (
                  <div className="space-y-4">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="bg-white p-6 rounded-md border border-slate-200 animate-pulse h-48" />
                    ))}
                  </div>
                )}

                {!loading && filteredHotels.length === 0 && (
                  <div className="bg-white p-12 rounded-md border border-slate-200 text-center space-y-4">
                    <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
                    <h3 className="text-base font-bold text-slate-800">No hotels matched your selected filters</h3>
                    <p className="text-xs text-slate-500">Try broadening your star rating or price range.</p>
                    <button
                      onClick={resetFilters}
                      className="px-6 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}

                {!loading &&
                  filteredHotels.map((hotel) => {
                    const discountPct =
                      hotel.originalPrice && hotel.originalPrice > hotel.pricePerNight
                        ? Math.round(((hotel.originalPrice - hotel.pricePerNight) / hotel.originalPrice) * 100)
                        : 0;
                    return (
                      <div
                        key={hotel.id}
                        id={`hotel-card-${hotel.id}`}
                        className="bg-white rounded-md overflow-hidden border border-slate-200 hover:border-[#2874F0]/50 hover:shadow-md transition-all flex flex-col md:flex-row group"
                      >
                        <div className="relative md:w-72 h-56 md:h-auto shrink-0 overflow-hidden bg-slate-100">
                          <SafeImage
                            src={hotel.thumbnail}
                            alt={hotel.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 px-2 py-0.5 rounded-sm bg-white/95 text-xs font-bold text-slate-900 flex items-center gap-1 shadow-xs">
                            <Star className="w-3.5 h-3.5 fill-[#FFE500] text-amber-500" />
                            <span>{hotel.stars} Star</span>
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#2874F0] transition-colors">
                                  {hotel.name}
                                </h3>
                                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                  <MapPin className="w-3.5 h-3.5 text-[#2874F0]" />
                                  {hotel.address}, {hotel.city}
                                </p>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-[#388E3C] text-white text-xs font-bold">
                                  {hotel.rating.toFixed(1)}
                                  <Star className="w-3 h-3 fill-white text-white" />
                                </span>
                                <span className="block text-[10px] text-slate-400 mt-0.5">
                                  {hotel.reviewCount.toLocaleString('en-IN')} reviews
                                </span>
                              </div>
                            </div>

                            <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                              {hotel.tagline}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mt-3">
                              {hotel.amenities.slice(0, 4).map((am) => (
                                <span
                                  key={am}
                                  className="text-[11px] font-semibold text-slate-600 bg-[#F1F3F6] px-2.5 py-0.5 rounded-sm"
                                >
                                  {am}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 block">Nightly rate</span>
                              <div className="flex items-baseline gap-2">
                                <span className="text-xl font-extrabold text-slate-900 tabular-nums">
                                  {hotel.currency}{hotel.pricePerNight.toLocaleString('en-IN')}
                                </span>
                                {hotel.originalPrice && (
                                  <span className="text-xs text-slate-400 line-through tabular-nums">
                                    {hotel.currency}{hotel.originalPrice.toLocaleString('en-IN')}
                                  </span>
                                )}
                                {discountPct > 0 && (
                                  <span className="text-xs font-bold text-[#388E3C]">{discountPct}% off</span>
                                )}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onBookHotel(hotel)}
                              id={`book-hotel-${hotel.id}`}
                              className="px-5 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs transition-all shadow-xs active:scale-95 flex items-center gap-1.5 cursor-pointer"
                            >
                              <span>Book Hotel</span>
                              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {/* VIEW 2: INTERACTIVE MAP VIEW */}
            {viewMode === 'map' && (
              <div id="hotel-interactive-map-view" className="relative h-[580px] bg-[#172337] rounded-md overflow-hidden shadow-md border border-slate-700">
                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center">
                  <div className="text-center opacity-20 text-white select-none pointer-events-none">
                    <Building2 className="w-24 h-24 mx-auto mb-2" />
                    <p className="text-sm font-bold uppercase tracking-widest">Interactive Property Map</p>
                  </div>
                </div>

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
                        className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-sm font-extrabold text-xs transition-all duration-300 shadow-xl flex items-center gap-1.5 cursor-pointer tabular-nums ${
                          isSelected
                            ? 'bg-[#FFE500] text-slate-900 scale-115 ring-4 ring-[#FFE500]/30 z-30'
                            : 'bg-white text-slate-900 hover:scale-105 z-10'
                        }`}
                      >
                        <Building2 className="w-3.5 h-3.5 text-[#2874F0]" />
                        <span>₹{h.pricePerNight.toLocaleString('en-IN')}</span>
                      </button>
                    );
                  })}
                </div>

                {activeMapHotel && (
                  <div className="absolute bottom-5 left-5 right-5 md:right-auto md:w-96 bg-white rounded-md p-4 shadow-2xl border border-slate-200 z-40">
                    <div className="relative aspect-[16/9] rounded-sm overflow-hidden mb-3">
                      <SafeImage
                        src={activeMapHotel.thumbnail}
                        alt={activeMapHotel.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => setActiveMapHotel(null)}
                        className="absolute top-2 right-2 p-1.5 rounded-sm bg-black/60 text-white hover:bg-black cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#2874F0]">{activeMapHotel.stars} Star Luxury</span>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-[#388E3C] text-white text-[11px] font-bold">
                          {activeMapHotel.rating.toFixed(1)} ★
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900 line-clamp-1">{activeMapHotel.name}</h4>
                      <p className="text-xs text-slate-500 line-clamp-1">{activeMapHotel.address}</p>
                    </div>
                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-base font-extrabold text-slate-900 tabular-nums">
                          ₹{activeMapHotel.pricePerNight.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-slate-400"> / night</span>
                      </div>
                      <button
                        onClick={() => onBookHotel(activeMapHotel)}
                        className="px-4 py-2 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs cursor-pointer"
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
