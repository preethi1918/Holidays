import React, { useState, useMemo } from 'react';
import {
  Plane,
  Filter,
  SlidersHorizontal,
  ArrowRight,
  RotateCcw,
  Check,
  AlertCircle,
  Luggage,
  Wifi,
} from 'lucide-react';
import { Flight } from '../types';
import { SafeImage } from '../components/SafeImage';

interface FlightSearchPageProps {
  flights: Flight[];
  loading: boolean;
  searchParams: {
    from?: string;
    to?: string;
    departureDate?: string;
    travelers?: number;
    cabinClass?: string;
  };
  onSelectFlight: (flight: Flight) => void;
  onModifySearch: () => void;
}

export const FlightSearchPage: React.FC<FlightSearchPageProps> = ({
  flights,
  loading,
  searchParams,
  onSelectFlight,
  onModifySearch,
}) => {
  const [maxPrice, setMaxPrice] = useState<number>(60000);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [selectedStops, setSelectedStops] = useState<number | 'all'>('all');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'cheapest' | 'fastest' | 'earliest'>('cheapest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const allAirlines = useMemo(() => {
    const set = new Set(flights.map((f) => f.airline));
    return Array.from(set);
  }, [flights]);

  const toggleAirline = (airline: string) => {
    if (selectedAirlines.includes(airline)) {
      setSelectedAirlines(selectedAirlines.filter((a) => a !== airline));
    } else {
      setSelectedAirlines([...selectedAirlines, airline]);
    }
  };

  const resetFilters = () => {
    setMaxPrice(60000);
    setSelectedAirlines([]);
    setSelectedStops('all');
    setSelectedTimeOfDay('all');
    setSortBy('cheapest');
  };

  const filteredFlights = useMemo(() => {
    let list = flights.filter((f) => f.price <= maxPrice);

    if (selectedAirlines.length > 0) {
      list = list.filter((f) => selectedAirlines.includes(f.airline));
    }

    if (selectedStops !== 'all') {
      if (selectedStops === 2) {
        list = list.filter((f) => f.stops >= 2);
      } else {
        list = list.filter((f) => f.stops === selectedStops);
      }
    }

    if (selectedTimeOfDay !== 'all') {
      list = list.filter((f) => {
        const hour = parseInt(f.departureTime.split(':')[0], 10);
        if (selectedTimeOfDay === 'morning') return hour >= 5 && hour < 12;
        if (selectedTimeOfDay === 'afternoon') return hour >= 12 && hour < 18;
        if (selectedTimeOfDay === 'evening') return hour >= 18 || hour < 5;
        return true;
      });
    }

    if (sortBy === 'cheapest') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'fastest') {
      list.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else if (sortBy === 'earliest') {
      list.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }

    return list;
  }, [flights, maxPrice, selectedAirlines, selectedStops, selectedTimeOfDay, sortBy]);

  return (
    <div id="flight-search-page-root" className="bg-[#F1F3F6] min-h-screen py-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Context Banner */}
        <div className="bg-white rounded-md p-5 border border-slate-200 shadow-xs mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-md bg-[#2874F0] text-[#FFE500] flex items-center justify-center font-bold shrink-0 shadow-xs">
              <Plane className="w-5 h-5 -rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold text-slate-900">
                  {searchParams.from || 'Delhi (DEL)'}
                </span>
                <span className="text-slate-400">→</span>
                <span className="text-lg font-extrabold text-slate-900">
                  {searchParams.to || 'Dubai (DXB)'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {searchParams.departureDate || '15 Sep 2026'} · {searchParams.travelers || 2} Travelers ·{' '}
                <span className="capitalize">{searchParams.cabinClass || 'Economy'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <button
              onClick={onModifySearch}
              className="px-4 py-2 rounded-sm border border-[#2874F0] text-[#2874F0] hover:bg-blue-50 text-xs font-bold transition-colors cursor-pointer"
            >
              Modify Route
            </button>
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex-1 md:flex-none px-4 py-2 rounded-sm bg-[#2874F0] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters ({filteredFlights.length})</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* LEFT SIDEBAR FILTERS */}
          <aside
            id="flight-filters-sidebar"
            className={`${
              mobileFilterOpen ? 'block' : 'hidden lg:block'
            } lg:col-span-1 bg-white p-5 rounded-md border border-slate-200 shadow-xs space-y-5 self-start sticky top-24`}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#2874F0]" />
                <h3 className="text-sm font-extrabold text-slate-900">Filter Flights</h3>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-[#2874F0] hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-slate-700">Max Budget</label>
                <span className="font-extrabold text-slate-900 tabular-nums">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min={10000}
                max={80000}
                step={2000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#2874F0] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
                <span>₹10,000</span>
                <span>₹80,000</span>
              </div>
            </div>

            {/* Stops Filter */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">Flight Stops</label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { val: 'all', label: 'Any' },
                  { val: 0, label: 'Non-stop' },
                  { val: 1, label: '1 Stop' },
                ].map((opt) => (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() => setSelectedStops(opt.val as any)}
                    className={`py-2 rounded-sm text-xs font-bold transition-all cursor-pointer ${
                      selectedStops === opt.val
                        ? 'bg-[#2874F0] text-white shadow-xs'
                        : 'bg-[#F1F3F6] text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Departure Time Filter */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">Departure Time</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'all', label: 'All Times' },
                  { id: 'morning', label: 'Morning (5AM - 12PM)' },
                  { id: 'afternoon', label: 'Afternoon (12PM - 6PM)' },
                  { id: 'evening', label: 'Evening (6PM - 5AM)' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTimeOfDay(t.id)}
                    className={`p-2 rounded-sm text-[11px] font-semibold text-left transition-all cursor-pointer ${
                      selectedTimeOfDay === t.id
                        ? 'bg-[#2874F0] text-white font-bold'
                        : 'bg-[#F1F3F6] text-slate-600 border border-slate-200/80 hover:bg-slate-200/70'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Airlines Filter */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">Preferred Airlines</label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {allAirlines.map((airline) => {
                  const isChecked = selectedAirlines.includes(airline);
                  return (
                    <label
                      key={airline}
                      className="flex items-center justify-between text-xs text-slate-700 cursor-pointer select-none hover:text-slate-900"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAirline(airline)}
                          className="w-4 h-4 rounded-xs accent-[#2874F0] border-slate-300"
                        />
                        <span className="font-medium">{airline}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RIGHT RESULTS COLUMN */}
          <main className="lg:col-span-3 space-y-4">
            {/* Header with Sort Tabs & Count */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-md border border-slate-200 shadow-xs">
              <p className="text-xs font-bold text-slate-700">
                Found <span className="text-slate-900 font-extrabold tabular-nums">{filteredFlights.length}</span> flights matching your route
              </p>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400 font-semibold">Sort:</span>
                <div className="flex bg-[#F1F3F6] p-1 rounded-sm">
                  {(['cheapest', 'fastest', 'earliest'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setSortBy(mode)}
                      className={`px-3 py-1 rounded-sm font-bold capitalize transition-all cursor-pointer ${
                        sortBy === mode ? 'bg-white text-[#2874F0] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Loading Skeletons */}
            {loading && (
              <div className="space-y-4">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="bg-white p-6 rounded-md border border-slate-200 animate-pulse space-y-4">
                    <div className="flex justify-between">
                      <div className="w-32 h-5 bg-slate-200 rounded-sm" />
                      <div className="w-24 h-6 bg-slate-200 rounded-sm" />
                    </div>
                    <div className="h-12 bg-slate-100 rounded-sm" />
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && filteredFlights.length === 0 && (
              <div id="no-flights-view" className="bg-white p-12 rounded-md border border-slate-200 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-[#2874F0] flex items-center justify-center mx-auto">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">No flights match your exact criteria</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try adjusting the maximum budget slider, clearing airline restrictions, or allowing 1+ stops.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs shadow-xs cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Flight Result Cards */}
            {!loading &&
              filteredFlights.map((flight) => (
                <div
                  key={flight.id}
                  id={`flight-card-${flight.id}`}
                  className="bg-white rounded-md p-5 border border-slate-200 hover:border-[#2874F0]/50 hover:shadow-md transition-all space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Airline Brand */}
                      <div className="flex items-center gap-3 w-44 shrink-0">
                        <SafeImage
                          src={flight.airlineLogo}
                          alt={flight.airline}
                          fallbackKey="heroAdventure"
                          className="w-10 h-10 rounded-md object-cover bg-slate-50 border border-slate-200"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{flight.airline}</h4>
                          <span className="text-[11px] text-slate-500 font-mono">{flight.flightNumber}</span>
                        </div>
                      </div>

                      {/* Flight Timings */}
                      <div className="flex-1 flex items-center justify-between max-w-sm gap-3">
                        <div className="text-left">
                          <span className="text-lg font-extrabold text-slate-900 tabular-nums">{flight.departureTime}</span>
                          <span className="block text-xs font-bold text-slate-600">{flight.fromCode}</span>
                          <span className="text-[10px] text-slate-400">{flight.fromAirport}</span>
                        </div>

                        <div className="flex-1 flex flex-col items-center px-2">
                          <span className="text-[11px] text-slate-500 font-semibold">{flight.duration}</span>
                          <div className="w-full flex items-center my-1">
                            <div className="w-2 h-2 rounded-full bg-slate-300" />
                            <div className="flex-1 border-t-2 border-dashed border-slate-300 relative">
                              {flight.stops === 0 ? (
                                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-emerald-50 text-[#388E3C] text-[9px] font-bold px-1.5 rounded-sm">
                                  Direct
                                </span>
                              ) : (
                                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-blue-50 text-[#2874F0] text-[9px] font-bold px-1.5 rounded-sm">
                                  {flight.stops} Stop
                                </span>
                              )}
                            </div>
                            <div className="w-2 h-2 rounded-full bg-[#2874F0]" />
                          </div>
                          <span className="text-[10px] text-slate-400 capitalize">{flight.cabinClass.replace('_', ' ')}</span>
                        </div>

                        <div className="text-right">
                          <span className="text-lg font-extrabold text-slate-900 tabular-nums">{flight.arrivalTime}</span>
                          <span className="block text-xs font-bold text-slate-600">{flight.toCode}</span>
                          <span className="text-[10px] text-slate-400">{flight.toAirport}</span>
                        </div>
                      </div>
                    </div>

                    {/* Price & CTA Action */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6 shrink-0">
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Fare per adult</span>
                        <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
                          {flight.currency}{flight.price.toLocaleString('en-IN')}
                        </div>
                      </div>

                      <button
                        type="button"
                        id={`select-flight-${flight.id}`}
                        onClick={() => onSelectFlight(flight)}
                        className="px-6 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs transition-all shadow-xs active:scale-95 flex items-center gap-1.5 sm:mt-2 cursor-pointer"
                      >
                        <span>Book Flight</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>

                  {/* Amenities / Perks Ribbon */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Luggage className="w-3.5 h-3.5 text-slate-400" />
                      Cabin {flight.baggage?.cabin || '7kg'} + Check-in {flight.baggage?.checkIn || '25kg'}
                    </span>
                    <span className="flex items-center gap-1 text-[#388E3C] font-semibold bg-emerald-50 px-2 py-0.5 rounded-sm">
                      <Check className="w-3 h-3 text-[#388E3C]" />
                      {flight.mealsIncluded ? 'Complimentary Inflight Meal' : 'Meals Available Onboard'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Wifi className="w-3.5 h-3.5 text-slate-400" />
                      Free Messaging Wi-Fi
                    </span>
                  </div>
                </div>
              ))}
          </main>
        </div>
      </div>
    </div>
  );
};
