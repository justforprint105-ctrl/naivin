import { createClient } from "@supabase/supabase-js"


// convenience export matching older code: an already-created supabase client
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
)
