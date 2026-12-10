import React from 'react';
import { Plane, ShieldCheck, Headphones, CreditCard, Award, ArrowUpRight } from 'lucide-react';
import { NavTab } from './Navbar';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer id="main-footer" className="bg-gray-900 text-gray-300 pt-16 pb-24 md:pb-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Propositions / Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-gray-800">
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-800/60 border border-gray-800">
            <div className="w-10 h-10 rounded-lg bg-[#FFC107]/15 text-[#FFC107] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Secure Bookings</h4>
              <p className="text-xs text-gray-400 mt-0.5">Encrypted transactions & instant PNR</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-800/60 border border-gray-800">
            <div className="w-10 h-10 rounded-lg bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Best Price Guarantee</h4>
              <p className="text-xs text-gray-400 mt-0.5">Transparent fares with no hidden fees</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-800/60 border border-gray-800">
            <div className="w-10 h-10 rounded-lg bg-[#FFC107]/15 text-[#FFC107] flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">24/7 Travel Concierge</h4>
              <p className="text-xs text-gray-400 mt-0.5">Dedicated live travel experts on call</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-800/60 border border-gray-800">
            <div className="w-10 h-10 rounded-lg bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Flexible EMI & Splits</h4>
              <p className="text-xs text-gray-400 mt-0.5">Reserve at 20% down payment</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFC107] text-gray-900 flex items-center justify-center font-black">
                <Plane className="w-5 h-5 -rotate-45" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                <span className="text-white">Aero</span><span className="text-[#FFC107]">Voyage</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Crafting modern travel memories with intelligent flight matching, handpicked luxury resorts, verified local itineraries, and AI trip architecture.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-gray-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-800 border border-gray-700 text-[#10B981] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                Live Booking Engine Active
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Explore</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => onSelectTab('flights')} className="hover:text-[#FFC107] transition-colors cursor-pointer">
                  Flight Search
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('hotels')} className="hover:text-[#FFC107] transition-colors cursor-pointer">
                  Luxury Hotels & Resorts
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('packages')} className="hover:text-[#FFC107] transition-colors cursor-pointer">
                  Curated Packages
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('ai-planner')} className="hover:text-[#FFC107] transition-colors flex items-center gap-1 cursor-pointer">
                  AI Trip Planner <ArrowUpRight className="w-3 h-3 text-[#10B981]" />
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Destinations</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><button onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Dubai, UAE</button></li>
              <li><button onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Bali, Indonesia</button></li>
              <li><button onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Interlaken, Switzerland</button></li>
              <li><button onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Da Nang, Vietnam</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Support & Legal</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><span className="hover:text-white cursor-pointer">Help Center & FAQs</span></li>
              <li><span className="hover:text-white cursor-pointer">Cancellation Policy</span></li>
              <li><span className="hover:text-white cursor-pointer">Terms & Conditions</span></li>
              <li><span className="hover:text-white cursor-pointer">Privacy Guarantee</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} AeroVoyage Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-gray-400">Currency: INR (₹)</span>
            <span className="text-gray-400">English (IN)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
