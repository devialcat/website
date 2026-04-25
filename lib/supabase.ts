import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const hasSupabase = Boolean(url && (anonKey || serviceRoleKey));

export const supabaseAdmin = hasSupabase
  ? createClient(url!, serviceRoleKey || anonKey!, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    })
  : null;
