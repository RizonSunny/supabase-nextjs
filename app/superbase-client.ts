import { createClient } from "@supabase/supabase-js";

const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseURL = process.env.SUPABASE_URL;

if (!supabaseKey || !supabaseURL) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY or SUPABASE_URL env var");
}

export const supabase = createClient(
    supabaseURL,
    supabaseKey    
); /// supabase url, supabase anon key

