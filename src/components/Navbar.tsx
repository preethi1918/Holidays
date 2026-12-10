import React from 'react';
import { Plane, Compass, Building2, Package, Sparkles, Heart, User, LogOut, Search, MapPin, Calendar, Menu, X } from 'lucide-react';
import { UserProfile } from '../types';

export type NavTab = 'home' | 'explore' | 'flights' | 'hotels' | 'packages' | 'trips' | 'itinerary' | 'ai-planner' | 'profile' | 'package-details';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  wishlistCount,
  onOpenWishlist,
  onOpenAuth,
  user,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = React.useState(false);

  const navLinks: { id: NavTab; label: string; icon: React.ReactNode; isAi?: boolean }[] = [
    { id: 'home', label: 'Explore', icon: <Compass className="w-4 h-4" /> },
    { id: 'flights', label: 'Flights', icon: <Plane className="w-4 h-4" /> },
    { id: 'hotels', label: 'Hotels', icon: <Building2 className="w-4 h-4" /> },
    { id: 'packages', label: 'Packages', icon: <Package className="w-4 h-4" /> },
    { id: 'trips', label: 'My Trips', icon: <Calendar className="w-4 h-4" /> },
    { id: 'ai-planner', label: 'AI Trip Planner', icon: <Sparkles className="w-4 h-4 text-emerald-600" />, isAi: true },
  ];

  return (
    <>
      {/* Desktop & Mobile Top Sticky Navigation */}
      <nav
        id="main-navbar"
        className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 transition-all"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo & Main Nav */}
          <div className="flex items-center space-x-8">
            <button
              id="brand-logo-btn"
              onClick={() => onSelectTab('home')}
              className="flex items-center space-x-2 group text-left focus:outline-hidden"
            >
              <div className="w-8 h-8 bg-[#FFC107] rounded-lg flex items-center justify-center font-bold text-black text-xl shadow-xs">
                T
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                TravelWise
              </span>
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-500" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id || (link.id === 'home' && activeTab === 'explore');
                if (link.isAi) {
                  return (
                    <button
                      key={link.id}
                      id={`nav-link-${link.id}`}
                      onClick={() => onSelectTab(link.id)}
                      className={`flex items-center text-[#10B981] font-semibold bg-green-50 px-3 py-1 rounded-full text-sm hover:bg-green-100/80 transition-colors ${
                        isActive ? 'ring-2 ring-[#10B981]/30' : ''
                      }`}
                    >
                      <span className="mr-1">✦</span>
                      <span>AI Planner</span>
                    </button>
                  );
                }
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => onSelectTab(link.id)}
                    className={`transition-colors font-medium ${
                      isActive
                        ? 'text-[#10B981] font-semibold'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-4">
            {/* Wishlist Button */}
            <button
              id="nav-wishlist-btn"
              onClick={onOpenWishlist}
              className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-hidden"
              aria-label={`View Wishlist (${wishlistCount} items)`}
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span
                  id="nav-wishlist-badge"
                  className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#10B981] text-white text-[10px] font-bold flex items-center justify-center shadow-xs"
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Auth / Profile Area */}
            {user ? (
              <div className="relative">
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all focus:outline-hidden"
                >
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-[#FFC107]"
                  />
                  <span className="hidden sm:inline-block text-sm font-semibold text-gray-800 max-w-[100px] truncate">
                    {user.fullName.split(' ')[0]}
                  </span>
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div
                    id="user-dropdown-card"
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 animate-in fade-in zoom-in-95"
                  >
                    <div className="px-3 py-2.5 border-b border-gray-100">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Signed in as</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user.fullName}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <div className="py-1">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onSelectTab('profile');
                        }}
                        className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-xl font-medium"
                      >
                        <User className="w-4 h-4 text-gray-500" />
                        My Profile & Settings
                      </button>
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onSelectTab('trips');
                        }}
                        className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-xl font-medium"
                      >
                        <Calendar className="w-4 h-4 text-gray-500" />
                        My Bookings
                      </button>
                    </div>
                    <div className="pt-1 border-t border-gray-100">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  id="nav-signin-btn"
                  onClick={() => onOpenAuth('login')}
                  className="text-sm font-semibold text-gray-700 px-4 py-2 hover:text-gray-900 transition-colors"
                >
                  Sign In
                </button>
                <button
                  id="nav-getstarted-btn"
                  onClick={() => onOpenAuth('register')}
                  className="bg-[#FFC107] text-black font-bold text-sm px-6 py-2.5 rounded-lg shadow-sm hover:bg-[#ffca2c] transition-colors active:scale-95"
                >
                  Get Started
                </button>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-panel" className="lg:hidden px-4 pt-2 pb-5 border-t border-gray-100 bg-white shadow-lg space-y-1">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-link-${link.id}`}
                  onClick={() => {
                    onSelectTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                    isActive ? 'bg-green-50 text-[#10B981] font-bold' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {link.icon}
                    <span>{link.label}</span>
                  </div>
                  {link.isAi && (
                    <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#10B981] text-white">
                      AI
                    </span>
                  )}
                </button>
              );
            })}
            {!user && (
              <div className="pt-3 border-t border-gray-100 flex gap-2">
                <button
                  onClick={() => {
                    onOpenAuth('login');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-800 text-center"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    onOpenAuth('register');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-lg bg-[#FFC107] hover:bg-[#ffca2c] text-sm font-bold text-black text-center"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Mobile Bottom Navigation Bar (below 768px) */}
      <nav
        id="mobile-bottom-nav"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-2 py-1.5 flex items-center justify-around shadow-lg"
        aria-label="Mobile Navigation"
      >
        <button
          id="mobile-bottom-home"
          onClick={() => onSelectTab('home')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl text-xs ${
            activeTab === 'home' ? 'text-[#10B981] font-bold' : 'text-gray-500'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </button>

        <button
          id="mobile-bottom-flights"
          onClick={() => onSelectTab('flights')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl text-xs ${
            activeTab === 'flights' ? 'text-[#10B981] font-bold' : 'text-gray-500'
          }`}
        >
          <Plane className="w-5 h-5 mb-0.5" />
          <span>Flights</span>
        </button>

        <button
          id="mobile-bottom-ai"
          onClick={() => onSelectTab('ai-planner')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl text-xs relative ${
            activeTab === 'ai-planner' ? 'text-[#10B981] font-bold' : 'text-gray-500'
          }`}
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 mb-0.5 text-[#10B981]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          </div>
          <span>AI Planner</span>
        </button>

        <button
          id="mobile-bottom-trips"
          onClick={() => onSelectTab('trips')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl text-xs ${
            activeTab === 'trips' ? 'text-[#10B981] font-bold' : 'text-gray-500'
          }`}
        >
          <Calendar className="w-5 h-5 mb-0.5" />
          <span>Trips</span>
        </button>

        <button
          id="mobile-bottom-profile"
          onClick={() => (user ? onSelectTab('profile') : onOpenAuth('login'))}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl text-xs ${
            activeTab === 'profile' ? 'text-[#10B981] font-bold' : 'text-gray-500'
          }`}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span>{user ? 'Profile' : 'Sign In'}</span>
        </button>
      </nav>
    </>
  );
};
