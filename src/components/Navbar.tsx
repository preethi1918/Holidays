import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  User,
  LogOut,
  Heart,
  ShoppingCart,
  Calendar,
  Plane,
  Building2,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Briefcase,
  Compass,
  Palmtree,
  Globe2,
  Mountain,
  Percent,
  Home as HomeIcon,
  Sun
} from 'lucide-react';
import { UserProfile, TravelPackage } from '../types';
import { SafeImage } from './SafeImage';

export type NavTab =
  | 'home'
  | 'explore'
  | 'flights'
  | 'hotels'
  | 'packages'
  | 'trips'
  | 'itinerary'
  | 'ai-planner'
  | 'profile'
  | 'package-details';

export type HolidayCategory =
  | 'all'
  | 'domestic'
  | 'international'
  | 'honeymoon'
  | 'adventure'
  | 'weekend'
  | 'offers';

interface NavbarProps {
  activeTab: NavTab;
  activeCategory: HolidayCategory;
  onSelectTab: (tab: NavTab) => void;
  onSelectCategory: (category: HolidayCategory) => void;
  wishlistCount: number;
  tripsCount: number;
  onOpenWishlist: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  user: UserProfile | null;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  packages: TravelPackage[];
  onSelectPackage: (pkg: TravelPackage) => void;
}

const CATEGORY_ITEMS: { id: HolidayCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'all', label: 'Home', icon: HomeIcon },
  { id: 'domestic', label: 'Domestic Holidays', icon: Palmtree },
  { id: 'international', label: 'International Holidays', icon: Globe2 },
  { id: 'honeymoon', label: 'Honeymoon Packages', icon: Heart },
  { id: 'adventure', label: 'Adventure Trips', icon: Mountain },
  { id: 'weekend', label: 'Weekend Getaways', icon: Sun },
  { id: 'offers', label: 'Offers', icon: Percent },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  activeCategory,
  onSelectTab,
  onSelectCategory,
  wishlistCount,
  tripsCount,
  onOpenWishlist,
  onOpenAuth,
  user,
  onLogout,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  packages,
  onSelectPackage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchSuggestions = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return packages.slice(0, 4);
    return packages
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.destination.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [searchQuery, packages]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <>
      <header id="main-navbar" className="sticky top-0 z-50 w-full shadow-sm">
        {/* 1. FLIPKART-INSPIRED BLUE HEADER (#2874F0) */}
        <div className="bg-[#2874F0] text-white">
          <div className="max-w-[1360px] mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3 sm:gap-5">
            {/* Left: Mobile Menu Toggle + Friendly Holidays Logo */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                id="mobile-menu-toggle-btn"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-md text-white hover:bg-white/15 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <button
                id="brand-logo-btn"
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  onSelectTab('home');
                }}
                className="flex items-center gap-2 text-left focus:outline-hidden group whitespace-nowrap shrink-0 cursor-pointer"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#FFE500] text-[#2874F0] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Compass className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-base sm:text-xl font-extrabold tracking-tight text-white">
                    Friendly Holidays
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold italic text-[#FFE500] tracking-wide mt-0.5">
                    Explore India & Beyond
                  </span>
                </div>
              </button>
            </div>

            {/* Center: Wide Search Bar (Desktop & Tablet) */}
            <div ref={searchWrapperRef} className="hidden md:block flex-1 max-w-2xl relative">
              <form onSubmit={handleFormSubmit} className="flex items-center bg-white rounded-sm shadow-xs overflow-hidden">
                <input
                  id="header-search-input"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search destinations, holiday packages..."
                  className="w-full px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 outline-hidden bg-transparent"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="px-2 text-slate-400 hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  id="header-search-submit"
                  className="px-4 py-2.5 text-[#2874F0] hover:bg-blue-50 transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Search holiday packages"
                >
                  <Search className="w-5 h-5 stroke-[2.25]" />
                </button>
              </form>

              {/* Live Search Dropdown */}
              {searchFocused && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-md shadow-xl border border-slate-200 overflow-hidden z-50 text-slate-900">
                  <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      {searchQuery.trim() ? 'Matching Packages' : 'Trending Holiday Searches'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onSelectTab('ai-planner');
                      }}
                      className="text-xs font-semibold text-[#2874F0] hover:underline flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Ask AI Planner
                    </button>
                  </div>
                  {searchSuggestions.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500">
                      No packages matched "{searchQuery}". Press Enter to search all options or try AI Planner.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {searchSuggestions.map((pkg) => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            onSelectPackage(pkg);
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-[#F1F3F6] transition-colors text-left"
                        >
                          <SafeImage
                            src={pkg.heroImage}
                            alt={pkg.name}
                            className="w-12 h-9 rounded object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{pkg.name}</p>
                            <p className="text-[11px] text-slate-500 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#2874F0]" />
                              {pkg.destination}, {pkg.country} · {pkg.duration}
                            </p>
                          </div>
                          <span className="text-xs font-extrabold text-[#388E3C] tabular-nums shrink-0">
                            {pkg.currency}{pkg.price.toLocaleString()}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Login / Account, My Bookings, Wishlist, Cart-Inspired My Trips */}
            <div className="flex items-center gap-2 sm:gap-5 shrink-0">
              {/* Login / My Account */}
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    id="user-profile-menu-btn"
                    type="button"
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <SafeImage
                      src={user.avatarUrl}
                      alt={user.fullName}
                      className="w-6 h-6 rounded-full object-cover ring-2 ring-[#FFE500]"
                    />
                    <span className="hidden sm:inline max-w-[100px] truncate">
                      {user.fullName.split(' ')[0]}
                    </span>
                    <ChevronDown className="w-4 h-4 opacity-80" />
                  </button>

                  {userDropdownOpen && (
                    <div
                      id="user-dropdown-card"
                      className="absolute right-0 mt-2 w-60 bg-white rounded-md shadow-xl border border-slate-200 py-1.5 z-50 text-slate-800"
                    >
                      <div className="px-4 py-2.5 border-b border-slate-100">
                        <p className="text-xs font-semibold text-slate-500">My Account</p>
                        <p className="text-sm font-bold text-slate-900 truncate">{user.fullName}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onSelectTab('profile');
                        }}
                        className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-[#F1F3F6] transition-colors"
                      >
                        <User className="w-4 h-4 text-[#2874F0]" />
                        My Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onSelectTab('trips');
                        }}
                        className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-[#F1F3F6] transition-colors"
                      >
                        <Briefcase className="w-4 h-4 text-[#2874F0]" />
                        My Bookings
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onOpenWishlist();
                        }}
                        className="w-full text-left flex items-center justify-between px-4 py-2.5 text-sm font-medium hover:bg-[#F1F3F6] transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <Heart className="w-4 h-4 text-[#2874F0]" />
                          Saved Wishlist
                        </span>
                        <span className="text-xs font-bold text-slate-500">{wishlistCount}</span>
                      </button>
                      <div className="border-t border-slate-100 mt-1 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onLogout();
                          }}
                          className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  id="nav-signin-btn"
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="bg-white text-[#2874F0] hover:bg-blue-50 font-bold text-sm px-5 sm:px-7 py-1.5 rounded-sm shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Login
                </button>
              )}

              {/* My Bookings (Desktop/Tablet) */}
              <button
                id="nav-link-bookings"
                type="button"
                onClick={() => onSelectTab('trips')}
                className={`hidden sm:flex items-center gap-1.5 text-sm font-semibold px-2 py-1.5 rounded-sm hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'trips' ? 'text-[#FFE500]' : 'text-white'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>My Bookings</span>
              </button>

              {/* Wishlist Heart */}
              <button
                id="nav-wishlist-btn"
                type="button"
                onClick={onOpenWishlist}
                className="relative p-2 text-white hover:bg-white/10 rounded-sm transition-colors shrink-0 cursor-pointer"
                aria-label={`Saved Wishlist (${wishlistCount})`}
                title="Saved Packages"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span
                    id="nav-wishlist-badge"
                    className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FFE500] text-slate-900 text-[10px] font-extrabold flex items-center justify-center shadow-xs tabular-nums"
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Shopping-Cart-Inspired My Trips Icon */}
              <button
                id="nav-cart-trips-btn"
                type="button"
                onClick={() => onSelectTab('trips')}
                className="relative flex items-center gap-2 text-sm font-bold text-white hover:bg-white/10 px-2.5 py-1.5 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label={`My Trips (${tripsCount})`}
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 stroke-[2.25]" />
                  {tripsCount > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FFE500] text-slate-900 text-[10px] font-extrabold flex items-center justify-center border border-[#2874F0] tabular-nums">
                      {tripsCount}
                    </span>
                  )}
                </div>
                <span className="hidden md:inline">My Trips</span>
              </button>
            </div>
          </div>

          {/* Mobile Search Bar Row */}
          <div className="md:hidden px-3 pb-2.5">
            <form onSubmit={handleFormSubmit} className="flex items-center bg-white rounded-sm shadow-xs overflow-hidden">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search destinations, holiday packages..."
                className="w-full px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-500 outline-hidden bg-transparent"
              />
              <button
                type="submit"
                className="px-3.5 py-2 text-[#2874F0] flex items-center justify-center"
                aria-label="Search"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
              </button>
            </form>
          </div>
        </div>

        {/* 2. HORIZONTAL CATEGORY MENU BAR */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-[1360px] mx-auto px-3 sm:px-6 flex items-center justify-between gap-4">
            <nav
              aria-label="Holiday Categories"
              className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-1"
            >
              {CATEGORY_ITEMS.map((cat) => {
                const Icon = cat.icon;
                const isHomeActive = (activeTab === 'home' || activeTab === 'explore') && activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`category-nav-${cat.id}`}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      if (activeTab !== 'home' && activeTab !== 'explore') {
                        onSelectTab('home');
                      }
                    }}
                    className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                      isHomeActive
                        ? 'border-[#2874F0] text-[#2874F0]'
                        : 'border-transparent text-slate-700 hover:text-[#2874F0]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Secondary Functional Quick Links (Flights / Hotels / AI Planner) */}
            <div className="hidden xl:flex items-center gap-4 shrink-0 pl-4 border-l border-slate-200">
              <button
                type="button"
                id="nav-link-flights"
                onClick={() => onSelectTab('flights')}
                className={`flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap py-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'flights'
                    ? 'border-[#2874F0] text-[#2874F0]'
                    : 'border-transparent text-slate-600 hover:text-[#2874F0]'
                }`}
              >
                <Plane className="w-3.5 h-3.5" />
                <span>Flights</span>
              </button>
              <button
                type="button"
                id="nav-link-hotels"
                onClick={() => onSelectTab('hotels')}
                className={`flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap py-2 border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'hotels'
                    ? 'border-[#2874F0] text-[#2874F0]'
                    : 'border-transparent text-slate-600 hover:text-[#2874F0]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Hotels</span>
              </button>
              <button
                type="button"
                id="nav-link-ai-planner"
                onClick={() => onSelectTab('ai-planner')}
                className={`flex items-center gap-1.5 text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-sm transition-colors cursor-pointer ${
                  activeTab === 'ai-planner'
                    ? 'bg-[#2874F0] text-white'
                    : 'bg-[#FFE500] text-slate-900 hover:bg-[#f5dc00]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Trip Planner</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div id="mobile-nav-panel" className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 py-3 space-y-1.5">
            <div className="grid grid-cols-3 gap-2 pb-2 border-b border-slate-100">
              <button
                type="button"
                onClick={() => {
                  onSelectTab('flights');
                  setMobileMenuOpen(false);
                }}
                className="flex flex-col items-center justify-center p-2.5 rounded-md bg-[#F1F3F6] text-xs font-semibold text-slate-800 hover:text-[#2874F0]"
              >
                <Plane className="w-4 h-4 text-[#2874F0] mb-1" />
                Flights
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTab('hotels');
                  setMobileMenuOpen(false);
                }}
                className="flex flex-col items-center justify-center p-2.5 rounded-md bg-[#F1F3F6] text-xs font-semibold text-slate-800 hover:text-[#2874F0]"
              >
                <Building2 className="w-4 h-4 text-[#2874F0] mb-1" />
                Hotels
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTab('ai-planner');
                  setMobileMenuOpen(false);
                }}
                className="flex flex-col items-center justify-center p-2.5 rounded-md bg-[#FFE500] text-xs font-bold text-slate-900"
              >
                <Sparkles className="w-4 h-4 mb-1" />
                AI Planner
              </button>
            </div>
            <div className="flex flex-col space-y-1 pt-1">
              <button
                type="button"
                onClick={() => {
                  onSelectTab('trips');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between px-3 py-2 rounded-md text-sm font-semibold text-slate-800 hover:bg-[#F1F3F6]"
              >
                <span className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#2874F0]" />
                  My Bookings & Trips
                </span>
                <span className="text-xs font-bold text-[#2874F0]">{tripsCount}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenWishlist();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between px-3 py-2 rounded-md text-sm font-semibold text-slate-800 hover:bg-[#F1F3F6]"
              >
                <span className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-[#2874F0]" />
                  Saved Wishlist
                </span>
                <span className="text-xs font-bold text-[#2874F0]">{wishlistCount}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        id="mobile-bottom-nav"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-2 py-1 flex items-center justify-around shadow-lg"
        aria-label="Mobile Bottom Navigation"
      >
        <button
          id="mobile-bottom-home"
          type="button"
          onClick={() => {
            onSelectCategory('all');
            onSelectTab('home');
          }}
          className={`flex flex-col items-center justify-center p-1.5 text-[11px] font-semibold ${
            activeTab === 'home' ? 'text-[#2874F0]' : 'text-slate-500'
          }`}
        >
          <HomeIcon className="w-4 h-4 mb-0.5" />
          <span>Home</span>
        </button>

        <button
          id="mobile-bottom-flights"
          type="button"
          onClick={() => onSelectTab('flights')}
          className={`flex flex-col items-center justify-center p-1.5 text-[11px] font-semibold ${
            activeTab === 'flights' ? 'text-[#2874F0]' : 'text-slate-500'
          }`}
        >
          <Plane className="w-4 h-4 mb-0.5" />
          <span>Flights</span>
        </button>

        <button
          id="mobile-bottom-ai"
          type="button"
          onClick={() => onSelectTab('ai-planner')}
          className={`flex flex-col items-center justify-center p-1.5 text-[11px] font-semibold ${
            activeTab === 'ai-planner' ? 'text-[#2874F0]' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-4 h-4 mb-0.5 text-[#2874F0]" />
          <span>AI Plan</span>
        </button>

        <button
          id="mobile-bottom-trips"
          type="button"
          onClick={() => onSelectTab('trips')}
          className={`flex flex-col items-center justify-center p-1.5 text-[11px] font-semibold ${
            activeTab === 'trips' ? 'text-[#2874F0]' : 'text-slate-500'
          }`}
        >
          <ShoppingCart className="w-4 h-4 mb-0.5" />
          <span>My Trips</span>
        </button>

        <button
          id="mobile-bottom-profile"
          type="button"
          onClick={() => (user ? onSelectTab('profile') : onOpenAuth('login'))}
          className={`flex flex-col items-center justify-center p-1.5 text-[11px] font-semibold ${
            activeTab === 'profile' ? 'text-[#2874F0]' : 'text-slate-500'
          }`}
        >
          <User className="w-4 h-4 mb-0.5" />
          <span>{user ? 'Account' : 'Login'}</span>
        </button>
      </nav>
    </>
  );
};
