/**
 * Supabase client singleton.
 *
 * Requires the following environment variables in .env.local:
 *   NEXT_PUBLIC_SUPABASE_URL=
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY=
 *
 * This is a stub — uncomment once env vars are set.
 */
import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey  = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  // During frontend-only development this warning is expected.
  // Add .env.local before connecting to the database.
  console.warn('[QRBite] Supabase env vars not set — DB calls will fail.')
}

export const supabase = createClient(
  supabaseUrl  ?? 'https://placeholder.supabase.co',
  supabaseKey  ?? 'placeholder-anon-key',
)
