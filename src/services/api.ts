import { supabase, isSupabaseConfigured } from './supabase';
import {
  Destination,
  TravelPackage,
  Flight,
  Hotel,
  TripBooking,
  UserProfile,
  ItineraryDay,
  ItineraryPlan
} from '../types';
import {
  INITIAL_DESTINATIONS,
  INITIAL_PACKAGES,
  INITIAL_FLIGHTS,
  INITIAL_HOTELS,
  INITIAL_TRIPS,
  INITIAL_USER
} from '../data/travelData';

// Local storage keys for resilient fallback / offline operation
const STORAGE_KEYS = {
  USER: 'travelwise_user_profile',
  WISHLIST: 'travelwise_wishlist_ids',
  TRIPS: 'travelwise_bookings',
  ITINERARIES: 'travelwise_itineraries',
  AUTH_SESSION: 'travelwise_auth_session'
};

const getLocalData = <T>(key: string, defaultVal: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch {
    return defaultVal;
  }
};

const setLocalData = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('LocalStorage write error:', e);
  }
};

export const api = {
  // --------------------------------------------------------------------------
  // AUTHENTICATION & PROFILE
  // --------------------------------------------------------------------------
  async getSessionUser(): Promise<UserProfile | null> {
    if (isSupabaseConfigured) {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error || !session?.user) return null;

      // Fetch profile from profiles table
      const { data: profile, error: profileErr } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (profile && !profileErr) {
        return {
          id: profile.id,
          fullName: profile.full_name,
          email: profile.email,
          phone: profile.phone || '',
          country: profile.country || 'India',
          avatarUrl: profile.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          preferences: profile.preferences || ['Luxury Stays', 'Scenic & Nature'],
          passportExpiry: profile.passport_expiry,
          frequentFlyer: profile.frequent_flyer
        };
      }

      // Return basic user info from auth user metadata if profile row is pending creation
      const meta = session.user.user_metadata || {};
      return {
        id: session.user.id,
        fullName: meta.full_name || meta.name || 'Traveler',
        email: session.user.email || '',
        phone: meta.phone || '',
        country: meta.country || 'India',
        avatarUrl: meta.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        preferences: ['Scenic & Nature', 'Cultural & Historic', 'Luxury Stays']
      };
    }

    return getLocalData<UserProfile | null>(STORAGE_KEYS.USER, INITIAL_USER);
  },

  async getProfile(): Promise<UserProfile | null> {
    return this.getSessionUser();
  },

  async signUp(userData: {
    fullName: string;
    email: string;
    password: string;
    phone: string;
    country: string;
  }): Promise<{ user: UserProfile; needsEmailConfirmation?: boolean }> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({
        email: userData.email,
        password: userData.password,
        options: {
          data: {
            full_name: userData.fullName,
            phone: userData.phone,
            country: userData.country,
            avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
          }
        }
      });

      if (error) throw error;
      if (!data.user) throw new Error('Registration failed. Please try again.');

      // Try inserting into profiles table
      try {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          full_name: userData.fullName,
          email: userData.email,
          phone: userData.phone,
          country: userData.country,
          avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          preferences: ['Luxury Stays', 'Scenic & Nature'],
          updated_at: new Date().toISOString()
        });
      } catch (e) {
        console.warn('Profile table upsert fallback:', e);
      }

      const profile: UserProfile = {
        id: data.user.id,
        fullName: userData.fullName,
        email: userData.email,
        phone: userData.phone,
        country: userData.country,
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        preferences: ['Scenic & Nature', 'Cultural & Historic']
      };

      return {
        user: profile,
        needsEmailConfirmation: !data.session
      };
    }

    // Local / Dev fallback
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName: userData.fullName,
      email: userData.email,
      phone: userData.phone,
      country: userData.country,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      preferences: ['Scenic & Nature', 'Cultural & Historic']
    };
    setLocalData(STORAGE_KEYS.USER, newUser);
    return { user: newUser, needsEmailConfirmation: false };
  },

  async signIn(email: string, password: string): Promise<UserProfile> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;
      if (!data.user) throw new Error('Could not find user.');

      // Fetch user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

      if (profile) {
        return {
          id: profile.id,
          fullName: profile.full_name,
          email: profile.email,
          phone: profile.phone || '',
          country: profile.country || 'India',
          avatarUrl: profile.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          preferences: profile.preferences || ['Luxury Stays', 'Scenic & Nature'],
          passportExpiry: profile.passport_expiry,
          frequentFlyer: profile.frequent_flyer
        };
      }

      const meta = data.user.user_metadata || {};
      return {
        id: data.user.id,
        fullName: meta.full_name || meta.name || 'Traveler',
        email: data.user.email || email,
        phone: meta.phone || '',
        country: meta.country || 'India',
        avatarUrl: meta.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        preferences: ['Scenic & Nature', 'Luxury Stays']
      };
    }

    // Dev fallback
    const existing = getLocalData<UserProfile | null>(STORAGE_KEYS.USER, null);
    if (existing && existing.email.toLowerCase() === email.toLowerCase()) {
      return existing;
    }
    const fallbackUser: UserProfile = {
      ...INITIAL_USER,
      email: email,
      fullName: email.split('@')[0].replace(/[._]/g, ' ')
    };
    setLocalData(STORAGE_KEYS.USER, fallbackUser);
    return fallbackUser;
  },

  async login(credentials: { email: string; password: string }): Promise<{ user: UserProfile }> {
    const user = await this.signIn(credentials.email, credentials.password);
    return { user };
  },

  async register(userData: {
    fullName: string;
    email: string;
    password: string;
    phone: string;
    country: string;
  }): Promise<{ user: UserProfile; needsEmailConfirmation?: boolean }> {
    return this.signUp(userData);
  },

  async signOut(): Promise<void> {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  async resetPassword(email: string): Promise<void> {
    if (isSupabaseConfigured) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
      });
      if (error) throw error;
    }
  },

  async updateProfile(updates: Partial<UserProfile>): Promise<UserProfile> {
    if (isSupabaseConfigured) {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const payload: Record<string, any> = {
          updated_at: new Date().toISOString()
        };
        if (updates.fullName) payload.full_name = updates.fullName;
        if (updates.email) payload.email = updates.email;
        if (updates.phone) payload.phone = updates.phone;
        if (updates.country) payload.country = updates.country;
        if (updates.avatarUrl) payload.avatar_url = updates.avatarUrl;
        if (updates.preferences) payload.preferences = updates.preferences;
        if (updates.passportExpiry) payload.passport_expiry = updates.passportExpiry;
        if (updates.frequentFlyer) payload.frequent_flyer = updates.frequentFlyer;

        const { data, error } = await supabase
          .from('profiles')
          .update(payload)
          .eq('id', session.user.id)
          .select()
          .single();

        if (error) {
          console.warn('Supabase profile update warning:', error.message);
        }

        if (data) {
          return {
            id: data.id,
            fullName: data.full_name,
            email: data.email,
            phone: data.phone,
            country: data.country,
            avatarUrl: data.avatar_url,
            preferences: data.preferences,
            passportExpiry: data.passport_expiry,
            frequentFlyer: data.frequent_flyer
          };
        }
      }
    }

    // Local fallback update
    const current = getLocalData<UserProfile>(STORAGE_KEYS.USER, INITIAL_USER);
    const updated = { ...current, ...updates };
    setLocalData(STORAGE_KEYS.USER, updated);
    return updated;
  },

  async uploadAvatar(file: File): Promise<string> {
    if (isSupabaseConfigured) {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) throw new Error('Must be logged in to upload avatar');

      const fileExt = file.name.split('.').pop();
      const fileName = `${session.user.id}-${Date.now()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      return data.publicUrl;
    }

    // Mock fallback file reader URL
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.readAsDataURL(file);
    });
  },

  // --------------------------------------------------------------------------
  // DESTINATIONS & PACKAGES
  // --------------------------------------------------------------------------
  async getDestinations(): Promise<Destination[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('destinations')
          .select('*')
          .order('rating', { ascending: false });

        if (!error && data && data.length > 0) {
          return data.map((d: any) => ({
            id: d.id,
            name: d.name,
            country: d.country,
            region: d.region || '',
            image: d.image_url,
            rating: Number(d.rating) || 4.8,
            reviewsCount: d.reviews_count || 0,
            startingPrice: Number(d.starting_price) || 0,
            currency: d.currency || '₹',
            popularFor: d.popular_for || [],
            weather: d.weather || '28°C Sunny'
          }));
        }
      } catch (err) {
        console.warn('Supabase getDestinations fallback to mock data:', err);
      }
    }
    return INITIAL_DESTINATIONS;
  },

  async getPackages(): Promise<TravelPackage[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('travel_packages')
          .select(`
            *,
            package_itineraries (*)
          `)
          .order('rating', { ascending: false });

        if (!error && data && data.length > 0) {
          return data.map((pkg: any) => {
            const sortedItinerary = (pkg.package_itineraries || [])
              .sort((a: any, b: any) => a.day_number - b.day_number)
              .map((it: any) => ({
                dayNumber: it.day_number,
                title: it.title,
                theme: it.theme || `Day ${it.day_number}`,
                activities: it.activities || []
              }));

            return {
              id: pkg.id,
              name: pkg.name || pkg.title,
              destination: pkg.destination || 'Global',
              country: pkg.country || '',
              tagline: pkg.tagline || '',
              duration: `${pkg.duration_days} Days / ${pkg.duration_nights} Nights`,
              daysCount: pkg.duration_days,
              nightsCount: pkg.duration_nights,
              rating: Number(pkg.rating) || 4.8,
              reviewsCount: pkg.reviews_count || 0,
              price: Number(pkg.price),
              originalPrice: pkg.original_price ? Number(pkg.original_price) : undefined,
              currency: '₹',
              heroImage: pkg.hero_image || pkg.image_url,
              gallery: pkg.gallery || [pkg.image_url],
              badge: pkg.badge,
              overview: pkg.overview || pkg.description,
              highlights: pkg.highlights || [],
              inclusions: pkg.inclusions || [],
              exclusions: pkg.exclusions || [],
              hotelInfo: pkg.hotel_info || {
                name: '5-Star Luxury Resort',
                rating: 4.9,
                roomType: 'Deluxe Suite',
                description: 'Premium curated stay with world-class dining and amenities.',
                image: pkg.image_url
              },
              importantInfo: pkg.important_info || {
                visaPolicy: 'Visa assistance provided upon booking confirmation.',
                cancellationPolicy: 'Free cancellation up to 7 days before departure.',
                paymentTerms: 'Deposit 20% to lock price today.',
                bestTimeToVisit: 'Pleasant year-round weather.'
              },
              itinerary: sortedItinerary.length > 0 ? sortedItinerary : (INITIAL_PACKAGES.find(p => p.id === pkg.id)?.itinerary || [])
            };
          });
        }
      } catch (err) {
        console.warn('Supabase getPackages fallback:', err);
      }
    }
    return INITIAL_PACKAGES;
  },

  async getPackageById(packageId: string): Promise<TravelPackage | null> {
    const packages = await this.getPackages();
    return packages.find((p) => p.id === packageId) || null;
  },

  // --------------------------------------------------------------------------
  // FLIGHTS & HOTELS
  // --------------------------------------------------------------------------
  async searchFlights(params?: {
    from?: string;
    to?: string;
    fromCity?: string;
    toCity?: string;
    departureDate?: string;
    returnDate?: string;
    travelers?: number;
    cabinClass?: string;
    maxPrice?: number;
    nonStopOnly?: boolean;
  }): Promise<Flight[]> {
    const origin = params?.fromCity || params?.from;
    const dest = params?.toCity || params?.to;

    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('flights').select('*');

        if (origin) {
          query = query.ilike('from_city', `%${origin.split(' ')[0]}%`);
        }
        if (dest) {
          query = query.ilike('to_city', `%${dest.split(' ')[0]}%`);
        }
        if (params?.cabinClass && params.cabinClass !== 'all') {
          query = query.eq('cabin_class', params.cabinClass);
        }
        if (params?.nonStopOnly) {
          query = query.eq('stops', 0);
        }
        if (params?.maxPrice) {
          query = query.lte('price', params.maxPrice);
        }

        const { data, error } = await query.order('price', { ascending: true });
        if (!error && data && data.length > 0) {
          return data.map((f: any) => ({
            id: f.id,
            airline: f.airline,
            airlineCode: f.airline_code,
            airlineLogo: f.airline_logo || 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
            flightNumber: f.flight_number,
            fromCity: f.from_city,
            fromAirport: f.from_airport || `${f.from_city} Intl`,
            fromCode: f.from_code,
            toCity: f.to_city,
            toAirport: f.to_airport || `${f.to_city} Intl`,
            toCode: f.to_code,
            departureTime: f.departure_time,
            arrivalTime: f.arrival_time,
            duration: f.duration,
            durationMinutes: f.duration_minutes || 180,
            stops: f.stops || 0,
            stopDetails: f.stop_details,
            price: Number(f.price),
            currency: f.currency || '₹',
            cabinClass: f.cabin_class || 'economy',
            seatsAvailable: f.available_seats || 10,
            baggage: f.baggage || { cabin: '7 kg', checkIn: '25 kg' },
            refundable: f.refundable !== false,
            aircraft: f.aircraft || 'Airbus A350',
            mealsIncluded: f.meals_included !== false
          }));
        }
      } catch (err) {
        console.warn('Supabase flights search fallback:', err);
      }
    }

    // Filter local initial flights
    let results = [...INITIAL_FLIGHTS];
    if (origin) {
      const o = origin.split(' ')[0].toLowerCase();
      results = results.filter((f) => f.fromCity.toLowerCase().includes(o) || f.fromCode.toLowerCase().includes(o));
    }
    if (dest) {
      const d = dest.split(' ')[0].toLowerCase();
      results = results.filter((f) => f.toCity.toLowerCase().includes(d) || f.toCode.toLowerCase().includes(d));
    }
    if (params?.cabinClass && params.cabinClass !== 'all') {
      results = results.filter((f) => f.cabinClass === params.cabinClass);
    }
    if (params?.nonStopOnly) {
      results = results.filter((f) => f.stops === 0);
    }
    if (params?.maxPrice) {
      results = results.filter((f) => f.price <= params.maxPrice!);
    }
    return results;
  },

  async searchHotels(params?: {
    destination?: string;
    city?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    rooms?: number;
    minRating?: number;
    maxPrice?: number;
    stars?: number;
  }): Promise<Hotel[]> {
    const targetCity = params?.city || params?.destination;

    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('hotels').select('*');

        if (targetCity) {
          query = query.ilike('city', `%${targetCity.split(',')[0].trim()}%`);
        }
        if (params?.minRating) {
          query = query.gte('rating', params.minRating);
        }
        if (params?.maxPrice) {
          query = query.lte('price_per_night', params.maxPrice);
        }
        if (params?.stars) {
          query = query.eq('stars', params.stars);
        }

        const { data, error } = await query.order('rating', { ascending: false });
        if (!error && data && data.length > 0) {
          return data.map((h: any) => ({
            id: h.id,
            name: h.name,
            tagline: h.tagline || '',
            city: h.city,
            country: h.country,
            address: h.address || '',
            rating: Number(h.rating) || 4.8,
            reviewCount: h.review_count || 0,
            reviewLabel: h.review_label || 'Exceptional',
            stars: h.stars || 5,
            pricePerNight: Number(h.price_per_night),
            originalPrice: h.original_price ? Number(h.original_price) : undefined,
            currency: h.currency || '₹',
            thumbnail: h.thumbnail || h.image_url,
            images: h.images || [h.image_url],
            amenities: h.amenities || [],
            locationCoords: { lat: 25.2048, lng: 55.2708 },
            distanceFromCenter: h.distance_from_center || '1.5 km from center',
            roomType: h.room_type || 'Deluxe King Room',
            freeCancellation: h.free_cancellation !== false,
            breakfastIncluded: h.breakfast_included !== false,
            featured: h.featured || false
          }));
        }
      } catch (err) {
        console.warn('Supabase hotels search fallback:', err);
      }
    }

    let results = [...INITIAL_HOTELS];
    if (targetCity) {
      const q = targetCity.split(',')[0].trim().toLowerCase();
      results = results.filter((h) => h.city.toLowerCase().includes(q) || h.country.toLowerCase().includes(q) || h.name.toLowerCase().includes(q));
    }
    if (params?.minRating) {
      results = results.filter((h) => h.rating >= params.minRating!);
    }
    if (params?.maxPrice) {
      results = results.filter((h) => h.pricePerNight <= params.maxPrice!);
    }
    if (params?.stars) {
      results = results.filter((h) => h.stars === params.stars);
    }
    return results;
  },

  // --------------------------------------------------------------------------
  // WISHLIST (User bookmarks synced to Supabase)
  // --------------------------------------------------------------------------
  async getWishlist(userId?: string): Promise<string[]> {
    if (isSupabaseConfigured) {
      try {
        let activeUserId = userId;
        if (!activeUserId) {
          const { data: { session } } = await supabase.auth.getSession();
          activeUserId = session?.user?.id;
        }

        if (activeUserId) {
          const { data, error } = await supabase
            .from('wishlists')
            .select('package_id')
            .eq('user_id', activeUserId);

          if (!error && data) {
            const ids = data.map((item: any) => item.package_id);
            setLocalData(STORAGE_KEYS.WISHLIST, ids);
            return ids;
          }
        }
      } catch (err) {
        console.warn('Supabase getWishlist fallback:', err);
      }
    }
    return getLocalData<string[]>(STORAGE_KEYS.WISHLIST, ['pkg-dubai-grand', 'pkg-bali-escape']);
  },

  async toggleWishlist(arg1: string, arg2?: string): Promise<string[]> {
    const packageId = arg2 ? arg2 : arg1;
    let userId = arg2 ? arg1 : undefined;

    const current = getLocalData<string[]>(STORAGE_KEYS.WISHLIST, ['pkg-dubai-grand', 'pkg-bali-escape']);
    const isSaved = current.includes(packageId);
    const updated = isSaved ? current.filter((id) => id !== packageId) : [...current, packageId];
    setLocalData(STORAGE_KEYS.WISHLIST, updated);

    if (isSupabaseConfigured) {
      try {
        if (!userId) {
          const { data: { session } } = await supabase.auth.getSession();
          userId = session?.user?.id;
        }

        if (userId) {
          if (isSaved) {
            await supabase
              .from('wishlists')
              .delete()
              .match({ user_id: userId, package_id: packageId });
          } else {
            await supabase
              .from('wishlists')
              .upsert({ user_id: userId, package_id: packageId });
          }
        }
      } catch (err) {
        console.warn('Supabase toggleWishlist sync error:', err);
      }
    }

    return updated;
  },

  // --------------------------------------------------------------------------
  // BOOKINGS & MY TRIPS
  // --------------------------------------------------------------------------
  async getTrips(userId?: string): Promise<TripBooking[]> {
    return this.getBookings(userId);
  },

  async getBookings(userId?: string): Promise<TripBooking[]> {
    if (isSupabaseConfigured) {
      try {
        let activeUserId = userId;
        if (!activeUserId) {
          const { data: { session } } = await supabase.auth.getSession();
          activeUserId = session?.user?.id;
        }

        let query = supabase
          .from('bookings')
          .select(`
            *,
            booking_items (*)
          `)
          .order('created_at', { ascending: false });

        if (activeUserId) {
          query = query.eq('user_id', activeUserId);
        }

        const { data, error } = await query;

        if (!error && data && data.length > 0) {
          return data.map((b: any) => ({
            id: b.id,
            bookingRef: b.booking_reference,
            tripName: b.trip_name,
            destination: b.destination,
            destinationImage: b.destination_image || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
            startDate: b.start_date,
            endDate: b.end_date,
            travelDates: b.travel_dates || `${b.start_date || ''} - ${b.end_date || ''}`,
            status: b.status || 'upcoming',
            bookingType: b.booking_type || 'package',
            indicators: b.indicators || { flight: true, hotel: true, itinerary: true },
            totalAmount: Number(b.total_amount),
            currency: b.currency || '₹',
            passengers: b.passengers || [{ name: 'Primary Guest', type: 'adult' }],
            flightDetails: b.flight_details,
            hotelDetails: b.hotel_details,
            itinerarySummary: b.itinerary_summary,
            bookingDate: b.created_at?.split('T')[0] || new Date().toISOString().split('T')[0]
          }));
        }
      } catch (err) {
        console.warn('Supabase getBookings fallback:', err);
      }
    }

    return getLocalData<TripBooking[]>(STORAGE_KEYS.TRIPS, INITIAL_TRIPS);
  },

  async createBooking(bookingData: Partial<TripBooking> & {
    userId?: string;
    items?: Array<{
      type: string;
      title: string;
      price: number;
      quantity?: number;
      flightId?: string;
      hotelId?: string;
      packageId?: string;
      details?: any;
    }>;
  }): Promise<TripBooking> {
    const bookingRef = `AV-${Math.floor(100000 + Math.random() * 900000)}`;
    const bookingId = bookingData.id || `bk-${Date.now()}`;

    const newBooking: TripBooking = {
      id: bookingId,
      bookingRef,
      tripName: bookingData.tripName || 'Travel Booking',
      destination: bookingData.destination || 'Selected Destination',
      destinationImage: bookingData.destinationImage || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      startDate: bookingData.startDate || '2026-09-15',
      endDate: bookingData.endDate || '2026-09-20',
      travelDates: bookingData.travelDates || '15 Sep – 20 Sep 2026',
      status: 'upcoming',
      bookingType: bookingData.bookingType || 'package',
      indicators: bookingData.indicators || { flight: true, hotel: true, itinerary: true },
      totalAmount: bookingData.totalAmount || 0,
      currency: bookingData.currency || '₹',
      passengers: bookingData.passengers && bookingData.passengers.length > 0
        ? bookingData.passengers
        : [{ name: 'Primary Passenger', type: 'adult' }],
      flightDetails: bookingData.flightDetails,
      hotelDetails: bookingData.hotelDetails,
      itinerarySummary: bookingData.itinerarySummary,
      bookingDate: new Date().toISOString().split('T')[0]
    };

    // Store in local storage first for instant UI response
    const existing = getLocalData<TripBooking[]>(STORAGE_KEYS.TRIPS, INITIAL_TRIPS);
    setLocalData(STORAGE_KEYS.TRIPS, [newBooking, ...existing]);

    // Persist to Supabase if configured
    if (isSupabaseConfigured) {
      try {
        let userId = bookingData.userId;
        if (!userId) {
          const { data: { session } } = await supabase.auth.getSession();
          userId = session?.user?.id;
        }

        if (userId) {
          const { error: bookingError } = await supabase.from('bookings').insert({
            id: bookingId,
            user_id: userId,
            booking_type: newBooking.bookingType,
            status: 'upcoming',
            total_amount: newBooking.totalAmount,
            currency: newBooking.currency,
            booking_reference: bookingRef,
            trip_name: newBooking.tripName,
            destination: newBooking.destination,
            destination_image: newBooking.destinationImage,
            start_date: newBooking.startDate ? new Date(newBooking.startDate).toISOString().split('T')[0] : null,
            end_date: newBooking.endDate ? new Date(newBooking.endDate).toISOString().split('T')[0] : null,
            travel_dates: newBooking.travelDates,
            passengers: newBooking.passengers,
            indicators: newBooking.indicators,
            flight_details: newBooking.flightDetails,
            hotel_details: newBooking.hotelDetails,
            itinerary_summary: newBooking.itinerarySummary
          });

          if (bookingError) {
            console.warn('Supabase booking insert warning:', bookingError.message);
          }

          if (bookingData.items && bookingData.items.length > 0) {
            const itemsPayload = bookingData.items.map((item, idx) => ({
              id: `bki-${Date.now()}-${idx}`,
              booking_id: bookingId,
              item_type: item.type,
              title: item.title,
              quantity: item.quantity || 1,
              price: item.price,
              flight_id: item.flightId || null,
              hotel_id: item.hotelId || null,
              package_id: item.packageId || null,
              details: item.details || null
            }));

            await supabase.from('booking_items').insert(itemsPayload);
          }
        }
      } catch (err) {
        console.warn('Supabase createBooking sync error:', err);
      }
    }

    return newBooking;
  },

  async cancelBooking(bookingId: string, userId?: string): Promise<TripBooking> {
    const existing = getLocalData<TripBooking[]>(STORAGE_KEYS.TRIPS, INITIAL_TRIPS);
    const target = existing.find((b) => b.id === bookingId);
    if (!target) throw new Error('Booking not found');

    const updated = { ...target, status: 'cancelled' as const };
    const list = existing.map((b) => (b.id === bookingId ? updated : b));
    setLocalData(STORAGE_KEYS.TRIPS, list);

    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('bookings')
          .update({ status: 'cancelled', updated_at: new Date().toISOString() })
          .eq('id', bookingId);
      } catch (err) {
        console.warn('Supabase cancelBooking sync error:', err);
      }
    }

    return updated;
  },

  // --------------------------------------------------------------------------
  // ITINERARY GENERATION & PERSISTENCE
  // --------------------------------------------------------------------------
  async saveItinerary(itinerary: ItineraryPlan, userId?: string): Promise<void> {
    const existing = getLocalData<ItineraryPlan[]>(STORAGE_KEYS.ITINERARIES, []);
    setLocalData(STORAGE_KEYS.ITINERARIES, [itinerary, ...existing.filter(i => i.id !== itinerary.id)]);

    if (isSupabaseConfigured && userId) {
      try {
        const itineraryId = itinerary.id || `itin-${Date.now()}`;
        await supabase.from('itineraries').upsert({
          id: itineraryId,
          user_id: userId,
          title: itinerary.title,
          destination: itinerary.destination,
          country: itinerary.country,
          duration: itinerary.duration,
          start_date: new Date().toISOString().split('T')[0]
        });

        // Insert itinerary items
        const items: any[] = [];
        itinerary.days.forEach((day) => {
          day.activities.forEach((act, actIdx) => {
            items.push({
              id: `iti-item-${itineraryId}-${day.dayNumber}-${actIdx}`,
              itinerary_id: itineraryId,
              day_number: day.dayNumber,
              activity_time: act.time,
              title: act.title,
              location: act.location,
              description: act.description,
              duration: act.duration,
              estimated_cost: act.cost,
              category: act.category
            });
          });
        });

        if (items.length > 0) {
          await supabase.from('itinerary_items').upsert(items);
        }
      } catch (err) {
        console.warn('Supabase saveItinerary error:', err);
      }
    }
  },

  async getSavedItineraries(userId?: string): Promise<ItineraryPlan[]> {
    if (isSupabaseConfigured && userId) {
      try {
        const { data, error } = await supabase
          .from('itineraries')
          .select(`
            *,
            itinerary_items (*)
          `)
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          return data.map((it: any) => {
            // Group items by day_number
            const daysMap: Record<number, any[]> = {};
            (it.itinerary_items || []).forEach((item: any) => {
              if (!daysMap[item.day_number]) daysMap[item.day_number] = [];
              daysMap[item.day_number].push({
                id: item.id,
                time: item.activity_time,
                location: item.location,
                title: item.title,
                description: item.description,
                duration: item.duration,
                cost: item.estimated_cost,
                category: item.category
              });
            });

            const days: ItineraryDay[] = Object.keys(daysMap).map((dNum) => ({
              dayNumber: Number(dNum),
              title: `Day ${dNum}: ${it.destination} Highlights`,
              theme: 'Exploration & Culture',
              activities: daysMap[Number(dNum)]
            }));

            return {
              id: it.id,
              title: it.title,
              destination: it.destination,
              country: it.country || '',
              duration: it.duration || `${days.length} Days`,
              daysCount: days.length,
              totalEstimatedCost: 45000,
              currency: '₹',
              overview: `Custom personalized itinerary for ${it.destination}`,
              highlights: ['Curated sightseeing', 'Private transfers', 'Local gastronomy'],
              days
            };
          });
        }
      } catch (err) {
        console.warn('Supabase getSavedItineraries error:', err);
      }
    }

    return getLocalData<ItineraryPlan[]>(STORAGE_KEYS.ITINERARIES, []);
  },

  // --------------------------------------------------------------------------
  // AI TRIP PLANNER GENERATOR
  // --------------------------------------------------------------------------
  async planTrip(prompt: string): Promise<import('../types').AiTripPlanResponse> {
    try {
      const response = await fetch('/api/ai/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      if (response.ok) {
        const plan = await response.json();
        return plan;
      }
    } catch (e) {
      console.log('AI Endpoint direct call fallback, using client generator:', e);
    }

    // Extract destination and days from prompt or use intelligent defaults
    const destMatch = prompt.match(/in\s+([A-Za-z\s]+)|for\s+([A-Za-z\s]+)|to\s+([A-Za-z\s]+)/i);
    const destination = (destMatch ? (destMatch[1] || destMatch[2] || destMatch[3]).trim().split(' ')[0] : 'Dubai') || 'Dubai';
    const daysMatch = prompt.match(/(\d+)\s*[- ]*days?/i);
    const daysCount = daysMatch ? parseInt(daysMatch[1], 10) : 5;

    const daysList: ItineraryDay[] = [];
    const activitiesSample = [
      {
        id: 'act-1',
        time: '09:00 AM',
        location: `${destination} Landmark Quarter`,
        title: 'Morning Historic Architectural & Cultural Tour',
        description: `Explore the iconic architectural gems and vibrant old markets of ${destination} with priority skip-the-line admissions.`,
        duration: '2.5 Hours',
        cost: 'Included in package',
        category: 'sightseeing' as const
      },
      {
        id: 'act-2',
        time: '01:00 PM',
        location: `${destination} Gourmet Waterfront`,
        title: 'Authentic Local Gastronomy & Chef Lunch Tasting',
        description: 'Savor regional specialties, fresh coastal delicacies, and artisan desserts at top-rated local eateries.',
        duration: '1.5 Hours',
        cost: '₹1,800',
        category: 'food' as const
      },
      {
        id: 'act-3',
        time: '04:30 PM',
        location: `${destination} Panoramic Heights`,
        title: 'Sunset Viewpoint & Golden Hour Photography Walk',
        description: 'Witness the city and coastal horizons illuminate in vibrant dusk tones with guided vantage points.',
        duration: '2 Hours',
        cost: 'Free',
        category: 'adventure' as const
      },
      {
        id: 'act-4',
        time: '07:30 PM',
        location: 'Moonlit Promenade',
        title: 'Evening Waterside Stroll & Michelin-Listed Dinner',
        description: 'End the day with world-class fine dining, atmospheric music, and waterfront relaxation.',
        duration: '2 Hours',
        cost: '₹2,500',
        category: 'relaxation' as const
      }
    ];

    for (let i = 1; i <= daysCount; i++) {
      daysList.push({
        dayNumber: i,
        title: `Day ${i}: ${destination} ${i === 1 ? 'Arrival & Key Sights' : i === daysCount ? 'Grand Finale & Souvenirs' : 'Hidden Wonders & Exploration'}`,
        theme: i === 1 ? 'Arrival & City Intro' : i === 2 ? 'Heritage & Food Trail' : 'Coastline & Adventure',
        activities: activitiesSample.map((a, idx) => ({
          ...a,
          id: `gen-${i}-${idx}`
        }))
      });
    }

    return {
      title: `${daysCount}-Day Curated ${destination} Signature Experience`,
      destination,
      country: destination === 'Dubai' ? 'United Arab Emirates' : 'International',
      duration: `${daysCount} Days / ${daysCount - 1} Nights`,
      estimatedBudget: `₹${(daysCount * 12500).toLocaleString()}`,
      travelers: '2 Adults',
      summary: `A personalized ${daysCount}-day luxury & adventure itinerary for ${destination} combining top sights, local flavors, and flexible leisure time.`,
      recommendedFlight: {
        airline: 'Emirates / Air India',
        route: `Delhi (DEL) ⇄ ${destination} (DXB)`,
        estPrice: '₹28,500'
      },
      recommendedHotel: {
        name: `${destination} Grand Bay Resort & Spa`,
        stars: 5,
        estPricePerNight: '₹14,200',
        location: 'Waterfront Boulevard'
      },
      itinerary: daysList,
      travelTips: [
        'Pre-book landmark fast-track tickets to avoid waiting queues during afternoon peaks',
        'Carry light linen apparel for outdoor walks and warm layers for indoor air-conditioned venues',
        'Use contactless transit passes or ride-hailing apps for seamless intra-city movement'
      ],
      budgetBreakdown: {
        flights: '₹28,500',
        hotels: `₹${(daysCount * 7500).toLocaleString()}`,
        activities: `₹${(daysCount * 2500).toLocaleString()}`,
        food: `₹${(daysCount * 1800).toLocaleString()}`,
        misc: '₹5,000'
      }
    };
  },

  async generateAiTripPlan(promptParams: {
    destination: string;
    days: number;
    travelType: string;
    budget: string;
    interests: string[];
    travelers: number;
  }): Promise<ItineraryPlan> {
    try {
      const response = await fetch('/api/ai/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(promptParams)
      });

      if (response.ok) {
        const plan = await response.json();
        return plan;
      }
    } catch (e) {
      console.log('AI Endpoint direct call fallback, using client generator:', e);
    }

    // Client-side instant generator for immediate response if offline or backend route is initializing
    const daysList: ItineraryDay[] = [];
    const activitiesSample = [
      {
        id: 'act-1',
        time: '09:00 AM',
        location: `${promptParams.destination} City Center`,
        title: 'Morning Architectural Landmark Discovery',
        description: `Explore the iconic architectural treasures and historic quarters of ${promptParams.destination} with priority skip-the-line access.`,
        duration: '2.5 Hours',
        cost: 'Included',
        category: 'sightseeing' as const
      },
      {
        id: 'act-2',
        time: '01:00 PM',
        location: 'Old Town Gastronomy Walk',
        title: 'Authentic Local Tasting & Lunch Experience',
        description: 'Sample chef-recommended regional delicacies and fresh specialty beverages at renowned artisan stalls.',
        duration: '1.5 Hours',
        cost: '₹1,500',
        category: 'food' as const
      },
      {
        id: 'act-3',
        time: '04:30 PM',
        location: `${promptParams.destination} Scenic Viewpoint`,
        title: 'Sunset Panorama & Golden Hour Photography',
        description: 'Catch breathtaking panoramic views as the evening colors illuminate the city landmarks and waterfront.',
        duration: '2 Hours',
        cost: 'Free',
        category: 'adventure' as const
      },
      {
        id: 'act-4',
        time: '07:30 PM',
        location: 'Riverside Promenade',
        title: 'Evening Cultural Stroll & Fine Dining',
        description: 'Unwind along illuminated pathways with live acoustic performances and an exquisite dinner.',
        duration: '2 Hours',
        cost: '₹2,200',
        category: 'relaxation' as const
      }
    ];

    for (let i = 1; i <= promptParams.days; i++) {
      daysList.push({
        dayNumber: i,
        title: `Day ${i}: ${promptParams.destination} ${i === 1 ? 'Arrival & Key Sights' : i === promptParams.days ? 'Farewell Gems & Souvenirs' : 'Hidden Wonders & Exploration'}`,
        theme: i === 1 ? 'Arrival & City Introduction' : i === 2 ? 'Cultural Heritage & Cuisine' : 'Panoramic Adventures',
        activities: activitiesSample.map((a, idx) => ({
          ...a,
          id: `gen-${i}-${idx}`
        }))
      });
    }

    const estimatedPerDay = promptParams.budget === 'luxury' ? 18000 : promptParams.budget === 'budget' ? 4500 : 9500;

    return {
      id: `ai-plan-${Date.now()}`,
      title: `${promptParams.days}-Day Signature ${promptParams.destination} ${promptParams.travelType === 'luxury' ? 'VIP Escape' : 'Adventure'}`,
      destination: promptParams.destination,
      country: '',
      duration: `${promptParams.days} Days / ${promptParams.days - 1} Nights`,
      daysCount: promptParams.days,
      totalEstimatedCost: estimatedPerDay * promptParams.days * promptParams.travelers,
      currency: '₹',
      overview: `A customized ${promptParams.days}-day itinerary for ${promptParams.travelers} traveler(s) designed around ${promptParams.interests.join(', ') || 'top landmarks'} with a ${promptParams.budget} budget.`,
      highlights: [
        `Curated daily plan for ${promptParams.destination}`,
        `Optimized for ${promptParams.interests.slice(0, 3).join(', ') || 'Scenic & Cultural sights'}`,
        `Includes transfers, landmark admissions, and culinary stops`
      ],
      days: daysList
    };
  },

  // --------------------------------------------------------------------------
  // AI TRAVEL ASSISTANT CHATBOT
  // --------------------------------------------------------------------------
  async sendChatMessage(
    message: string,
    history: Array<{ sender: 'user' | 'assistant'; text: string }> = [],
    context?: {
      userName?: string;
      upcomingTrips?: TripBooking[];
      preferences?: string[];
    }
  ): Promise<string> {
    try {
      const formattedHistory = history.map((h) => ({
        role: h.sender === 'user' ? 'user' : 'model',
        text: h.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: formattedHistory,
          context
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.reply) {
          return data.reply;
        }
      }
    } catch (err) {
      console.warn('API chat route fetch error, falling back to local assistant generator:', err);
    }

    // Client-side fallback if server is unreachable
    const q = message.toLowerCase().trim();
    if (q.includes('next trip') || q.includes('my trip') || q.includes('booking')) {
      if (context?.upcomingTrips && context.upcomingTrips.length > 0) {
        const t = context.upcomingTrips[0];
        return `Hello ${context.userName || 'Traveler'}! Your next trip is **${t.tripName || t.destination}** (Booking Ref: \`${t.bookingRef}\`), scheduled from **${t.travelDates || t.startDate}**. Would you like me to recommend top activities, local food, or packing tips for ${t.destination}?`;
      }
      return `Hello ${context?.userName || 'Traveler'}! You don't have any upcoming trips booked yet. Would you like me to suggest some amazing weekend or holiday destinations?`;
    }

    if (q.includes('bali')) {
      return `Absolutely! I can help you plan that. Here’s a practical 5-day Bali plan with a budget-friendly hotel, activities, food, and estimated costs:

### **🌴 5-Day Bali Budget Experience (2 People)**

**Day 1: Arrival & Ubud Tranquility**
- Land at Ngurah Rai Airport (DPS) and take a private Grab/taxi to Ubud.
- Check into a boutique eco-resort (e.g., *Ubud Green Garden Villa*).
- Evening walk through Ubud Traditional Art Market and enjoy authentic dinner.

**Day 2: Sacred Terraces & Waterfalls**
- Morning visit to **Tegallalang Rice Terraces** & jungle swing.
- Swim at Tegenungan Waterfall.
- 60-minute traditional Balinese massage (₹900/person).

**Day 3: Volcano Sunrise & Hot Springs**
- Early morning 4x4 Mount Batur sunrise jeep excursion with hot coffee.
- Soak in Toya Devasya geothermal hot springs.
- Lunch overlooking Lake Batur and explore coffee plantations.

**Day 4: Cliffside Temples & Beaches**
- Transfer to Seminyak / Uluwatu coast.
- Afternoon at Padang Padang Beach.
- Sunset at **Uluwatu Cliff Temple** followed by the Kecak Fire Dance.
- Fresh seafood dinner at Jimbaran Bay (₹1,400 for 2).

**Day 5: Souvenirs & Departure**
- Cafe breakfast in Seminyak, pick up Balinese Luwak coffee and handicrafts.
- Transfer to DPS airport for your return flight.

---
### **💰 Estimated Budget Breakdown (For 2 Pax)**
- **Stay:** 4 Nights at villa (~₹16,000)
- **Food & Dining:** Local Warungs & cafes (~₹10,000)
- **Activities & Admissions:** Rice terraces & Kecak show (~₹6,500)
- **Local Transport:** Scooter / Grab (~₹5,000)
- **Estimated In-Destination Total:** **~₹37,500** (well within ₹60,000 with flights).

💡 **Travel Tip:** Download the *Grab* app for instant rides and keep light cotton clothes handy!`;
    }

    if (q.includes('plan a trip') || q.includes('create itinerary')) {
      return `I would love to help you plan an unforgettable trip! ✈️\n\nPlease let me know:\n1. **Destination:** (e.g., Bali, Dubai, Switzerland, Japan, Maldives)\n2. **Duration:** (e.g., 4 days, 7 days)\n3. **Travelers:** (Solo, Couple, Family, Friends)\n4. **Budget style:** (Budget-friendly, Moderate, Luxury)\n\nOr simply type your idea: *"Plan a 5-day romantic getaway to Switzerland under ₹1,50,000"*!`;
    }

    if (q.includes('suggest destination') || q.includes('where to go')) {
      return `Here are top recommendations tailored for different styles:\n\n- 🌴 **Tropical & Serene:** Bali, Maldives, Da Nang (Vietnam)\n- 🏔️ **Scenic & Majestic:** Swiss Alps, Kashmir, New Zealand\n- 🏙️ **Modern Luxury & Shopping:** Dubai, Tokyo, Singapore\n- 🏛️ **Culture & Heritage:** Rome, Kyoto, Jaipur\n\nWhich destination style sparks your interest?`;
    }

    if (q.includes('budget')) {
      return `Here are top high-value destinations for budget travelers:\n\n1. **Vietnam:** 5-star stays and world-class street food for ₹35,000–₹45,000.\n2. **Bali:** Private villas and scenic nature from ₹40,000–₹50,000.\n3. **Goa:** Relaxed coastal beaches and seafood under ₹20,000.\n4. **Dubai:** Off-season package deals from ₹45,000.\n\nTell me your budget limit and I'll create a customized breakdown!`;
    }

    return `I can help you with personalized itineraries, budget breakdowns, flight & hotel recommendations, and travel advice. What destination are you considering for your next adventure?`;
  }
};
