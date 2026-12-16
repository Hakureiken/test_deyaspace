import { createClient } from '@supabase/supabase-js';

const supabaseURL = import.meta.env.VITE_SUPABASE_URL; // endpoint dans supabase
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY; // clé publishable de supabase
console.log("URL Supabase :", import.meta.env.VITE_SUPABASE_URL);
console.log("Clé présente :", !!import.meta.env.VITE_SUPABASE_ANON_KEY);
export const supabase = createClient(supabaseURL, supabaseKey)