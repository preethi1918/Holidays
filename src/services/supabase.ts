import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Retrieve environment variables safely
const rawUrl = (
  ((import.meta as any).env?.VITE_SUPABASE_URL as string) ||
  (typeof process !== 'undefined' ? process.env?.VITE_SUPABASE_URL : '') ||
  ''
).trim();

const rawAnonKey = (
  ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY as string) ||
  (typeof process !== 'undefined' ? process.env?.VITE_SUPABASE_ANON_KEY : '') ||
  ''
).trim();

// Function to strictly validate if a string is a valid HTTP/HTTPS URL
function isValidHttpUrl(stringUrl: string): boolean {
  if (!stringUrl || typeof stringUrl !== 'string') return false;
  try {
    const url = new URL(stringUrl);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

// Check if valid, real credentials are provided (not placeholders or empty)
export const isSupabaseConfigured = Boolean(
  rawUrl &&
  rawAnonKey &&
  isValidHttpUrl(rawUrl) &&
  !rawUrl.includes('your-project.supabase.co') &&
  !rawUrl.includes('placeholder.supabase.co') &&
  !rawAnonKey.includes('your-anon') &&
  !rawAnonKey.includes('placeholder-key')
);

// Fallback dummy client configured with a syntactically valid URL so createClient never throws on startup
const validUrl = isSupabaseConfigured && isValidHttpUrl(rawUrl) ? rawUrl : 'https://example-placeholder-travelwise.supabase.co';
const validKey = isSupabaseConfigured && rawAnonKey ? rawAnonKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.placeholder';

export const supabase: SupabaseClient = createClient(
  validUrl,
  validKey,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    }
  }
);

