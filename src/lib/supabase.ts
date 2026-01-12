import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
// Support both standard ANON_KEY and the user's provided PUBLISHABLE_DEFAULT_KEY
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
    '';

if (!supabaseUrl || !supabaseKey) {
    console.warn('⚠️ Supabase environment variables are missing. Database features will be unavailable.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
