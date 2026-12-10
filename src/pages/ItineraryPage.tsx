import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Navigation, ArrowLeft, Printer } from 'lucide-react';
import { TravelPackage, ActivityItem } from '../types';

interface ItineraryPageProps {
  packageData: TravelPackage | null;
  onBack: () => void;
  onBookPackage: (pkg: TravelPackage) => void;
}

export const ItineraryPage: React.FC<ItineraryPageProps> = ({
  packageData,
  onBack,
  onBookPackage,
}) => {
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  if (!packageData) {
    return (
      <div className="min-h-[60vh] bg-[#F1F3F6] flex items-center justify-center p-6 text-center">
        <div className="bg-white border border-slate-200 rounded-md p-8 space-y-3 shadow-xs">
          <Calendar className="w-12 h-12 text-[#2874F0] mx-auto" />
          <h3 className="text-lg font-extrabold text-slate-900">No active itinerary selected</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Browse our curated holiday packages or use AI Trip Planner to generate a custom timeline.
          </p>
          <button
            onClick={onBack}
            className="px-5 py-2 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs cursor-pointer"
          >
            Explore Packages
          </button>
        </div>
      </div>
    );
  }

  const days = packageData.itinerary || [];
  const currentDay = days.find((d) => d.dayNumber === selectedDayNumber) || days[0];

  return (
    <div id="itinerary-page-root" className="bg-[#F1F3F6] min-h-screen py-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Top Header */}
        <div className="bg-white p-5 rounded-md border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <button
                onClick={onBack}
                className="p-1 rounded-sm text-slate-500 hover:text-[#2874F0] hover:bg-blue-50 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2874F0]">
                Day-by-Day Holiday Timeline
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{packageData.name}</h1>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
              <span>{packageData.duration}</span> · <span>{packageData.destination}, {packageData.country}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-sm border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#2874F0]" />
              <span>Print Itinerary</span>
            </button>
            <button
              onClick={() => onBookPackage(packageData)}
              className="px-6 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs shadow-xs cursor-pointer"
            >
              Book This Package
            </button>
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {days.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => {
                setSelectedDayNumber(day.dayNumber);
                setSelectedActivity(null);
              }}
              className={`px-4 py-2.5 rounded-sm text-xs font-bold transition-all shrink-0 flex items-center gap-2 cursor-pointer ${
                selectedDayNumber === day.dayNumber
                  ? 'bg-[#2874F0] text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
                  selectedDayNumber === day.dayNumber
                    ? 'bg-[#FFE500] text-slate-900'
                    : 'bg-[#F1F3F6] text-slate-800'
                }`}
              >
                {day.dayNumber}
              </span>
              <span>Day {day.dayNumber}</span>
            </button>
          ))}
        </div>

        {/* 2-Column Itinerary & Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: TIMELINE OF ACTIVITIES */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-xs">
              <div className="mb-6 border-b border-slate-100 pb-4">
                <span className="text-xs font-extrabold text-[#2874F0] uppercase tracking-wider">
                  Day {currentDay.dayNumber} Focus
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">{currentDay.title}</h2>
                <p className="text-xs text-slate-500 mt-1">{currentDay.theme}</p>
              </div>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
                {currentDay.activities.map((act) => {
                  const isHighlighted = selectedActivity?.id === act.id;
                  return (
                    <div
                      key={act.id}
                      onClick={() => setSelectedActivity(act)}
                      className="relative cursor-pointer group transition-all"
                    >
                      <div
                        className={`absolute -left-6 top-1.5 w-4.5 h-4.5 rounded-full border-2 transition-all flex items-center justify-center ${
                          isHighlighted
                            ? 'bg-[#FFE500] border-[#2874F0] ring-4 ring-[#2874F0]/20'
                            : 'bg-white border-slate-400 group-hover:border-[#2874F0]'
                        }`}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#2874F0]" />
                      </div>

                      <div
                        className={`p-4 rounded-md border transition-all ${
                          isHighlighted
                            ? 'bg-blue-50/40 border-[#2874F0] shadow-xs'
                            : 'bg-[#F1F3F6]/60 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1 tabular-nums">
                              <Clock className="w-3.5 h-3.5 text-[#2874F0]" />
                              {act.time}
                            </span>
                            <span className="text-[11px] text-slate-400 font-medium">({act.duration})</span>
                          </div>
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm bg-white border border-slate-200 text-slate-700">
                            {act.category}
                          </span>
                        </div>

                        <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#2874F0] transition-colors">
                          {act.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{act.description}</p>

                        <div className="pt-2 mt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#2874F0]" />
                            {act.location}
                          </span>
                          {act.cost && <span className="font-bold text-[#388E3C]">{act.cost}</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: ROUTE & MAP DISPLAY */}
          <div className="lg:col-span-5">
            <div className="bg-[#172337] rounded-md p-6 shadow-md border border-slate-700 text-white sticky top-24 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[#FFE500]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">Day Route Overview</h3>
                </div>
                <span className="text-[11px] text-slate-400">Day {currentDay.dayNumber} Stops</span>
              </div>

              <div className="relative min-h-64 rounded-md bg-slate-900 overflow-hidden border border-slate-800 p-4 flex flex-col justify-between gap-2.5">
                {currentDay.activities.map((act, idx) => {
                  const isSelected = selectedActivity?.id === act.id;
                  return (
                    <div
                      key={act.id}
                      onClick={() => setSelectedActivity(act)}
                      className={`flex items-center gap-3 p-2.5 rounded-sm cursor-pointer transition-all ${
                        isSelected ? 'bg-[#FFE500] text-slate-900 font-bold' : 'bg-slate-800/80 hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
                          isSelected ? 'bg-[#2874F0] text-white' : 'bg-[#FFE500] text-slate-900'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs truncate">{act.title}</p>
                        <span className="text-[10px] opacity-75 block truncate">{act.location}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedActivity ? (
                <div className="p-4 rounded-md bg-slate-800/80 border border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-[#FFE500] uppercase">Selected Stop</span>
                  <h4 className="text-sm font-bold text-white">{selectedActivity.title}</h4>
                  <p className="text-xs text-slate-300">{selectedActivity.location}</p>
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center py-2">
                  Click any stop to highlight activity details.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
