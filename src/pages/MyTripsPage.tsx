import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Plane, Building2, CheckCircle2, Clock, Download, XCircle, AlertCircle, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { TripBooking } from '../types';

interface MyTripsPageProps {
  trips: TripBooking[];
  loading: boolean;
  onCancelTrip: (tripId: string) => void;
  onSelectTab: (tab: any) => void;
  onViewBookingDetails: (trip: TripBooking) => void;
}

export const MyTripsPage: React.FC<MyTripsPageProps> = ({
  trips,
  loading,
  onCancelTrip,
  onSelectTab,
  onViewBookingDetails,
}) => {
  const [activeStatusTab, setActiveStatusTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const filteredTrips = trips.filter((t) => t.status === activeStatusTab);

  const handleCancelClick = (tripId: string) => {
    if (confirm('Are you sure you want to cancel this booking? Free cancellation terms will apply.')) {
      onCancelTrip(tripId);
    }
  };

  return (
    <div id="my-trips-page-root" className="bg-neutral-50/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-xs">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Travel Management</span>
            <h1 className="text-2xl font-black text-neutral-900 tracking-tight">My Bookings & Journeys</h1>
            <p className="text-xs text-neutral-500 mt-0.5">Manage e-tickets, check-in status, and trip timelines</p>
          </div>

          <button
            onClick={() => onSelectTab('home')}
            className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-xs transition-all shadow-xs flex items-center gap-2 self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plan New Vacation</span>
          </button>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex bg-neutral-100 p-1.5 rounded-2xl max-w-md">
          {(['upcoming', 'completed', 'cancelled'] as const).map((tab) => {
            const count = trips.filter((t) => t.status === tab).length;
            return (
              <button
                key={tab}
                id={`tab-trips-${tab}`}
                onClick={() => setActiveStatusTab(tab)}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold capitalize transition-all flex items-center justify-center gap-1.5 ${
                  activeStatusTab === tab
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                <span>{tab}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-neutral-200 text-neutral-700">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Trips List */}
        {loading && (
          <div className="space-y-4">
            {[1, 2].map((n) => (
              <div key={n} className="h-44 rounded-3xl bg-white border border-neutral-200/80 animate-pulse" />
            ))}
          </div>
        )}

        {!loading && filteredTrips.length === 0 && (
          <div id="no-trips-empty-state" className="bg-white p-12 rounded-3xl border border-neutral-200/80 text-center space-y-4 max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-neutral-900">
              No {activeStatusTab} bookings found
            </h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
              {activeStatusTab === 'upcoming'
                ? "You don't have any active travel reservations right now. Discover handpicked flights and luxury packages today!"
                : `You currently have no ${activeStatusTab} journeys recorded.`}
            </p>
            {activeStatusTab === 'upcoming' && (
              <button
                onClick={() => onSelectTab('home')}
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-bold text-xs shadow-xs"
              >
                Explore Destinations
              </button>
            )}
          </div>
        )}

        {!loading && filteredTrips.length > 0 && (
          <div className="space-y-6">
            {filteredTrips.map((trip) => (
              <div
                key={trip.id}
                id={`trip-card-${trip.id}`}
                className="bg-white rounded-3xl overflow-hidden border border-neutral-200/80 hover:border-neutral-300 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row"
              >
                {/* Destination Image Banner */}
                <div className="relative lg:w-72 h-48 lg:h-auto shrink-0 bg-neutral-900">
                  <img
                    src={trip.destinationImage}
                    alt={trip.destination}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-neutral-900/80 backdrop-blur-md text-[11px] font-bold text-white uppercase tracking-wider">
                    {trip.bookingType}
                  </div>
                </div>

                {/* Content & Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-neutral-400">
                          PNR / REF: {trip.bookingRef}
                        </span>
                        <h3 className="text-lg font-black text-neutral-900 mt-0.5">{trip.tripName}</h3>
                        <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                          {trip.destination}
                        </p>
                      </div>

                      {/* Status badge */}
                      <div className="text-left sm:text-right">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold capitalize ${
                            trip.status === 'upcoming'
                              ? 'bg-emerald-50 text-emerald-700'
                              : trip.status === 'completed'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {trip.status === 'upcoming' && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
                          {trip.status}
                        </span>
                        <span className="block text-xs font-bold text-neutral-900 mt-1">
                          {trip.currency}{trip.totalAmount.toLocaleString()} Total
                        </span>
                      </div>
                    </div>

                    {/* Travel Dates & Inclusions Checkmarks */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase font-bold block">Travel Schedule</span>
                        <span className="text-xs font-bold text-neutral-800 flex items-center gap-1.5 mt-0.5">
                          <Calendar className="w-3.5 h-3.5 text-amber-500" />
                          {trip.travelDates}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase font-bold block">Status Indicators</span>
                        <div className="flex items-center gap-3 mt-1 text-xs font-semibold">
                          <span className={`flex items-center gap-1 ${trip.indicators.flight ? 'text-emerald-700' : 'text-neutral-400'}`}>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Flight
                          </span>
                          <span className={`flex items-center gap-1 ${trip.indicators.hotel ? 'text-emerald-700' : 'text-neutral-400'}`}>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Hotel
                          </span>
                          <span className={`flex items-center gap-1 ${trip.indicators.itinerary ? 'text-emerald-700' : 'text-neutral-400'}`}>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Itinerary
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const ticketText = `AEROVOYAGE BOOKING CONFIRMATION\nRef: ${trip.bookingRef}\nTrip: ${trip.tripName}\nDates: ${trip.travelDates}\nAmount Paid: ₹${trip.totalAmount}\nStatus: ${trip.status.toUpperCase()}`;
                          const blob = new Blob([ticketText], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `AeroVoyage_${trip.bookingRef}.txt`;
                          a.click();
                        }}
                        className="px-3.5 py-1.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-xs font-bold text-neutral-700 flex items-center gap-1.5 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download E-Ticket</span>
                      </button>

                      {trip.status === 'upcoming' && (
                        <button
                          onClick={() => handleCancelClick(trip.id)}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => onViewBookingDetails(trip)}
                      className="px-5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs flex items-center gap-1.5 transition-all"
                    >
                      <span>View Trip Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
