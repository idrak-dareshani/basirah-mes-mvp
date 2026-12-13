import { createClient } from '@neon/neon-js'
import type { Database } from '../types/database'

// Neon Data API (PostgREST-compatible). The export keeps its old name so the
// rest of the app's `supabase.from(...)` queries work unchanged.
const neonUrl = import.meta.env.VITE_NEON_URL

if (!neonUrl) {
  console.error('❌ Missing VITE_NEON_URL environment variable')
  throw new Error('Missing VITE_NEON_URL environment variable')
}

// allowAnonymous: no sign-in in this demo; the SDK fetches a short-lived
// anonymous token and the database grants that role access.
export const supabase = createClient<Database>(neonUrl, { auth: { allowAnonymous: true } })