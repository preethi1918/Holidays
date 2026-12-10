import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Plane, Building2, Calendar, DollarSign, Lightbulb, MapPin, Clock, CheckCircle2, BookmarkPlus, Loader2, Send } from 'lucide-react';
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
  const [prompt, setPrompt] = useState(initialPrompt || 'Plan a 5-day Dubai luxury & adventure vacation for 2 adults under ₹80,000');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AiTripPlanResponse | null>(null);

  const handleGenerate = async (queryToRun?: string) => {
    const q = queryToRun || prompt;
    if (!q.trim()) return;
    setLoading(true);
    try {
      const result = await api.planTrip(q);
      setPlan(result);
      showToast('Itinerary Generated', `Your AI itinerary for ${result.destination} is ready!`, 'success');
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
    <div id="ai-planner-page-root" className="bg-neutral-50/50 min-h-screen py-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Hero */}
        <div className="bg-gradient-to-br from-emerald-950 via-neutral-900 to-neutral-950 text-white p-8 sm:p-12 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Gemini 3.7 Travel Intelligence
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              AI Travel Architect
            </h1>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Describe who is traveling, ideal budget, vibe, or dates. Our AI searches airline connections, luxury accommodations, and local experiences to architect a custom vacation.
            </p>

            {/* Prompt Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerate();
              }}
              className="pt-2"
            >
              <div className="flex flex-col sm:flex-row gap-2 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. 5-day Bali wellness retreat for 2 with jungle villa under ₹90,000..."
                  className="flex-1 px-4 py-3 bg-transparent text-sm text-white placeholder:text-neutral-400 outline-hidden font-medium"
                />
                <button
                  type="submit"
                  disabled={loading}
                  id="generate-ai-plan-btn"
                  className="px-8 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-xs sm:text-sm transition-all shadow-md active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 shrink-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Architecting Journey...</span>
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

            {/* Quick Inspiration Pills */}
            <div className="flex flex-wrap gap-2 pt-2 text-xs">
              <span className="text-neutral-400 font-semibold">Try queries:</span>
              {[
                '4-day Maldives overwater villa for couples',
                '6-day Switzerland Alps & scenic train journey',
                '5-day Vietnam cultural & culinary discovery'
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setPrompt(q);
                    handleGenerate(q);
                  }}
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-neutral-200 text-[11px] transition-colors"
                >
                  "{q}"
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="bg-white p-12 rounded-3xl border border-neutral-200/80 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 animate-spin text-emerald-500" />
            </div>
            <h3 className="text-lg font-black text-neutral-900">Designing Your Custom Trip...</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Analyzing flight routes, matching verified boutique hotels, and structuring day-by-day sightseeing activities.
            </p>
          </div>
        )}

        {/* GENERATED TRIP PLAN */}
        {!loading && plan && (
          <div className="space-y-8 animate-in fade-in zoom-in-95">
            {/* Overview Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 pb-4">
                <div>
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    {plan.destination}, {plan.country}
                  </span>
                  <h2 className="text-2xl font-black text-neutral-900 mt-2">{plan.title}</h2>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {plan.duration} • {plan.travelers} • Est. Budget: {plan.estimatedBudget}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookAiTrip(plan)}
                  id="book-ai-plan-btn"
                  className="px-8 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-sm transition-all shadow-md active:scale-98 flex items-center gap-2 self-start sm:self-auto"
                >
                  <BookmarkPlus className="w-4 h-4" />
                  <span>Reserve This AI Package</span>
                </button>
              </div>

              <p className="text-sm text-neutral-700 leading-relaxed italic bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                "{plan.summary}"
              </p>

              {/* Recommended Flight & Hotel Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {/* Recommended Flight */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Recommended Flight</span>
                    <h4 className="text-xs font-bold text-neutral-900">{plan.recommendedFlight.airline}</h4>
                    <p className="text-xs text-neutral-600">{plan.recommendedFlight.route}</p>
                    <span className="text-xs font-extrabold text-neutral-900 mt-1 block">
                      {plan.recommendedFlight.estPrice}
                    </span>
                  </div>
                </div>

                {/* Recommended Hotel */}
                <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Recommended Stay</span>
                    <h4 className="text-xs font-bold text-neutral-900">{plan.recommendedHotel.name}</h4>
                    <p className="text-xs text-neutral-600">{plan.recommendedHotel.location} ({plan.recommendedHotel.stars} Stars)</p>
                    <span className="text-xs font-extrabold text-neutral-900 mt-1 block">
                      {plan.recommendedHotel.estPricePerNight}
                    </span>
                  </div>
                </div>
              </div>

              {/* Budget Breakdown */}
              <div className="pt-4 border-t border-neutral-100">
                <span className="text-xs font-bold text-neutral-700 block mb-2">Estimated Expense Breakdown</span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                  <div className="p-2.5 rounded-xl bg-neutral-100">
                    <span className="text-[10px] text-neutral-500 block">Flights</span>
                    <span className="text-xs font-black text-neutral-900">{plan.budgetBreakdown.flights}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-100">
                    <span className="text-[10px] text-neutral-500 block">Hotels</span>
                    <span className="text-xs font-black text-neutral-900">{plan.budgetBreakdown.hotels}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-100">
                    <span className="text-[10px] text-neutral-500 block">Activities</span>
                    <span className="text-xs font-black text-neutral-900">{plan.budgetBreakdown.activities}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-100">
                    <span className="text-[10px] text-neutral-500 block">Food & Dining</span>
                    <span className="text-xs font-black text-neutral-900">{plan.budgetBreakdown.food}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-100 col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-neutral-500 block">Misc / Local</span>
                    <span className="text-xs font-black text-neutral-900">{plan.budgetBreakdown.misc}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Day by Day Plan */}
            <div className="space-y-6">
              <h3 className="text-xl font-black text-neutral-900">Detailed Day-by-Day Experience</h3>

              <div className="space-y-6">
                {plan.itinerary.map((day) => (
                  <div
                    key={day.dayNumber}
                    className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-4"
                  >
                    <div className="flex items-center gap-3 border-b border-neutral-100 pb-3">
                      <span className="w-8 h-8 rounded-xl bg-amber-400 text-neutral-950 font-black text-xs flex items-center justify-center shrink-0">
                        {day.dayNumber}
                      </span>
                      <div>
                        <h4 className="text-base font-black text-neutral-900">{day.title}</h4>
                        <span className="text-xs text-neutral-500">{day.theme}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {day.activities.map((act) => (
                        <div
                          key={act.id}
                          className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 space-y-2 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-neutral-900 flex items-center gap-1">
                                <Clock className="w-3 h-3 text-amber-500" /> {act.time}
                              </span>
                              <span className="text-[10px] capitalize px-2 py-0.5 rounded-md bg-white border border-neutral-200 text-neutral-700">
                                {act.category}
                              </span>
                            </div>
                            <h5 className="text-xs font-extrabold text-neutral-900 mt-2">{act.title}</h5>
                            <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{act.description}</p>
                          </div>

                          <div className="pt-2 border-t border-neutral-200/60 text-[11px] text-neutral-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {act.location}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Tips */}
            <div className="bg-emerald-50/70 p-6 sm:p-8 rounded-3xl border border-emerald-200/80 space-y-3">
              <h3 className="text-sm font-black text-emerald-900 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-emerald-600" />
                <span>Expert Local Concierge Tips</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {plan.travelTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-emerald-900 bg-white/80 p-3 rounded-xl border border-emerald-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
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
