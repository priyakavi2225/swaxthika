-- ============================================================================
-- SWAXTHIKA TRAVEL - FULL SUPABASE AUTH & DATABASE SCHEMA (IDEMPOTENT & BULLETPROOF)
-- Execute this SQL script in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/_/sql/new
-- ============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. USER PROFILES TABLE (Linked directly to Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  saved_passengers JSONB DEFAULT '[]'::jsonb,
  wishlist_trip_ids TEXT[] DEFAULT '{}'::text[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ensure all columns exist on user_profiles if table was previously created
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS full_name TEXT;
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'customer';
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS saved_passengers JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS wishlist_trip_ids TEXT[] DEFAULT '{}'::text[];

-- 3. AUTOMATIC TRIGGER TO SYNC SUPABASE AUTH USERS WITH PUBLIC.USER_PROFILES
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, phone, role, saved_passengers)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(COALESCE(NEW.email, ''), '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'customer'),
    COALESCE((NEW.raw_user_meta_data->'saved_passengers')::jsonb, '[]'::jsonb)
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = COALESCE(EXCLUDED.full_name, public.user_profiles.full_name),
    phone = COALESCE(EXCLUDED.phone, public.user_profiles.phone),
    updated_at = now();
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  -- Safeguard: ensure trigger exception never blocks auth.users user creation
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Bind trigger to auth.users table
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. TEMPLES TABLE
CREATE TABLE IF NOT EXISTS public.temples (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'Tamil Nadu',
  banner_image TEXT,
  gopuram_height TEXT,
  history TEXT,
  significance TEXT,
  dress_code TEXT,
  rating NUMERIC(2,1) DEFAULT 4.8,
  nearby_attractions TEXT[] DEFAULT '{}'::text[],
  festivals JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. TRIPS TABLE
CREATE TABLE IF NOT EXISTS public.trips (
  id TEXT PRIMARY KEY,
  temple_id TEXT REFERENCES public.temples(id) ON DELETE SET NULL,
  temple_name TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  category TEXT DEFAULT 'Popular Day Trip',
  image TEXT,
  gallery TEXT[] DEFAULT '{}'::text[],
  price_per_seat NUMERIC(10,2) NOT NULL,
  departure_time TEXT,
  return_time TEXT,
  pickup_points TEXT[] DEFAULT '{}'::text[],
  drop_points TEXT[] DEFAULT '{}'::text[],
  vehicle_type TEXT DEFAULT 'Luxury AC Sleeper Coach',
  capacity INTEGER DEFAULT 30,
  available_seats INTEGER DEFAULT 30,
  crowd_level TEXT DEFAULT 'Low' CHECK (crowd_level IN ('Low', 'Medium', 'High')),
  description TEXT,
  darshan_closing_time TEXT,
  features TEXT[] DEFAULT '{}'::text[],
  rating NUMERIC(2,1) DEFAULT 5.0,
  review_count INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. POOJA SETS TABLE
CREATE TABLE IF NOT EXISTS public.pooja_sets (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  image TEXT,
  price NUMERIC(10,2) NOT NULL,
  category TEXT,
  description TEXT,
  included_items TEXT[] DEFAULT '{}'::text[],
  popular BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. BOOKINGS TABLE (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.bookings (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  trip_id TEXT REFERENCES public.trips(id) ON DELETE SET NULL,
  temple_name TEXT NOT NULL,
  city TEXT NOT NULL,
  travel_date TEXT NOT NULL,
  pickup_point TEXT NOT NULL,
  passengers JSONB NOT NULL DEFAULT '[]'::jsonb,
  selected_pooja_sets JSONB DEFAULT '[]'::jsonb,
  seat_numbers TEXT[] DEFAULT '{}'::text[],
  pricing JSONB NOT NULL,
  payment_status TEXT DEFAULT 'Paid' CHECK (payment_status IN ('Paid', 'Pending', 'Failed', 'Refunded')),
  payment_method TEXT DEFAULT 'UPI',
  booking_date TEXT NOT NULL,
  qr_code TEXT,
  status TEXT DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Completed', 'Cancelled')),
  bus_number TEXT,
  driver_name TEXT,
  driver_phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- CRITICAL FIX: Ensure user_id column is present if public.bookings already existed previously
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS trip_id TEXT REFERENCES public.trips(id) ON DELETE SET NULL;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS passengers JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS selected_pooja_sets JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS seat_numbers TEXT[] DEFAULT '{}'::text[];

-- ============================================================================
-- 8. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.temples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pooja_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- POLICIES: user_profiles
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can view own profile" ON public.user_profiles;
CREATE POLICY "Users can view own profile" ON public.user_profiles
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.user_profiles;
CREATE POLICY "Users can update own profile" ON public.user_profiles
  FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Allow profile creation during signup" ON public.user_profiles;
CREATE POLICY "Allow profile creation during signup" ON public.user_profiles
  FOR INSERT WITH CHECK (true);

-- ----------------------------------------------------------------------------
-- POLICIES: temples, trips & pooja_sets (Public Read Access)
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public read temples" ON public.temples;
CREATE POLICY "Public read temples" ON public.temples FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read trips" ON public.trips;
CREATE POLICY "Public read trips" ON public.trips FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read pooja_sets" ON public.pooja_sets;
CREATE POLICY "Public read pooja_sets" ON public.pooja_sets FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow trips update" ON public.trips;
CREATE POLICY "Allow trips update" ON public.trips FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow pooja_sets update" ON public.pooja_sets;
CREATE POLICY "Allow pooja_sets update" ON public.pooja_sets FOR ALL USING (true);

-- ----------------------------------------------------------------------------
-- POLICIES: bookings
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can insert bookings" ON public.bookings;
CREATE POLICY "Users can insert bookings" ON public.bookings FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Users can select own bookings" ON public.bookings;
CREATE POLICY "Users can select own bookings" ON public.bookings
  FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

DROP POLICY IF EXISTS "Users can update own bookings" ON public.bookings;
CREATE POLICY "Users can update own bookings" ON public.bookings
  FOR UPDATE USING (auth.uid() = user_id OR user_id IS NULL);

-- ============================================================================
-- 9. PERFORMANCE INDEXES
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON public.bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_trip_id ON public.bookings(trip_id);
CREATE INDEX IF NOT EXISTS idx_trips_crowd_level ON public.trips(crowd_level);
