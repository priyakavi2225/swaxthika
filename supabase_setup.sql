-- ====================================================================
-- SWAXTHIKA TRAVEL - SUPABASE DATABASE SETUP SCRIPT (UPDATED MULTI-TEMPLE CIRCUIT PACKAGES)
-- ====================================================================
-- Instructions: Copy and run this entire script in the Supabase SQL Editor.
-- This script sets up tables, constraints, RLS policies, seat capacity triggers,
-- and inserts multi-temple circuit package seed data.

-- Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------------------------------
-- 1. TRIPS TABLE (Multi-Temple Circuit Packages)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.trips (
    id TEXT PRIMARY KEY,
    temple_name TEXT NOT NULL,
    temples_covered TEXT[] DEFAULT '{}'::text[],
    city TEXT NOT NULL,
    state TEXT DEFAULT 'Tamil Nadu',
    category TEXT DEFAULT 'Popular Day Trip',
    image TEXT,
    gallery TEXT[] DEFAULT '{}'::text[],
    price_per_seat NUMERIC NOT NULL DEFAULT 1000,
    departure_time TEXT DEFAULT '05:30 AM',
    return_time TEXT DEFAULT '09:00 PM',
    pickup_points TEXT[] DEFAULT '{}'::text[],
    drop_points TEXT[] DEFAULT '{}'::text[],
    vehicle_type TEXT DEFAULT 'Volvo AC Deluxe Coach (Single Bus 25-Seat Max)',
    capacity INTEGER NOT NULL DEFAULT 25 CHECK (capacity <= 25), -- Strictly single bus max 25 seats constraint
    available_seats INTEGER NOT NULL DEFAULT 25 CHECK (available_seats >= 0 AND available_seats <= 25),
    crowd_level TEXT DEFAULT 'Low',
    description TEXT,
    darshan_closing_time TEXT DEFAULT '08:30 PM',
    features TEXT[] DEFAULT '{}'::text[],
    rating NUMERIC DEFAULT 5.0,
    review_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ensure all necessary columns exist if table was created in an earlier schema
ALTER TABLE public.trips ADD COLUMN IF NOT EXISTS temples_covered TEXT[] DEFAULT '{}'::text[];
ALTER TABLE public.trips ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE public.trips ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- --------------------------------------------------------------------
-- 2. POOJA SETS TABLE
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.pooja_sets (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    image TEXT,
    price NUMERIC NOT NULL DEFAULT 0,
    category TEXT DEFAULT 'Standard Archana',
    description TEXT,
    included_items TEXT[] DEFAULT '{}'::text[],
    popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.pooja_sets ADD COLUMN IF NOT EXISTS included_items TEXT[] DEFAULT '{}'::text[];
ALTER TABLE public.pooja_sets ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();

-- Remove any old rigid category check constraint on pooja_sets
ALTER TABLE public.pooja_sets DROP CONSTRAINT IF EXISTS pooja_sets_category_check;

-- --------------------------------------------------------------------
-- 3. USER PROFILES TABLE
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role TEXT DEFAULT 'customer',
    full_name TEXT,
    name TEXT,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    password TEXT,
    saved_passengers JSONB DEFAULT '[]'::jsonb,
    wishlist_trip_ids TEXT[] DEFAULT '{}'::text[],
    wishlist TEXT[] DEFAULT '{}'::text[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS saved_passengers JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS wishlist_trip_ids TEXT[] DEFAULT '{}'::text[];

-- --------------------------------------------------------------------
-- 4. BOOKINGS TABLE
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.bookings (
    id TEXT PRIMARY KEY,
    trip_id TEXT REFERENCES public.trips(id) ON DELETE SET NULL,
    temple_name TEXT NOT NULL,
    city TEXT,
    travel_date DATE NOT NULL,
    pickup_point TEXT NOT NULL,
    passengers JSONB NOT NULL DEFAULT '[]'::jsonb,
    selected_pooja_sets JSONB DEFAULT '[]'::jsonb,
    seat_numbers TEXT[] DEFAULT '{}'::text[],
    pricing JSONB NOT NULL,
    payment_status TEXT DEFAULT 'Paid',
    payment_method TEXT DEFAULT 'UPI',
    booking_date TIMESTAMPTZ DEFAULT NOW(),
    qr_code TEXT,
    status TEXT DEFAULT 'Upcoming',
    bus_number TEXT DEFAULT 'TN 01 AK 7788',
    driver_name TEXT DEFAULT 'Murugan',
    driver_phone TEXT DEFAULT '+91 94440 12345',
    bus_location JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- --------------------------------------------------------------------
-- 5. BOOKING PASSENGERS TABLE (Sequential Order Preservation)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.booking_passengers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id TEXT NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT,
    emergency_contact TEXT,
    aadhar_number TEXT,
    passenger_order INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ensure all necessary columns exist if table was created in an earlier schema
ALTER TABLE public.booking_passengers ADD COLUMN IF NOT EXISTS passenger_order INTEGER DEFAULT 1;
ALTER TABLE public.booking_passengers ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.booking_passengers ADD COLUMN IF NOT EXISTS emergency_contact TEXT;
ALTER TABLE public.booking_passengers ADD COLUMN IF NOT EXISTS aadhar_number TEXT;
ALTER TABLE public.booking_passengers ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();

-- --------------------------------------------------------------------
-- 6. ROW LEVEL SECURITY (RLS) POLICIES
-- --------------------------------------------------------------------
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pooja_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_passengers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Read Trips" ON public.trips;
DROP POLICY IF EXISTS "Public All Trips" ON public.trips;
DROP POLICY IF EXISTS "Public All Pooja" ON public.pooja_sets;
DROP POLICY IF EXISTS "Public All Profiles" ON public.user_profiles;
DROP POLICY IF EXISTS "Public All Bookings" ON public.bookings;
DROP POLICY IF EXISTS "Public All Passengers" ON public.booking_passengers;

CREATE POLICY "Public All Trips" ON public.trips FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public All Pooja" ON public.pooja_sets FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public All Profiles" ON public.user_profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public All Bookings" ON public.bookings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public All Passengers" ON public.booking_passengers FOR ALL USING (true) WITH CHECK (true);

-- --------------------------------------------------------------------
-- 7. SEAT CAPACITY & AUTOMATIC DEDUCTION TRIGGERS
-- --------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.fn_check_bus_capacity()
RETURNS TRIGGER AS $$
DECLARE
    current_trip_capacity INTEGER;
    current_available INTEGER;
    passengers_count INTEGER;
BEGIN
    passengers_count := jsonb_array_length(NEW.passengers);
    
    IF NEW.trip_id IS NOT NULL THEN
        SELECT capacity, available_seats INTO current_trip_capacity, current_available
        FROM public.trips WHERE id = NEW.trip_id;

        IF current_trip_capacity IS NOT NULL AND passengers_count > current_available THEN
            RAISE EXCEPTION 'Booking failed: Single Bus Coach seat limit reached! Requested %, but only % seats remain.',
                passengers_count, current_available;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_check_bus_capacity ON public.bookings;
CREATE TRIGGER trg_check_bus_capacity
    BEFORE INSERT ON public.bookings
    FOR EACH ROW
    EXECUTE FUNCTION public.fn_check_bus_capacity();

CREATE OR REPLACE FUNCTION public.fn_update_trip_seats()
RETURNS TRIGGER AS $$
DECLARE
    passengers_count INTEGER;
BEGIN
    passengers_count := jsonb_array_length(NEW.passengers);
    IF NEW.trip_id IS NOT NULL THEN
        UPDATE public.trips
        SET available_seats = GREATEST(0, available_seats - passengers_count)
        WHERE id = NEW.trip_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_update_trip_seats ON public.bookings;
CREATE TRIGGER trg_update_trip_seats
    AFTER INSERT ON public.bookings
    FOR EACH ROW
    EXECUTE FUNCTION public.fn_update_trip_seats();

-- --------------------------------------------------------------------
-- 8. SEED DATA - MULTI-TEMPLE CIRCUIT PACKAGES
-- --------------------------------------------------------------------
INSERT INTO public.trips (
    id, temple_name, temples_covered, city, state, category, image, price_per_seat,
    departure_time, return_time, pickup_points, drop_points, vehicle_type,
    capacity, available_seats, crowd_level, description, darshan_closing_time, features, rating, review_count
) VALUES
(
    'trip-auto-0',
    'Tirupati & Srikalahasti Sacred Circuit',
    ARRAY['Sri Venkateswara Swamy Temple', 'Srikalahasteeswara Temple', 'Sri Padmavathi Ammavari Temple'],
    'Tirupati',
    'Andhra Pradesh',
    'Divya Desam',
    './temples/1.jpg',
    1500,
    '05:00 AM',
    '09:00 PM',
    ARRAY['Central Station (05:00 AM)', 'Koyambedu Bus Terminus (05:30 AM)', 'Tambaram Sanatorium (06:00 AM)'],
    ARRAY['Tambaram', 'Koyambedu', 'Central Station'],
    'Volvo AC Deluxe Coach (Single Bus 25-Seat Max)',
    25,
    25,
    'Medium',
    'Complete 1-day sacred circuit covering Tirumala Venkateswara Temple, Srikalahasteeswara Rahu-Kethu shrine, and Padmavathi Ammavari Temple with VIP passes & pure veg prasad meal.',
    '08:30 PM',
    ARRAY['3 Shrines Covered', 'VIP Entry Queue', 'AC Transport', 'South Indian Pure Veg Meal'],
    4.9,
    538
),
(
    'trip-auto-1',
    'Madurai 3-Shrine Heritage Circuit',
    ARRAY['Meenakshi Amman Temple', 'Thiruparankundram Murugan Temple', 'Pazhamudhircholai Shrine'],
    'Madurai',
    'Tamil Nadu',
    'Murugan Arupadai',
    './temples/2.jpg',
    1650,
    '05:30 AM',
    '08:30 PM',
    ARRAY['Madurai Junction (05:30 AM)', 'Mattuthavani Bus Stand (06:00 AM)'],
    ARRAY['Mattuthavani', 'Madurai Junction'],
    'Volvo AC Seater (Single Bus 25-Seat Max)',
    25,
    25,
    'Low',
    'Auspicious Madurai circuit tour visiting the world-famous Meenakshi Sundareswarar Temple, Thiruparankundram Arupadai Veedu, and Solaimalai Pazhamudhircholai hill shrine.',
    '08:30 PM',
    ARRAY['3 Shrines Covered', 'Guided Temple History', 'Special Archana Kit'],
    4.8,
    197
),
(
    'trip-auto-2',
    'Rameshwaram & Dhanushkodi Island Yatra',
    ARRAY['Ramanathaswamy Temple', '22 Holy Theerthams', 'Dhanushkodi Ruins & Sangam', 'Pamban Bridge Viewpoint'],
    'Rameswaram',
    'Tamil Nadu',
    'Jyotirlinga',
    './temples/3.jpg',
    1800,
    '04:30 AM',
    '09:30 PM',
    ARRAY['Rameswaram Station (04:30 AM)', 'Agni Theertham Ghat (05:00 AM)'],
    ARRAY['Agni Theertham Ghat', 'Rameswaram Station'],
    'Volvo AC Coach (Single Bus 25-Seat Max)',
    25,
    25,
    'Medium',
    'Divine 1-day Rameshwaram Yatra featuring 22 Holy Wells bath, Jyotirlinga Darshan, Pamban bridge viewing, and Dhanushkodi Ram Setu point tour.',
    '08:30 PM',
    ARRAY['4 Shrines & Landmarks Covered', '22 Theertham Bath Guide', 'AC Transport'],
    4.9,
    186
),
(
    'trip-auto-5',
    'Kanchipuram 5-Shrine Divya Desam Circuit',
    ARRAY['Kamakshi Amman Temple', 'Varadharaja Perumal Temple', 'Ekambareswarar Temple', 'Kailasanathar Temple', 'Kumarakottam Murugan Shrine'],
    'Kanchipuram',
    'Tamil Nadu',
    'Divya Desam',
    './trip-shape-2.jpg',
    1450,
    '06:00 AM',
    '08:00 PM',
    ARRAY['Central Station (06:00 AM)', 'Koyambedu (06:30 AM)', 'Sriperumbudur (07:15 AM)'],
    ARRAY['Koyambedu', 'Central Station'],
    'Volvo AC Coach (Single Bus 25-Seat Max)',
    25,
    25,
    'Low',
    'Full 1-day Kanchipuram temple town tour visiting 5 holiest shrines: Kamakshi Amman Shakti Peeth, Varadharaja Perumal 40-year Athi Varadar shrine, Ekambareswarar Earth Lingam, 7th-century Kailasanathar sandstone marvel, and Kumarakottam Murugan temple.',
    '08:30 PM',
    ARRAY['5 Shrines Covered', 'Silk Weaver Visit', 'VIP Archana Entry'],
    4.9,
    220
)
ON CONFLICT (id) DO UPDATE SET
    temple_name = EXCLUDED.temple_name,
    temples_covered = EXCLUDED.temples_covered,
    price_per_seat = EXCLUDED.price_per_seat,
    description = EXCLUDED.description,
    features = EXCLUDED.features,
    capacity = 25;

-- --------------------------------------------------------------------
-- 9. SEED DATA - POOJA SETS
-- --------------------------------------------------------------------
INSERT INTO public.pooja_sets (id, title, image, price, category, description, included_items, popular)
VALUES
(
    'pooja-set-0',
    'Comprehensive Temple Archana Kit',
    './trip-shape-1.jpg',
    250,
    'Standard Archana',
    'Everything required for traditional temple Archana offering including fresh flowers, organic coconuts, pure camphor, and sacred thread.',
    ARRAY['Fresh Garland & Loose Flowers', '2 Organic Coconuts', 'Pure Bhimseni Camphor', 'Kumkum & Turmeric Packets', 'Incense Sticks (Agarbatti)', 'Betel Leaves & Nuts'],
    true
),
(
    'pooja-set-1',
    'VIP Abhishekam Special Basket',
    './trip-shape-2.jpg',
    450,
    'Special Abhishekam',
    'Premium ritual basket packed for holy Abhishekam including pure cow ghee, wild honey, Panchamritam jar, sandal paste, and rose water.',
    ARRAY['Pure Cow Ghee (200g)', 'Natural Forest Honey', 'Palani Panchamritam Jar', 'Pure Mysore Chandanam (Sandal Paste)', 'Natural Rose Water Bottle', 'Vibhuti & Kumkum Sachet'],
    true
),
(
    'pooja-set-2',
    'Navagraha Shanti & Rahu-Kethu Pooja Box',
    './trip-shape-3.jpg',
    600,
    'Special Abhishekam',
    'Handpicked 9-grain offering box designed for Navagraha dosha shanti and Rahu-Kethu Parihara pooja with nine colored cloths.',
    ARRAY['Navadhanyam (9 Sacred Grains)', '9 Colored Ritual Cloths', 'Sesame Oil Lamp Set', 'Black Sesame Seeds Pack', 'Special Archana Tokens', 'Prasadam Kumkum Box'],
    false
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    price = EXCLUDED.price,
    included_items = EXCLUDED.included_items;
