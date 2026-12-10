import React, { useState } from 'react';
import {
  Sparkles,
  Plane,
  Building2,
  Lightbulb,
  MapPin,
  Clock,
  CheckCircle2,
  BookmarkPlus,
  Loader2,
  Send,
} from 'lucide-react';
import { AiTripPlanResponse } from '../types';
import { api } from '../services/api';

interface AiPlannerPageProps {
  initialPrompt?: string;
  onBookAiTrip: (plan: AiTripPlanResponse) => void;
  showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
}

export const AiPlannerPage: React.FC<AiPlannerPageProps> = ({
  initialPrompt = '',
  onBookAiTrip,
  showToast,
}) => {
  const [prompt, setPrompt] = useState(
    initialPrompt || 'Plan a 5-day Dubai luxury & adventure vacation for 2 adults under ₹80,000'
  );
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AiTripPlanResponse | null>(null);

  const handleGenerate = async (queryToRun?: string) => {
    const q = queryToRun || prompt;
    if (!q.trim()) return;
    setLoading(true);
    try {
      const result = await api.planTrip(q);
      setPlan(result);
      showToast('Itinerary Generated', `Your custom itinerary for ${result.destination} is ready!`, 'success');
    } catch (err: any) {
      showToast('Planning Failed', err.message || 'Could not generate itinerary', 'error');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
      handleGenerate(initialPrompt);
    }
  }, [initialPrompt]);

  return (
    <div id="ai-planner-page-root" className="bg-[#F1F3F6] min-h-screen py-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Hero */}
        <div className="bg-gradient-to-br from-[#2874F0] via-[#1b5cd4] to-[#172337] text-white p-6 sm:p-10 rounded-md shadow-md relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/15 border border-white/25 text-[#FFE500] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Friendly Holidays Smart Trip Planner
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              AI Holiday Architect
            </h1>
            <p className="text-sm text-blue-100 leading-relaxed">
              Describe who is traveling, ideal budget, destination vibe, or dates. We match flight connections, curated resorts, and day-by-day sightseeing into one bookable plan.
            </p>

            {/* Prompt Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerate();
              }}
              className="pt-2"
            >
              <div className="flex flex-col sm:flex-row gap-2 bg-white p-1.5 rounded-sm shadow-lg">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. 5-day Kerala backwaters & Munnar trip for 2 under ₹40,000..."
                  className="flex-1 px-3.5 py-2.5 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-hidden font-medium"
                />
                <button
                  type="submit"
                  disabled={loading}
                  id="generate-ai-plan-btn"
                  className="px-7 py-2.5 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs sm:text-sm transition-all shadow-xs active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Planning Trip...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Itinerary</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Quick Inspiration Chips */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <span className="text-blue-200 font-semibold">Popular ideas:</span>
              {[
                '4-day Maldives overwater villa for couples',
                '6-day Switzerland Alps & scenic train journey',
                '5-day Kerala backwaters & tea gardens family trip',
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setPrompt(q);
                    handleGenerate(q);
                  }}
                  className="px-3 py-1 rounded-sm bg-white/15 hover:bg-white/25 text-white text-[11px] font-medium transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="bg-white p-12 rounded-md border border-slate-200 text-center space-y-4 max-w-lg mx-auto shadow-xs">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-[#2874F0] flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">Designing Your Custom Holiday...</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Matching flight routes, verified resort stays, and structuring day-by-day sightseeing activities.
            </p>
          </div>
        )}

        {/* GENERATED TRIP PLAN */}
        {!loading && plan && (
          <div className="space-y-6">
            {/* Overview Card */}
            <div className="bg-white p-5 sm:p-7 rounded-md border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-extrabold text-white bg-[#388E3C] px-2.5 py-0.5 rounded-sm">
                    {plan.destination}, {plan.country}
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-2">{plan.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {plan.duration} · {plan.travelers} · Est. Budget: <span className="font-bold text-slate-800">{plan.estimatedBudget}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookAiTrip(plan)}
                  id="book-ai-plan-btn"
                  className="px-7 py-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-sm transition-all shadow-sm active:scale-98 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
                >
                  <BookmarkPlus className="w-4 h-4" />
                  <span>Book This Package</span>
                </button>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed bg-[#F1F3F6] p-4 rounded-md border border-slate-200/80">
                {plan.summary}
              </p>

              {/* Recommended Flight & Hotel Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-md border border-slate-200 bg-[#F1F3F6]/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-blue-50 text-[#2874F0] flex items-center justify-center shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Recommended Flight</span>
                    <h4 className="text-xs font-bold text-slate-900">{plan.recommendedFlight.airline}</h4>
                    <p className="text-xs text-slate-600">{plan.recommendedFlight.route}</p>
                    <span className="text-xs font-extrabold text-slate-900 mt-1 block tabular-nums">
                      {plan.recommendedFlight.estPrice}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-md border border-slate-200 bg-[#F1F3F6]/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-yellow-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Recommended Stay</span>
                    <h4 className="text-xs font-bold text-slate-900">{plan.recommendedHotel.name}</h4>
                    <p className="text-xs text-slate-600">{plan.recommendedHotel.location} ({plan.recommendedHotel.stars} Stars)</p>
                    <span className="text-xs font-extrabold text-slate-900 mt-1 block tabular-nums">
                      {plan.recommendedHotel.estPricePerNight}
                    </span>
                  </div>
                </div>
              </div>

              {/* Budget Breakdown */}
              <div className="pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700 block mb-2">Estimated Expense Breakdown</span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                  <div className="p-2.5 rounded-sm bg-[#F1F3F6]">
                    <span className="text-[10px] text-slate-500 block">Flights</span>
                    <span className="text-xs font-extrabold text-slate-900 tabular-nums">{plan.budgetBreakdown.flights}</span>
                  </div>
                  <div className="p-2.5 rounded-sm bg-[#F1F3F6]">
                    <span className="text-[10px] text-slate-500 block">Hotels</span>
                    <span className="text-xs font-extrabold text-slate-900 tabular-nums">{plan.budgetBreakdown.hotels}</span>
                  </div>
                  <div className="p-2.5 rounded-sm bg-[#F1F3F6]">
                    <span className="text-[10px] text-slate-500 block">Activities</span>
                    <span className="text-xs font-extrabold text-slate-900 tabular-nums">{plan.budgetBreakdown.activities}</span>
                  </div>
                  <div className="p-2.5 rounded-sm bg-[#F1F3F6]">
                    <span className="text-[10px] text-slate-500 block">Food & Dining</span>
                    <span className="text-xs font-extrabold text-slate-900 tabular-nums">{plan.budgetBreakdown.food}</span>
                  </div>
                  <div className="p-2.5 rounded-sm bg-[#F1F3F6] col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-slate-500 block">Misc / Local</span>
                    <span className="text-xs font-extrabold text-slate-900 tabular-nums">{plan.budgetBreakdown.misc}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Day by Day Plan */}
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900">Detailed Day-by-Day Experience</h3>

              <div className="space-y-4">
                {plan.itinerary.map((day) => (
                  <div
                    key={day.dayNumber}
                    className="bg-white p-5 sm:p-6 rounded-md border border-slate-200 shadow-xs space-y-4"
                  >
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                      <span className="w-8 h-8 rounded-sm bg-[#2874F0] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                        {day.dayNumber}
                      </span>
                      <div>
                        <h4 className="text-base font-extrabold text-slate-900">{day.title}</h4>
                        <span className="text-xs text-slate-500">{day.theme}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      {day.activities.map((act) => (
                        <div
                          key={act.id}
                          className="p-4 rounded-md bg-[#F1F3F6]/70 border border-slate-200/80 space-y-2 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-slate-900 flex items-center gap-1 tabular-nums">
                                <Clock className="w-3 h-3 text-[#2874F0]" /> {act.time}
                              </span>
                              <span className="text-[10px] capitalize px-2 py-0.5 rounded-sm bg-white border border-slate-200 text-slate-700 font-semibold">
                                {act.category}
                              </span>
                            </div>
                            <h5 className="text-xs font-extrabold text-slate-900 mt-2">{act.title}</h5>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{act.description}</p>
                          </div>

                          <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#2874F0]" /> {act.location}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Tips */}
            <div className="bg-emerald-50 p-5 sm:p-6 rounded-md border border-emerald-200 space-y-3">
              <h3 className="text-sm font-extrabold text-[#388E3C] flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#388E3C]" />
                <span>Friendly Holidays Concierge Tips</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {plan.travelTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-800 bg-white p-3 rounded-sm border border-emerald-100">
                    <CheckCircle2 className="w-4 h-4 text-[#388E3C] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
