import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'SIZNING_SUPABASE_URL'  // Supabase > Settings > API
const supabaseAnonKey = 'SIZNING_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)