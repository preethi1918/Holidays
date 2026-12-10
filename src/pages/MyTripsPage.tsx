import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Download,
  ArrowRight,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { TripBooking } from '../types';
import { SafeImage } from '../components/SafeImage';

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

  const filteredTrips = trips.filter((t) => t.status === activeStatusTab);

  const handleCancelClick = (tripId: string) => {
    if (confirm('Are you sure you want to cancel this booking? Free cancellation terms will apply.')) {
      onCancelTrip(tripId);
    }
  };

  return (
    <div id="my-trips-page-root" className="bg-[#F1F3F6] min-h-screen py-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-md border border-slate-200 shadow-xs">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2874F0]">
              Friendly Holidays Bookings
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              My Bookings & Journeys
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage e-tickets, check-in status, and upcoming holiday itineraries
            </p>
          </div>

          <button
            onClick={() => onSelectTab('home')}
            className="px-5 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs transition-all shadow-xs flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plan New Vacation</span>
          </button>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex bg-white p-1.5 rounded-md border border-slate-200 max-w-md shadow-xs">
          {(['upcoming', 'completed', 'cancelled'] as const).map((tab) => {
            const count = trips.filter((t) => t.status === tab).length;
            return (
              <button
                key={tab}
                id={`tab-trips-${tab}`}
                onClick={() => setActiveStatusTab(tab)}
                className={`flex-1 py-2 rounded-sm text-xs font-bold capitalize transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeStatusTab === tab
                    ? 'bg-[#2874F0] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-sm font-extrabold tabular-nums ${
                    activeStatusTab === tab
                      ? 'bg-[#FFE500] text-slate-900'
                      : 'bg-[#F1F3F6] text-slate-700'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="space-y-4">
            {[1, 2].map((n) => (
              <div key={n} className="h-44 rounded-md bg-white border border-slate-200 animate-pulse" />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredTrips.length === 0 && (
          <div id="no-trips-empty-state" className="bg-white p-12 rounded-md border border-slate-200 text-center space-y-4 max-w-xl mx-auto my-8 shadow-xs">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-[#2874F0] flex items-center justify-center mx-auto">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              No {activeStatusTab} bookings found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              {activeStatusTab === 'upcoming'
                ? "You don't have any active travel reservations right now. Discover handpicked flights, hotels, and holiday packages today!"
                : `You currently have no ${activeStatusTab} journeys recorded.`}
            </p>
            {activeStatusTab === 'upcoming' && (
              <button
                onClick={() => onSelectTab('home')}
                className="px-6 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs shadow-xs cursor-pointer"
              >
                Explore Packages
              </button>
            )}
          </div>
        )}

        {/* Trips List */}
        {!loading && filteredTrips.length > 0 && (
          <div className="space-y-4">
            {filteredTrips.map((trip) => (
              <div
                key={trip.id}
                id={`trip-card-${trip.id}`}
                className="bg-white rounded-md overflow-hidden border border-slate-200 hover:border-[#2874F0]/50 shadow-xs hover:shadow-md transition-all flex flex-col lg:flex-row"
              >
                {/* Destination Image Banner */}
                <div className="relative lg:w-72 h-48 lg:h-auto shrink-0 bg-slate-900">
                  <SafeImage
                    src={trip.destinationImage}
                    alt={trip.destination}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-sm bg-[#2874F0] text-[10px] font-extrabold text-white uppercase tracking-wider shadow-xs">
                    {trip.bookingType.replace('_', ' ')}
                  </div>
                </div>

                {/* Content & Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400">
                          PNR / REF: {trip.bookingRef}
                        </span>
                        <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">{trip.tripName}</h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-[#2874F0]" />
                          {trip.destination}
                        </p>
                      </div>

                      {/* Status badge */}
                      <div className="text-left sm:text-right">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-xs font-bold capitalize ${
                            trip.status === 'upcoming'
                              ? 'bg-[#388E3C] text-white'
                              : trip.status === 'completed'
                              ? 'bg-blue-50 text-[#2874F0]'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {trip.status}
                        </span>
                        <span className="block text-base font-extrabold text-slate-900 mt-1 tabular-nums">
                          {trip.currency}{trip.totalAmount.toLocaleString('en-IN')} Total
                        </span>
                      </div>
                    </div>

                    {/* Travel Dates & Inclusions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Travel Schedule</span>
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                          <Calendar className="w-3.5 h-3.5 text-[#2874F0]" />
                          {trip.travelDates}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Included Bookings</span>
                        <div className="flex items-center gap-3 mt-1 text-xs font-semibold">
                          <span className={`flex items-center gap-1 ${trip.indicators.flight ? 'text-[#388E3C]' : 'text-slate-400'}`}>
                            <CheckCircle2 className={`w-3.5 h-3.5 ${trip.indicators.flight ? 'text-[#388E3C]' : 'text-slate-300'}`} />
                            Flight
                          </span>
                          <span className={`flex items-center gap-1 ${trip.indicators.hotel ? 'text-[#388E3C]' : 'text-slate-400'}`}>
                            <CheckCircle2 className={`w-3.5 h-3.5 ${trip.indicators.hotel ? 'text-[#388E3C]' : 'text-slate-300'}`} />
                            Hotel
                          </span>
                          <span className={`flex items-center gap-1 ${trip.indicators.itinerary ? 'text-[#388E3C]' : 'text-slate-400'}`}>
                            <CheckCircle2 className={`w-3.5 h-3.5 ${trip.indicators.itinerary ? 'text-[#388E3C]' : 'text-slate-300'}`} />
                            Itinerary
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const ticketText = `FRIENDLY HOLIDAYS BOOKING CONFIRMATION\nRef: ${trip.bookingRef}\nTrip: ${trip.tripName}\nDates: ${trip.travelDates}\nAmount Paid: ₹${trip.totalAmount}\nStatus: ${trip.status.toUpperCase()}`;
                          const blob = new Blob([ticketText], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `FriendlyHolidays_${trip.bookingRef}.txt`;
                          a.click();
                        }}
                        className="px-3.5 py-1.5 rounded-sm border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#2874F0]" />
                        <span>Download E-Ticket</span>
                      </button>

                      {trip.status === 'upcoming' && (
                        <button
                          onClick={() => handleCancelClick(trip.id)}
                          className="px-3 py-1.5 rounded-sm text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => onViewBookingDetails(trip)}
                      className="px-5 py-2 rounded-sm bg-[#2874F0] hover:bg-[#1f62d6] text-white font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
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
