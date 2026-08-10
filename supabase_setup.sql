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
  ON CONFLICT (email) DO UPDATE SET
    id = EXCLUDED.id,
    full_name = COALESCE(EXCLUDED.full_name, public.user_profiles.full_name),
    phone = COALESCE(EXCLUDED.phone, public.user_profiles.phone),
    updated_at = now();
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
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

-- 5. TRIPS TABLE (Max 25 Passengers Capacity per Bus)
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
  vehicle_type TEXT DEFAULT 'Luxury AC Volvo Coach',
  capacity INTEGER DEFAULT 25,
  available_seats INTEGER DEFAULT 25,
  crowd_level TEXT DEFAULT 'Low' CHECK (crowd_level IN ('Low', 'Medium', 'High')),
  description TEXT,
  darshan_closing_time TEXT,
  features TEXT[] DEFAULT '{}'::text[],
  rating NUMERIC(2,1) DEFAULT 5.0,
  review_count INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enforce max 25 capacity default
ALTER TABLE public.trips ALTER COLUMN capacity SET DEFAULT 25;
UPDATE public.trips SET capacity = 25 WHERE capacity IS NULL OR capacity > 25;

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

-- ============================================================================
-- 8. POSTGRESQL TRIGGER FOR BUS SEAT CAPACITY LIMIT (MAX 25 PASSENGERS)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.check_bus_capacity_and_update_seats()
RETURNS TRIGGER AS $$
DECLARE
  v_trip_id TEXT;
  v_total_booked INTEGER;
  v_new_passengers_count INTEGER := 0;
  v_max_capacity INTEGER := 25;
BEGIN
  v_trip_id := NEW.trip_id;
  
  IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
    v_new_passengers_count := COALESCE(jsonb_array_length(NEW.passengers), 1);
  END IF;

  -- Calculate total already booked passengers for this trip (excluding current booking if updating)
  SELECT COALESCE(SUM(jsonb_array_length(passengers)), 0)
  INTO v_total_booked
  FROM public.bookings
  WHERE trip_id = v_trip_id 
    AND status != 'Cancelled'
    AND (TG_OP = 'INSERT' OR id != NEW.id);

  -- Check if total passengers exceed maximum bus capacity of 25
  IF (v_total_booked + v_new_passengers_count) > v_max_capacity THEN
    RAISE EXCEPTION 'Bus capacity limit exceeded! You are trying to book % seat(s), but only % balance seats are available in this bus (Max capacity: 25).', 
      v_new_passengers_count, GREATEST(0, v_max_capacity - v_total_booked);
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Bind validation trigger to BEFORE INSERT OR UPDATE on bookings
DROP TRIGGER IF EXISTS trg_check_bus_capacity ON public.bookings;
CREATE TRIGGER trg_check_bus_capacity
  BEFORE INSERT OR UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.check_bus_capacity_and_update_seats();

-- Trigger to automatically recalculate and update available_seats on trips table
CREATE OR REPLACE FUNCTION public.update_trip_available_seats()
RETURNS TRIGGER AS $$
DECLARE
  v_target_trip_id TEXT;
  v_total_booked INTEGER;
BEGIN
  v_target_trip_id := COALESCE(NEW.trip_id, OLD.trip_id);

  IF v_target_trip_id IS NOT NULL THEN
    SELECT COALESCE(SUM(jsonb_array_length(passengers)), 0)
    INTO v_total_booked
    FROM public.bookings
    WHERE trip_id = v_target_trip_id AND status != 'Cancelled';

    UPDATE public.trips
    SET available_seats = GREATEST(0, 25 - v_total_booked)
    WHERE id = v_target_trip_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_update_trip_seats ON public.bookings;
CREATE TRIGGER trg_update_trip_seats
  AFTER INSERT OR UPDATE OR DELETE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.update_trip_available_seats();

-- ============================================================================
-- 9. ONE-TIME SYNC ALL USERS
-- ============================================================================
UPDATE public.user_profiles up
SET id = au.id,
    full_name = COALESCE(up.full_name, au.raw_user_meta_data->>'full_name', au.raw_user_meta_data->>'name', split_part(au.email, '@', 1))
FROM auth.users au
WHERE up.email = au.email;

INSERT INTO public.user_profiles (id, email, full_name, role, saved_passengers)
SELECT 
  au.id, 
  au.email, 
  COALESCE(au.raw_user_meta_data->>'full_name', au.raw_user_meta_data->>'name', split_part(au.email, '@', 1)),
  'customer',
  '[]'::jsonb
FROM auth.users au
WHERE NOT EXISTS (
  SELECT 1 FROM public.user_profiles up WHERE up.email = au.email OR up.id = au.id
);
