import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env' });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function run() {
  // Update Tiruvannamalai
  const { data: d1, error: e1 } = await supabase
    .from('trips')
    .update({ image: './tiruvannamalai-trip.png' })
    .ilike('temple_name', '%Girivalam%')
    .select();
  console.log('Tiruvannamalai Update:', d1?.length ? 'Success' : 'No rows updated', e1 || '');

  // Update Kanchipuram
  const { data: d2, error: e2 } = await supabase
    .from('trips')
    .update({ image: './kanchipuram-trip.jpg' })
    .ilike('temple_name', '%Kanchipuram Kamakshi%')
    .select();
  console.log('Kanchipuram Update:', d2?.length ? 'Success' : 'No rows updated', e2 || '');
}

run();
