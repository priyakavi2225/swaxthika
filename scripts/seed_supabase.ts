import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { INITIAL_TEMPLES, INITIAL_TRIPS, INITIAL_POOJA_SETS } from '../src/data/mockData';

// Load env vars
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env file");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log("Starting data seed...");

  // 1. Seed Temples
  const templesToInsert = INITIAL_TEMPLES.map(t => ({
    id: t.id,
    name: t.name,
    city: t.city,
    state: t.state,
    banner_image: t.bannerImage,
    gopuram_height: t.gopuramHeight,
    history: t.history,
    significance: t.significance,
    dress_code: t.dressCode,
    rating: t.rating,
    nearby_attractions: t.nearbyAttractions
  }));

  console.log(`Inserting ${templesToInsert.length} temples...`);
  const { error: tErr } = await supabase.from('temples').upsert(templesToInsert);
  if (tErr) console.error("Temples error:", tErr);
  else console.log("Temples seeded!");

  // 2. Seed Trips
  const tripsToInsert = INITIAL_TRIPS.map(t => ({
    id: t.id,
    temple_id: null, // We won't map this for the mock seed to avoid complexity
    category: t.category,
    image: t.image,
    gallery: t.gallery,
    price_per_seat: t.pricePerSeat,
    departure_time: t.departureTime,
    return_time: t.returnTime,
    pickup_points: t.pickupPoints,
    drop_points: t.dropPoints,
    vehicle_type: t.vehicleType,
    capacity: t.capacity,
    available_seats: t.availableSeats,
    crowd_level: t.crowdLevel,
    description: t.description,
    darshan_closing_time: t.darshanClosingTime,
    features: t.features
  }));

  console.log(`Inserting ${tripsToInsert.length} trips...`);
  const { error: trErr } = await supabase.from('trips').upsert(tripsToInsert);
  if (trErr) console.error("Trips error:", trErr);
  else console.log("Trips seeded!");

  // 3. Seed Pooja Sets
  const poojaToInsert = INITIAL_POOJA_SETS.map(p => ({
    id: p.id,
    title: p.title,
    image: p.image,
    price: p.price,
    category: p.category,
    description: p.description,
    included_items: p.includedItems,
    popular: p.popular
  }));

  console.log(`Inserting ${poojaToInsert.length} poojas...`);
  const { error: pErr } = await supabase.from('pooja_sets').upsert(poojaToInsert);
  if (pErr) console.error("Poojas error:", pErr);
  else console.log("Pooja sets seeded!");

  console.log("Seeding complete!");
}

seed();
