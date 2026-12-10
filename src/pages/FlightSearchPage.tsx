import React, { useState, useMemo } from 'react';
import { Plane, Filter, SlidersHorizontal, ArrowRight, RotateCcw, Clock, ShieldCheck, Check, Sparkles, AlertCircle, Luggage, Coffee, Wifi } from 'lucide-react';
import { Flight } from '../types';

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
  // Filter states
  const [maxPrice, setMaxPrice] = useState<number>(60000);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [selectedStops, setSelectedStops] = useState<number | 'all'>('all');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'cheapest' | 'fastest' | 'earliest'>('cheapest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Available airlines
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

  // Filtered & Sorted Flights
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
    <div id="flight-search-page-root" className="bg-neutral-50/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Context Banner */}
        <div className="bg-white rounded-3xl p-5 border border-neutral-200/80 shadow-xs mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-neutral-950 flex items-center justify-center font-black shrink-0 shadow-xs">
              <Plane className="w-6 h-6 -rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black text-neutral-900">
                  {searchParams.from || 'Delhi (DEL)'}
                </span>
                <span className="text-neutral-400">→</span>
                <span className="text-lg font-black text-neutral-900">
                  {searchParams.to || 'Dubai (DXB)'}
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">
                {searchParams.departureDate || '15 Sep 2026'} • {searchParams.travelers || 2} Travelers •{' '}
                <span className="capitalize">{searchParams.cabinClass || 'Economy'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <button
              onClick={onModifySearch}
              className="px-4 py-2.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-xs font-bold text-neutral-800 transition-colors"
            >
              Modify Route
            </button>
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters ({filteredFlights.length})</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* LEFT SIDEBAR FILTERS (Desktop + Mobile Toggle) */}
          <aside
            id="flight-filters-sidebar"
            className={`${
              mobileFilterOpen ? 'block' : 'hidden lg:block'
            } lg:col-span-1 bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-xs space-y-6 self-start sticky top-24`}
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-neutral-700" />
                <h3 className="text-sm font-black text-neutral-900">Filter Flights</h3>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-amber-600 hover:text-amber-700 font-bold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Price Range Slider */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-neutral-700">Max Budget</label>
                <span className="font-black text-neutral-900">₹{maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={10000}
                max={80000}
                step={2000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-neutral-400">
                <span>₹10,000</span>
                <span>₹80,000</span>
              </div>
            </div>

            {/* Stops Filter */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-100">
              <label className="block text-xs font-bold text-neutral-700">Flight Stops</label>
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
                    className={`py-2 rounded-xl text-xs font-bold transition-all ${
                      selectedStops === opt.val
                        ? 'bg-amber-400 text-neutral-950 shadow-xs'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Departure Time Filter */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-100">
              <label className="block text-xs font-bold text-neutral-700">Departure Time</label>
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
                    className={`p-2 rounded-xl text-[11px] font-semibold text-left transition-all ${
                      selectedTimeOfDay === t.id
                        ? 'bg-neutral-900 text-white font-bold'
                        : 'bg-neutral-50 text-neutral-600 border border-neutral-200/80 hover:bg-neutral-100'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Airlines Filter */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-100">
              <label className="block text-xs font-bold text-neutral-700">Preferred Airlines</label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {allAirlines.map((airline) => {
                  const isChecked = selectedAirlines.includes(airline);
                  return (
                    <label
                      key={airline}
                      className="flex items-center justify-between text-xs text-neutral-700 cursor-pointer select-none hover:text-neutral-900"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAirline(airline)}
                          className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400 border-neutral-300"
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-neutral-200/80">
              <p className="text-xs font-bold text-neutral-700">
                Found <span className="text-neutral-950 font-black">{filteredFlights.length}</span> flights matching your route
              </p>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-neutral-400 font-semibold">Sort:</span>
                <div className="flex bg-neutral-100 p-1 rounded-xl">
                  <button
                    onClick={() => setSortBy('cheapest')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      sortBy === 'cheapest' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500'
                    }`}
                  >
                    Cheapest
                  </button>
                  <button
                    onClick={() => setSortBy('fastest')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      sortBy === 'fastest' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500'
                    }`}
                  >
                    Fastest
                  </button>
                  <button
                    onClick={() => setSortBy('earliest')}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      sortBy === 'earliest' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500'
                    }`}
                  >
                    Earliest
                  </button>
                </div>
              </div>
            </div>

            {/* Loading Skeletons */}
            {loading && (
              <div className="space-y-4">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="bg-white p-6 rounded-3xl border border-neutral-200/80 animate-pulse space-y-4">
                    <div className="flex justify-between">
                      <div className="w-32 h-5 bg-neutral-200 rounded-md" />
                      <div className="w-24 h-6 bg-neutral-200 rounded-md" />
                    </div>
                    <div className="h-12 bg-neutral-100 rounded-xl" />
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && filteredFlights.length === 0 && (
              <div id="no-flights-view" className="bg-white p-12 rounded-3xl border border-neutral-200/80 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-black text-neutral-900">No flights match your exact criteria</h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  Try adjusting the maximum budget slider, clearing airline restrictions, or allowing 1+ stops.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-bold text-xs shadow-xs"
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
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-neutral-200/80 hover:border-neutral-300 hover:shadow-md transition-all space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Airline & Route Timings */}
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Airline Brand */}
                      <div className="flex items-center gap-3 w-40 shrink-0">
                        <img
                          src={flight.airlineLogo}
                          alt={flight.airline}
                          className="w-10 h-10 rounded-xl object-contain bg-neutral-50 p-1 border border-neutral-100"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-neutral-900">{flight.airline}</h4>
                          <span className="text-[11px] text-neutral-500 font-mono">{flight.flightNumber}</span>
                        </div>
                      </div>

                      {/* Flight Timings with Visual Connector Line */}
                      <div className="flex-1 flex items-center justify-between max-w-sm gap-3">
                        <div className="text-left">
                          <span className="text-lg font-black text-neutral-900">{flight.departureTime}</span>
                          <span className="block text-xs font-bold text-neutral-500">{flight.fromCode}</span>
                          <span className="text-[10px] text-neutral-400">{flight.fromAirport}</span>
                        </div>

                        {/* Connector line */}
                        <div className="flex-1 flex flex-col items-center px-2">
                          <span className="text-[11px] text-neutral-500 font-semibold">{flight.duration}</span>
                          <div className="w-full flex items-center my-1">
                            <div className="w-2 h-2 rounded-full bg-neutral-300" />
                            <div className="flex-1 border-t-2 border-dashed border-neutral-300 relative">
                              {flight.stops === 0 ? (
                                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-emerald-50 text-emerald-700 text-[9px] font-bold px-1.5 rounded-sm">
                                  Direct
                                </span>
                              ) : (
                                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-amber-50 text-amber-700 text-[9px] font-bold px-1.5 rounded-sm">
                                  {flight.stops} Stop
                                </span>
                              )}
                            </div>
                            <div className="w-2 h-2 rounded-full bg-amber-400" />
                          </div>
                          <span className="text-[10px] text-neutral-400 capitalize">{flight.cabinClass.replace('_', ' ')}</span>
                        </div>

                        <div className="text-right">
                          <span className="text-lg font-black text-neutral-900">{flight.arrivalTime}</span>
                          <span className="block text-xs font-bold text-neutral-500">{flight.toCode}</span>
                          <span className="text-[10px] text-neutral-400">{flight.toAirport}</span>
                        </div>
                      </div>
                    </div>

                    {/* Price & CTA Action */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between border-t lg:border-t-0 lg:border-l border-neutral-100 pt-4 lg:pt-0 lg:pl-6 shrink-0">
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] text-neutral-400 uppercase font-bold block">Fare per adult</span>
                        <div className="text-2xl font-black text-neutral-950">
                          {flight.currency}{flight.price.toLocaleString()}
                        </div>
                      </div>

                      <button
                        type="button"
                        id={`select-flight-${flight.id}`}
                        onClick={() => onSelectFlight(flight)}
                        className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-xs transition-all shadow-xs active:scale-95 flex items-center gap-1.5 sm:mt-2"
                      >
                        <span>Select Flight</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>

                  {/* Amenities / Perks Ribbon */}
                  <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center gap-4 text-[11px] text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Luggage className="w-3.5 h-3.5 text-neutral-400" />
                      Cabin 7kg + Check-in 25kg
                    </span>
                    <span className="flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                      <Check className="w-3 h-3 text-emerald-600" />
                      Complimentary Inflight Meal
                    </span>
                    <span className="flex items-center gap-1">
                      <Wifi className="w-3.5 h-3.5 text-neutral-400" />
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
