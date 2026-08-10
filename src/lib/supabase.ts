import { createClient } from '@supabase/supabase-js';
import { TempleTrip, PoojaSet, Booking, UserProfile } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing Supabase environment variables! Check your .env file.');
}

// Export the initialized Supabase client
export const supabase = createClient(
  supabaseUrl || 'https://placeholder-url.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

// --- SUPABASE PERSISTENCE HELPERS ---

// Map database row to TempleTrip
export function mapRowToTrip(row: any): TempleTrip {
  return {
    id: row.id,
    templeName: row.temple_name || row.templeName || '',
    templesCovered: row.temples_covered || row.templesCovered || [],
    city: row.city || '',
    state: row.state || 'Tamil Nadu',
    category: row.category || 'Popular Day Trip',
    image: row.image || '',
    gallery: row.gallery || [],
    pricePerSeat: Number(row.price_per_seat ?? row.pricePerSeat ?? 0),
    departureTime: row.departure_time || row.departureTime || '',
    returnTime: row.return_time || row.returnTime || '',
    pickupPoints: row.pickup_points || row.pickupPoints || [],
    dropPoints: row.drop_points || row.dropPoints || [],
    vehicleType: row.vehicle_type || row.vehicleType || '',
    capacity: Number(row.capacity || 25),
    availableSeats: Number(row.available_seats ?? row.availableSeats ?? 25),
    crowdLevel: row.crowd_level || row.crowdLevel || 'Low',
    description: row.description || '',
    darshanClosingTime: row.darshan_closing_time || row.darshanClosingTime || '',
    features: row.features || [],
    rating: Number(row.rating || 5.0),
    reviewCount: Number(row.review_count ?? row.reviewCount ?? 0)
  };
}

// Map TempleTrip to database row
export function mapTripToRow(trip: TempleTrip) {
  return {
    id: trip.id,
    temple_name: trip.templeName,
    temples_covered: trip.templesCovered || [],
    city: trip.city,
    state: trip.state,
    category: trip.category,
    image: trip.image,
    gallery: trip.gallery || [],
    price_per_seat: trip.pricePerSeat,
    departure_time: trip.departureTime,
    return_time: trip.returnTime,
    pickup_points: trip.pickupPoints,
    drop_points: trip.dropPoints,
    vehicle_type: trip.vehicleType,
    capacity: 25,
    available_seats: trip.availableSeats,
    crowd_level: trip.crowdLevel,
    description: trip.description,
    darshan_closing_time: trip.darshanClosingTime,
    features: trip.features || [],
    rating: trip.rating,
    review_count: trip.reviewCount
  };
}

// Update Trip Crowd Level in Supabase (Upserts row if it doesn't exist yet)
export async function updateTripCrowdLevelInSupabase(trip: TempleTrip, level: string) {
  try {
    const updatedTrip = { ...trip, crowdLevel: level as any };
    const row = mapTripToRow(updatedTrip);
    const { error } = await supabase.from('trips').upsert(row);
    if (error) console.error('Error updating crowd level in Supabase:', error);
  } catch (err) {
    console.error('Failed to update crowd level:', err);
  }
}

// Upsert Trip in Supabase
export async function upsertTripInSupabase(trip: TempleTrip) {
  try {
    const row = mapTripToRow(trip);
    const { error } = await supabase.from('trips').upsert(row);
    if (error) console.error('Error upserting trip in Supabase:', error);
  } catch (err) {
    console.error('Failed to upsert trip:', err);
  }
}

// Map database row to PoojaSet
export function mapRowToPooja(row: any): PoojaSet {
  return {
    id: row.id,
    title: row.title,
    image: row.image,
    price: Number(row.price || 0),
    category: row.category,
    description: row.description,
    includedItems: row.included_items || row.includedItems || [],
    popular: row.popular || false
  };
}

// Map PoojaSet to database row
export function mapPoojaToRow(pooja: PoojaSet) {
  return {
    id: pooja.id,
    title: pooja.title,
    image: pooja.image,
    price: pooja.price,
    category: pooja.category,
    description: pooja.description,
    included_items: pooja.includedItems,
    popular: pooja.popular
  };
}

// Upsert Pooja Set in Supabase
export async function upsertPoojaInSupabase(pooja: PoojaSet) {
  try {
    const row = mapPoojaToRow(pooja);
    const { error } = await supabase.from('pooja_sets').upsert(row);
    if (error) console.error('Error upserting pooja in Supabase:', error);
  } catch (err) {
    console.error('Failed to upsert pooja set:', err);
  }
}

// Delete Pooja Set in Supabase
export async function deletePoojaInSupabase(id: string) {
  try {
    const { error } = await supabase.from('pooja_sets').delete().eq('id', id);
    if (error) console.error('Error deleting pooja from Supabase:', error);
  } catch (err) {
    console.error('Failed to delete pooja set:', err);
  }
}

// Map database row to UserProfile
export function mapRowToProfile(row: any): UserProfile {
  return {
    id: row.id,
    role: row.role || 'customer',
    name: row.full_name || row.name || '',
    email: row.email || '',
    phone: row.phone || '',
    password: row.password || '',
    savedPassengers: row.saved_passengers || row.savedPassengers || [],
    wishlist: row.wishlist_trip_ids || row.wishlist || []
  };
}

// Upsert UserProfile in Supabase
export async function upsertProfileInSupabase(profile: UserProfile) {
  try {
    const row: any = {
      full_name: profile.name,
      email: profile.email,
      phone: profile.phone,
      password: profile.password || '',
      saved_passengers: profile.savedPassengers || [],
      wishlist_trip_ids: profile.wishlist || [],
      role: profile.role || 'customer'
    };
    if (profile.id) {
      row.id = profile.id;
    }
    const { data, error } = await supabase.from('user_profiles').upsert(row).select('*');
    if (error) {
      console.error('Error upserting profile in Supabase:', error);
      // Fallback if schema has 'name' and 'wishlist' columns instead
      const fallbackRow: any = {
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        password: profile.password || '',
        saved_passengers: profile.savedPassengers || [],
        wishlist: profile.wishlist || [],
        role: profile.role || 'customer'
      };
      if (profile.id) fallbackRow.id = profile.id;
      const { error: err2 } = await supabase.from('user_profiles').upsert(fallbackRow);
      if (err2) console.error('Fallback profile upsert error:', err2);
    }
  } catch (err) {
    console.error('Failed to upsert profile:', err);
  }
}
