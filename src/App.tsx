import React, { useState, useEffect, useCallback } from 'react';
import { Navbar, NavTab, HolidayCategory } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AuthModal } from './components/AuthModal';
import { BookingModal, BookingTarget } from './components/BookingModal';
import { AiChatbot } from './components/AiChatbot';

import { HomePage } from './pages/HomePage';
import { FlightSearchPage } from './pages/FlightSearchPage';
import { HotelSearchPage } from './pages/HotelSearchPage';
import { PackageDetailsPage } from './pages/PackageDetailsPage';
import { ItineraryPage } from './pages/ItineraryPage';
import { MyTripsPage } from './pages/MyTripsPage';
import { ProfilePage } from './pages/ProfilePage';
import { AiPlannerPage } from './pages/AiPlannerPage';

import { api } from './services/api';
import { Destination, Flight, Hotel, TravelPackage, TripBooking, UserProfile, ToastMessage, CabinClass, AiTripPlanResponse } from './types';
import { INITIAL_DESTINATIONS, INITIAL_PACKAGES, INITIAL_FLIGHTS, INITIAL_HOTELS, INITIAL_TRIPS, INITIAL_USER } from './data/travelData';

export function App() {
  // Navigation & View State
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [activeCategory, setActiveCategory] = useState<HolidayCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(INITIAL_PACKAGES[0]);

  // Search Context State
  const [flightSearchParams, setFlightSearchParams] = useState<{
    from: string;
    to: string;
    departureDate: string;
    returnDate?: string;
    travelers: number;
    cabinClass: CabinClass;
  }>({
    from: 'Delhi (DEL)',
    to: 'Dubai (DXB)',
    departureDate: '2026-09-15',
    returnDate: '2026-09-22',
    travelers: 2,
    cabinClass: 'economy'
  });

  const [hotelSearchDestination, setHotelSearchDestination] = useState<string>('Dubai, UAE');
  const [aiPlannerInitialPrompt, setAiPlannerInitialPrompt] = useState<string>('');

  // Domain Data State
  const [destinations, setDestinations] = useState<Destination[]>(INITIAL_DESTINATIONS);
  const [packages, setPackages] = useState<TravelPackage[]>(INITIAL_PACKAGES);
  const [flights, setFlights] = useState<Flight[]>(INITIAL_FLIGHTS);
  const [hotels, setHotels] = useState<Hotel[]>(INITIAL_HOTELS);
  const [trips, setTrips] = useState<TripBooking[]>(INITIAL_TRIPS);
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['pkg-dubai-grand', 'pkg-bali-escape']);

  // UI Modals & Feedback
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [bookingModalTarget, setBookingModalTarget] = useState<BookingTarget | null>(null);
  const [loadingFlights, setLoadingFlights] = useState(false);
  const [loadingHotels, setLoadingHotels] = useState(false);
  const [loadingTrips] = useState(false);

  // Toast Helper
  const showToast = useCallback((title: string, message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Initial Data Hydration
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [destRes, pkgRes, tripsRes, userRes, wishRes] = await Promise.allSettled([
          api.getDestinations(),
          api.getPackages(),
          api.getTrips(),
          api.getProfile(),
          api.getWishlist(),
        ]);

        if (destRes.status === 'fulfilled') setDestinations(destRes.value);
        if (pkgRes.status === 'fulfilled') {
          setPackages(pkgRes.value);
          if (pkgRes.value.length > 0) setSelectedPackage(pkgRes.value[0]);
        }
        if (tripsRes.status === 'fulfilled') setTrips(tripsRes.value);
        if (userRes.status === 'fulfilled') setUser(userRes.value);
        if (wishRes.status === 'fulfilled') setWishlistIds(wishRes.value);
      } catch {
        console.warn('Initial data load completed with default fallbacks');
      }
    }
    loadInitialData();
  }, []);

  // Wishlist toggle handler
  const handleToggleWishlist = async (id: string) => {
    const isCurrentlyWishlisted = wishlistIds.includes(id);
    const updated = isCurrentlyWishlisted
      ? wishlistIds.filter((item) => item !== id)
      : [...wishlistIds, id];
    setWishlistIds(updated);

    try {
      await api.toggleWishlist(id);
    } catch {
      // safe fallback
    }

    const pkg = packages.find((p) => p.id === id);
    const name = pkg ? pkg.name : 'Destination';
    if (!isCurrentlyWishlisted) {
      showToast('Added to Wishlist', `${name} saved to your favorites.`, 'success');
    } else {
      showToast('Removed from Wishlist', `${name} removed from favorites.`, 'info');
    }
  };

  // Search actions
  const handleSearchFlights = async (params: {
    from: string;
    to: string;
    departureDate: string;
    returnDate?: string;
    travelers: number;
    cabinClass: CabinClass;
  }) => {
    setFlightSearchParams(params);
    setActiveTab('flights');
    setLoadingFlights(true);
    try {
      const results = await api.searchFlights({
        from: params.from,
        to: params.to,
        departureDate: params.departureDate,
        returnDate: params.returnDate,
        travelers: params.travelers,
        cabinClass: params.cabinClass
      });
      setFlights(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingFlights(false);
    }
  };

  const handleSearchHotels = async (params: {
    destination: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    rooms: number;
  }) => {
    setHotelSearchDestination(params.destination);
    setActiveTab('hotels');
    setLoadingHotels(true);
    try {
      const results = await api.searchHotels({ destination: params.destination });
      setHotels(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingHotels(false);
    }
  };

  const handleSearchPackages = (destination: string) => {
    if (destination && destination.trim()) {
      setSearchQuery(destination.trim());
      setActiveCategory('all');
      setActiveTab('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveTab('packages');
    }
  };

  const handleHeaderSearchSubmit = (q: string) => {
    setSearchQuery(q);
    setActiveCategory('all');
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTriggerAiPlanner = (prompt: string) => {
    setAiPlannerInitialPrompt(prompt);
    setActiveTab('ai-planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Booking confirmed callback
  const handleBookingConfirmed = (newBooking: TripBooking) => {
    setTrips((prev) => [newBooking, ...prev]);
    showToast('Booking Successful!', `PNR #${newBooking.bookingRef} confirmed. View in My Trips.`, 'success');
  };

  // Cancel booking
  const handleCancelTrip = async (tripId: string) => {
    try {
      await api.cancelBooking(tripId);
      setTrips((prev) =>
        prev.map((t) => (t.id === tripId ? { ...t, status: 'cancelled' } : t))
      );
      showToast('Booking Cancelled', 'Your trip booking has been cancelled.', 'info');
    } catch {
      showToast('Cancellation Error', 'Could not cancel booking.', 'error');
    }
  };

  // Auth Success
  const handleAuthSuccess = (authenticatedUser: UserProfile, msg: string) => {
    setUser(authenticatedUser);
    showToast('Authenticated', msg, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    showToast('Signed Out', 'You have been safely signed out.', 'info');
    if (activeTab === 'profile') {
      setActiveTab('home');
    }
  };

  const activeTripsCount = trips.filter((t) => t.status === 'upcoming').length;

  return (
    <div id="friendly-holidays-app-root" className="min-h-screen flex flex-col bg-[#F1F3F6] text-slate-900 font-sans antialiased selection:bg-[#FFE500] selection:text-slate-900">
      {/* 1. Global Flipkart-Inspired Navigation Bar & Category Strip */}
      <Navbar
        activeTab={activeTab}
        activeCategory={activeCategory}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        wishlistCount={wishlistIds.length}
        tripsCount={activeTripsCount}
        onOpenWishlist={() => setWishlistDrawerOpen(true)}
        onOpenAuth={(mode = 'login') => {
          setAuthModalMode(mode);
          setAuthModalOpen(true);
        }}
        user={user}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleHeaderSearchSubmit}
        packages={packages}
        onSelectPackage={(pkg) => {
          setSelectedPackage(pkg);
          setActiveTab('package-details');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 2. Main Page Views */}
      <main className="flex-1">
        {/* HOMEPAGE VIEW */}
        {(activeTab === 'home' || activeTab === 'explore') && (
          <HomePage
            destinations={destinations}
            packages={packages}
            wishlistIds={wishlistIds}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onSelectCategory={(cat) => {
              setActiveCategory(cat);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onClearSearch={() => setSearchQuery('')}
            onToggleWishlist={handleToggleWishlist}
            onSelectPackage={(pkg) => {
              setSelectedPackage(pkg);
              setActiveTab('package-details');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBookPackage={(pkg) => {
              setBookingModalTarget({ type: 'package', data: pkg });
            }}
            onSearchFlights={handleSearchFlights}
            onSearchHotels={handleSearchHotels}
            onSearchPackages={handleSearchPackages}
            onTriggerAiPlanner={handleTriggerAiPlanner}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* FLIGHT SEARCH RESULTS */}
        {activeTab === 'flights' && (
          <FlightSearchPage
            flights={flights}
            loading={loadingFlights}
            searchParams={flightSearchParams}
            onSelectFlight={(flight) => {
              setBookingModalTarget({ type: 'flight', data: flight });
            }}
            onModifySearch={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* HOTEL SEARCH RESULTS */}
        {activeTab === 'hotels' && (
          <HotelSearchPage
            hotels={hotels}
            loading={loadingHotels}
            searchDestination={hotelSearchDestination}
            onSelectHotel={(hotel) => {
              setBookingModalTarget({ type: 'hotel', data: hotel });
            }}
            onBookHotel={(hotel) => {
              setBookingModalTarget({ type: 'hotel', data: hotel });
            }}
          />
        )}

        {/* PACKAGES VIEW (Details of selected or first package) */}
        {activeTab === 'packages' && (
          <PackageDetailsPage
            packageData={selectedPackage}
            isWishlisted={selectedPackage ? wishlistIds.includes(selectedPackage.id) : false}
            onToggleWishlist={handleToggleWishlist}
            onBookPackage={(pkg) => {
              setBookingModalTarget({ type: 'package', data: pkg });
            }}
            onBack={() => setActiveTab('home')}
            onViewItinerary={(pkg) => {
              setSelectedPackage(pkg);
              setActiveTab('itinerary');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* DEDICATED PACKAGE DETAILS */}
        {activeTab === 'package-details' && (
          <PackageDetailsPage
            packageData={selectedPackage}
            isWishlisted={selectedPackage ? wishlistIds.includes(selectedPackage.id) : false}
            onToggleWishlist={handleToggleWishlist}
            onBookPackage={(pkg) => {
              setBookingModalTarget({ type: 'package', data: pkg });
            }}
            onBack={() => setActiveTab('home')}
            onViewItinerary={(pkg) => {
              setSelectedPackage(pkg);
              setActiveTab('itinerary');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* ITINERARY VIEW */}
        {activeTab === 'itinerary' && (
          <ItineraryPage
            packageData={selectedPackage}
            onBack={() => setActiveTab('packages')}
            onBookPackage={(pkg) => {
              setBookingModalTarget({ type: 'package', data: pkg });
            }}
          />
        )}

        {/* MY TRIPS VIEW */}
        {activeTab === 'trips' && (
          <MyTripsPage
            trips={trips}
            loading={loadingTrips}
            onCancelTrip={handleCancelTrip}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewBookingDetails={(trip) => {
              showToast('Trip Details', `Viewing PNR #${trip.bookingRef} for ${trip.destination}`, 'info');
            }}
          />
        )}

        {/* USER PROFILE VIEW */}
        {activeTab === 'profile' && user && (
          <ProfilePage
            user={user}
            onUpdateProfile={(updated) => setUser(updated)}
            onLogout={handleLogout}
            showToast={showToast}
          />
        )}

        {/* AI TRIP PLANNER VIEW */}
        {activeTab === 'ai-planner' && (
          <AiPlannerPage
            initialPrompt={aiPlannerInitialPrompt}
            onBookAiTrip={(plan: AiTripPlanResponse) => {
              setBookingModalTarget({ type: 'ai-plan', data: plan });
            }}
            showToast={showToast}
          />
        )}
      </main>

      {/* 3. Global Footer */}
      <Footer
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 4. Global Drawers & Modals */}
      <WishlistDrawer
        isOpen={wishlistDrawerOpen}
        onClose={() => setWishlistDrawerOpen(false)}
        wishlistIds={wishlistIds}
        packages={packages}
        onToggleWishlist={handleToggleWishlist}
        onSelectPackage={(pkg) => {
          setSelectedPackage(pkg);
          setActiveTab('package-details');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <BookingModal
        isOpen={bookingModalTarget !== null}
        target={bookingModalTarget}
        onClose={() => setBookingModalTarget(null)}
        onBookingConfirmed={handleBookingConfirmed}
      />

      {/* 5. AI Travel Assistant Floating Chatbot */}
      <AiChatbot
        user={user}
        upcomingTrips={trips}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 6. Floating Toast Notification Stack */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
