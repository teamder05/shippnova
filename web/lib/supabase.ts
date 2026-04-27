import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check your .env.local file.')
}

/**
 * Public Supabase client — used on the customer-facing tracking page.
 * Only has access to rows permitted by RLS policies.
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)
