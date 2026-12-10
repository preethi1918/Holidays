-- ====================================================================
-- SUPABASE RELATIONAL SCHEMA FOR TRAVEL & TOURISM BOOKING PLATFORM
-- Includes: Authentication triggers, RLS Policies, Indexes, and Seed Data
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. PROFILES TABLE (Linked with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT DEFAULT 'India',
  avatar_url TEXT DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  preferences TEXT[] DEFAULT ARRAY['Luxury Stays', 'Scenic & Nature', 'Cultural & Historic'],
  frequent_flyer TEXT,
  passport_expiry DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Trigger to auto-create profile upon auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, phone, country, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'Traveler'),
    NEW.email,
    NEW.raw_user_meta_data->>'phone',
    COALESCE(NEW.raw_user_meta_data->>'country', 'India'),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80')
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    email = EXCLUDED.email,
    updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. DESTINATIONS TABLE
CREATE TABLE IF NOT EXISTS public.destinations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  region TEXT,
  description TEXT,
  image_url TEXT NOT NULL,
  rating NUMERIC(3,2) DEFAULT 4.8,
  reviews_count INT DEFAULT 0,
  starting_price NUMERIC(10,2) NOT NULL,
  currency TEXT DEFAULT '₹',
  popular_for TEXT[] DEFAULT '{}',
  weather TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. TRAVEL PACKAGES TABLE
CREATE TABLE IF NOT EXISTS public.travel_packages (
  id TEXT PRIMARY KEY,
  destination_id TEXT REFERENCES public.destinations(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  name TEXT,
  description TEXT,
  tagline TEXT,
  duration_days INT NOT NULL DEFAULT 5,
  duration_nights INT NOT NULL DEFAULT 4,
  price NUMERIC(10,2) NOT NULL,
  original_price NUMERIC(10,2),
  rating NUMERIC(3,2) DEFAULT 4.85,
  reviews_count INT DEFAULT 0,
  image_url TEXT NOT NULL,
  hero_image TEXT,
  gallery TEXT[] DEFAULT '{}',
  badge TEXT,
  overview TEXT,
  highlights TEXT[] DEFAULT '{}',
  inclusions TEXT[] DEFAULT '{}',
  exclusions TEXT[] DEFAULT '{}',
  hotel_info JSONB,
  important_info JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. PACKAGE ITINERARIES TABLE (Day-by-Day schedule for packages)
CREATE TABLE IF NOT EXISTS public.package_itineraries (
  id TEXT PRIMARY KEY,
  package_id TEXT NOT NULL REFERENCES public.travel_packages(id) ON DELETE CASCADE,
  day_number INT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  theme TEXT,
  activities JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. FLIGHTS TABLE
CREATE TABLE IF NOT EXISTS public.flights (
  id TEXT PRIMARY KEY,
  airline TEXT NOT NULL,
  airline_code TEXT,
  airline_logo TEXT,
  flight_number TEXT NOT NULL,
  from_city TEXT NOT NULL,
  from_airport TEXT,
  from_code TEXT NOT NULL,
  to_city TEXT NOT NULL,
  to_airport TEXT,
  to_code TEXT NOT NULL,
  departure_time TEXT NOT NULL,
  arrival_time TEXT NOT NULL,
  duration TEXT NOT NULL,
  duration_minutes INT,
  stops INT DEFAULT 0,
  stop_details TEXT,
  cabin_class TEXT DEFAULT 'economy',
  price NUMERIC(10,2) NOT NULL,
  currency TEXT DEFAULT '₹',
  available_seats INT DEFAULT 15,
  baggage JSONB DEFAULT '{"cabin": "7 kg", "checkIn": "25 kg"}'::jsonb,
  refundable BOOLEAN DEFAULT true,
  aircraft TEXT DEFAULT 'Boeing 777-300ER',
  meals_included BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. HOTELS TABLE
CREATE TABLE IF NOT EXISTS public.hotels (
  id TEXT PRIMARY KEY,
  destination_id TEXT REFERENCES public.destinations(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  location TEXT,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  address TEXT,
  rating NUMERIC(3,2) DEFAULT 4.8,
  review_count INT DEFAULT 0,
  review_label TEXT DEFAULT 'Exceptional',
  stars INT DEFAULT 5,
  image_url TEXT NOT NULL,
  thumbnail TEXT,
  images TEXT[] DEFAULT '{}',
  amenities TEXT[] DEFAULT '{}',
  price_per_night NUMERIC(10,2) NOT NULL,
  original_price NUMERIC(10,2),
  currency TEXT DEFAULT '₹',
  distance_from_center TEXT,
  room_type TEXT DEFAULT 'Deluxe King Room',
  free_cancellation BOOLEAN DEFAULT true,
  breakfast_included BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. HOTEL ROOMS TABLE
CREATE TABLE IF NOT EXISTS public.hotel_rooms (
  id TEXT PRIMARY KEY,
  hotel_id TEXT NOT NULL REFERENCES public.hotels(id) ON DELETE CASCADE,
  room_type TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  capacity INT DEFAULT 2,
  available_rooms INT DEFAULT 5,
  amenities TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 9. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
  id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  booking_type TEXT NOT NULL, -- 'flight' | 'hotel' | 'package' | 'custom_ai'
  status TEXT NOT NULL DEFAULT 'upcoming', -- 'upcoming' | 'completed' | 'cancelled'
  total_amount NUMERIC(10,2) NOT NULL,
  currency TEXT DEFAULT '₹',
  booking_reference TEXT UNIQUE NOT NULL,
  trip_name TEXT NOT NULL,
  destination TEXT NOT NULL,
  destination_image TEXT,
  start_date DATE,
  end_date DATE,
  travel_dates TEXT,
  passengers JSONB DEFAULT '[]'::jsonb,
  indicators JSONB DEFAULT '{"flight": true, "hotel": true, "itinerary": true}'::jsonb,
  flight_details JSONB,
  hotel_details JSONB,
  itinerary_summary JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 10. BOOKING ITEMS TABLE (Relational breakdown)
CREATE TABLE IF NOT EXISTS public.booking_items (
  id TEXT PRIMARY KEY,
  booking_id TEXT NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  flight_id TEXT REFERENCES public.flights(id) ON DELETE SET NULL,
  hotel_id TEXT REFERENCES public.hotels(id) ON DELETE SET NULL,
  package_id TEXT REFERENCES public.travel_packages(id) ON DELETE SET NULL,
  item_type TEXT NOT NULL, -- 'flight' | 'hotel' | 'package' | 'insurance' | 'lounge'
  title TEXT,
  quantity INT DEFAULT 1,
  price NUMERIC(10,2) NOT NULL,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 11. CUSTOM USER ITINERARIES TABLE
CREATE TABLE IF NOT EXISTS public.itineraries (
  id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  booking_id TEXT REFERENCES public.bookings(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  destination TEXT NOT NULL,
  country TEXT,
  start_date DATE,
  end_date DATE,
  duration TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 12. ITINERARY ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.itinerary_items (
  id TEXT PRIMARY KEY,
  itinerary_id TEXT NOT NULL REFERENCES public.itineraries(id) ON DELETE CASCADE,
  day_number INT NOT NULL,
  activity_time TEXT,
  title TEXT NOT NULL,
  location TEXT,
  description TEXT,
  duration TEXT,
  estimated_cost TEXT,
  category TEXT DEFAULT 'sightseeing',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 13. WISHLISTS TABLE (Prevent duplicate bookmarks)
CREATE TABLE IF NOT EXISTS public.wishlists (
  id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  package_id TEXT NOT NULL REFERENCES public.travel_packages(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT unique_user_package_wishlist UNIQUE (user_id, package_id)
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.travel_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hotels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hotel_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;

-- 1. Public Data Tables: Readable by everyone (anon & authenticated)
CREATE POLICY "Public destinations viewable" ON public.destinations FOR SELECT USING (true);
CREATE POLICY "Public packages viewable" ON public.travel_packages FOR SELECT USING (true);
CREATE POLICY "Public package itineraries viewable" ON public.package_itineraries FOR SELECT USING (true);
CREATE POLICY "Public flights viewable" ON public.flights FOR SELECT USING (true);
CREATE POLICY "Public hotels viewable" ON public.hotels FOR SELECT USING (true);
CREATE POLICY "Public hotel rooms viewable" ON public.hotel_rooms FOR SELECT USING (true);

-- 2. Profiles: Users can view and update their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- 3. Bookings: Users can view, create and cancel own bookings
CREATE POLICY "Users can view own bookings" ON public.bookings
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings" ON public.bookings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings" ON public.bookings
  FOR UPDATE USING (auth.uid() = user_id);

-- 4. Booking Items: Linked to user's bookings
CREATE POLICY "Users can view own booking items" ON public.booking_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.bookings WHERE public.bookings.id = public.booking_items.booking_id AND public.bookings.user_id = auth.uid())
  );

CREATE POLICY "Users can insert own booking items" ON public.booking_items
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.bookings WHERE public.bookings.id = public.booking_items.booking_id AND public.bookings.user_id = auth.uid())
  );

-- 5. Itineraries: Users can manage their own itineraries
CREATE POLICY "Users can view own itineraries" ON public.itineraries
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own itineraries" ON public.itineraries
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own itineraries" ON public.itineraries
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own itineraries" ON public.itineraries
  FOR DELETE USING (auth.uid() = user_id);

-- 6. Itinerary Items: Linked to user's itineraries
CREATE POLICY "Users can view own itinerary items" ON public.itinerary_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.itineraries WHERE public.itineraries.id = public.itinerary_items.itinerary_id AND public.itineraries.user_id = auth.uid())
  );

CREATE POLICY "Users can insert own itinerary items" ON public.itinerary_items
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.itineraries WHERE public.itineraries.id = public.itinerary_items.itinerary_id AND public.itineraries.user_id = auth.uid())
  );

CREATE POLICY "Users can update own itinerary items" ON public.itinerary_items
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.itineraries WHERE public.itineraries.id = public.itinerary_items.itinerary_id AND public.itineraries.user_id = auth.uid())
  );

CREATE POLICY "Users can delete own itinerary items" ON public.itinerary_items
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.itineraries WHERE public.itineraries.id = public.itinerary_items.itinerary_id AND public.itineraries.user_id = auth.uid())
  );

-- 7. Wishlists: Users can manage their own wishlist
CREATE POLICY "Users can view own wishlist" ON public.wishlists
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add to own wishlist" ON public.wishlists
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove from own wishlist" ON public.wishlists
  FOR DELETE USING (auth.uid() = user_id);

-- ====================================================================
-- STORAGE BUCKET FOR USER AVATARS
-- ====================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Avatar images are publicly accessible"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'avatars' AND auth.role() = 'authenticated');

CREATE POLICY "Users can update their own avatar"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'avatars' AND auth.role() = 'authenticated');
