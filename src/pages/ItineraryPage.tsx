import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Navigation, Plus, ArrowLeft, CheckCircle2, ChevronRight, Share2, Printer } from 'lucide-react';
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
      <div className="min-h-[60vh] flex items-center justify-center p-6 text-center">
        <div className="space-y-3">
          <Calendar className="w-12 h-12 text-neutral-300 mx-auto" />
          <h3 className="text-lg font-bold text-neutral-800">No active itinerary selected</h3>
          <p className="text-xs text-neutral-500 max-w-xs">
            Browse our curated packages or use AI Trip Planner to generate a custom timeline.
          </p>
          <button
            onClick={onBack}
            className="px-5 py-2 rounded-xl bg-amber-400 text-neutral-950 font-bold text-xs"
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
    <div id="itinerary-page-root" className="bg-neutral-50/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header */}
        <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <button
                onClick={onBack}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                Visual Day-by-Day Timeline
              </span>
            </div>
            <h1 className="text-2xl font-black text-neutral-900 tracking-tight">{packageData.name}</h1>
            <p className="text-xs text-neutral-500 mt-0.5 flex items-center gap-2">
              <span>{packageData.duration}</span> • <span>{packageData.destination}, {packageData.country}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-xs font-bold text-neutral-700 flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Itinerary</span>
            </button>
            <button
              onClick={() => onBookPackage(packageData)}
              className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-xs shadow-xs"
            >
              Book This Package
            </button>
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {days.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => {
                setSelectedDayNumber(day.dayNumber);
                setSelectedActivity(null);
              }}
              className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                selectedDayNumber === day.dayNumber
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-white text-neutral-600 border border-neutral-200/80 hover:bg-neutral-50'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center text-[10px] font-black">
                {day.dayNumber}
              </span>
              <span>Day {day.dayNumber}</span>
            </button>
          ))}
        </div>

        {/* 2-Column Itinerary & Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: TIMELINE OF ACTIVITIES (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs">
              <div className="mb-6 border-b border-neutral-100 pb-4">
                <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider">
                  Day {currentDay.dayNumber} Focus
                </span>
                <h2 className="text-xl font-black text-neutral-900 mt-0.5">{currentDay.title}</h2>
                <p className="text-xs text-neutral-500 mt-1">{currentDay.theme}</p>
              </div>

              {/* Timeline Items */}
              <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-neutral-200">
                {currentDay.activities.map((act, index) => {
                  const isHighlighted = selectedActivity?.id === act.id;
                  return (
                    <div
                      key={act.id}
                      onClick={() => setSelectedActivity(act)}
                      className={`relative cursor-pointer group transition-all ${
                        isHighlighted ? 'scale-[1.02]' : ''
                      }`}
                    >
                      {/* Timeline Dot */}
                      <div
                        className={`absolute -left-6 top-1.5 w-4.5 h-4.5 rounded-full border-2 transition-all flex items-center justify-center ${
                          isHighlighted
                            ? 'bg-amber-400 border-amber-500 ring-4 ring-amber-400/20'
                            : 'bg-white border-neutral-400 group-hover:border-neutral-700'
                        }`}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-neutral-900" />
                      </div>

                      {/* Card Content */}
                      <div
                        className={`p-4 rounded-2xl border transition-all ${
                          isHighlighted
                            ? 'bg-amber-50/30 border-amber-400 shadow-sm'
                            : 'bg-neutral-50/50 border-neutral-100 hover:border-neutral-200 hover:bg-neutral-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-neutral-900 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-amber-500" />
                              {act.time}
                            </span>
                            <span className="text-[11px] text-neutral-400 font-medium">({act.duration})</span>
                          </div>
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-white border border-neutral-200 text-neutral-700">
                            {act.category}
                          </span>
                        </div>

                        <h4 className="text-sm font-extrabold text-neutral-900 group-hover:text-amber-600 transition-colors">
                          {act.title}
                        </h4>
                        <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{act.description}</p>

                        <div className="pt-2 mt-2 border-t border-neutral-200/60 flex items-center justify-between text-xs text-neutral-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                            {act.location}
                          </span>
                          {act.cost && <span className="font-bold text-neutral-900">{act.cost}</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: INTERACTIVE ROUTE & MAP DISPLAY (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900 rounded-3xl p-6 shadow-xl border border-neutral-800 text-white sticky top-24 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">Live Route Map</h3>
                </div>
                <span className="text-[11px] text-neutral-400">Day {currentDay.dayNumber} Locations</span>
              </div>

              {/* Geographic Visual Simulation */}
              <div className="relative h-64 rounded-2xl bg-neutral-950 overflow-hidden border border-neutral-800 flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(#3f3f46_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />

                {/* Simulated Path & Pins */}
                <div className="relative w-full h-full p-6 flex flex-col justify-between">
                  {currentDay.activities.map((act, idx) => {
                    const isSelected = selectedActivity?.id === act.id;
                    return (
                      <div
                        key={act.id}
                        onClick={() => setSelectedActivity(act)}
                        className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all ${
                          isSelected ? 'bg-amber-400 text-neutral-950 font-bold' : 'bg-neutral-800/80 hover:bg-neutral-800'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                          isSelected ? 'bg-neutral-950 text-white' : 'bg-amber-400 text-neutral-950'
                        }`}>
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs truncate">{act.title}</p>
                          <span className="text-[10px] opacity-70 block truncate">{act.location}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected Activity Spotlight */}
              {selectedActivity ? (
                <div className="p-4 rounded-2xl bg-neutral-800/60 border border-neutral-700 space-y-1 animate-in fade-in">
                  <span className="text-[10px] font-bold text-amber-400 uppercase">Selected Stop</span>
                  <h4 className="text-sm font-bold text-white">{selectedActivity.title}</h4>
                  <p className="text-xs text-neutral-300">{selectedActivity.location}</p>
                </div>
              ) : (
                <p className="text-xs text-neutral-500 text-center py-2">
                  Click any activity on the timeline to spotlight details.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
