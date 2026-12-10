import React from 'react';
import { Compass, ShieldCheck, Headphones, CreditCard, Award, ArrowUpRight } from 'lucide-react';
import { NavTab } from './Navbar';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer id="main-footer" className="bg-[#172337] text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        {/* Trust Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-10 border-b border-slate-700/70">
          <div className="flex items-center gap-3.5 p-3.5 rounded-md bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-md bg-[#2874F0]/20 text-[#FFE500] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Secure Payments</h4>
              <p className="text-xs text-slate-400 mt-0.5">Encrypted checkout & instant PNR</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-md bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-md bg-[#2874F0]/20 text-[#FFE500] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Best Price Promise</h4>
              <p className="text-xs text-slate-400 mt-0.5">Transparent fares in INR (₹)</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-md bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-md bg-[#2874F0]/20 text-[#FFE500] flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">24/7 Holiday Support</h4>
              <p className="text-xs text-slate-400 mt-0.5">Live trip specialists on call</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-md bg-white/5 border border-white/10">
            <div className="w-10 h-10 rounded-md bg-[#2874F0]/20 text-[#FFE500] flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Flexible No-Cost EMI</h4>
              <p className="text-xs text-slate-400 mt-0.5">Book with 20% advance today</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-10">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-[#FFE500] text-[#2874F0] flex items-center justify-center font-black">
                <Compass className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-lg font-extrabold text-white">
                Friendly <span className="text-[#FFE500]">Holidays</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              India's modern holiday marketplace for domestic retreats, international tours, honeymoon escapes, verified flights, and smart AI trip planning.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Book Travel</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button type="button" onClick={() => onSelectTab('home')} className="hover:text-[#FFE500] transition-colors cursor-pointer">
                  Holiday Packages
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('flights')} className="hover:text-[#FFE500] transition-colors cursor-pointer">
                  Flight Search
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('hotels')} className="hover:text-[#FFE500] transition-colors cursor-pointer">
                  Hotels & Resorts
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('ai-planner')} className="hover:text-[#FFE500] transition-colors inline-flex items-center gap-1 cursor-pointer">
                  AI Trip Planner <ArrowUpRight className="w-3 h-3 text-[#FFE500]" />
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Top Destinations</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><button type="button" onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Kerala Backwaters</button></li>
              <li><button type="button" onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Dubai, UAE</button></li>
              <li><button type="button" onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Bali, Indonesia</button></li>
              <li><button type="button" onClick={() => onSelectTab('packages')} className="hover:text-white transition-colors cursor-pointer">Maldives & Switzerland</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Account & Help</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><button type="button" onClick={() => onSelectTab('trips')} className="hover:text-white transition-colors cursor-pointer">My Bookings</button></li>
              <li><button type="button" onClick={() => onSelectTab('profile')} className="hover:text-white transition-colors cursor-pointer">Profile & Preferences</button></li>
              <li><span className="text-slate-400">Cancellation Policy</span></li>
              <li><span className="text-slate-400">24/7 Support Desk</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-slate-700/70 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} Friendly Holidays. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Currency: INR (₹)</span>
            <span>English (India)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
