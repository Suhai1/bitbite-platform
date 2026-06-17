// lib/supabase.js
// ─────────────────────────────────────────────────────
// Creates and exports the Supabase client.
// Used for logging analytics (order button clicks).
//
// The URL and key come from environment variables
// stored in .env.local — never hardcode these.
//
// If the env vars are missing (e.g. in development
// without a .env.local file), supabase is set to null
// and analytics logging is silently skipped.
// ─────────────────────────────────────────────────────

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Only create the client if both env vars exist.
// If either is missing, supabase will be null and
// any code that uses it should check for null first.
export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;