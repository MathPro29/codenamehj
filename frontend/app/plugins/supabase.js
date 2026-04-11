import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://itlnrzxhmxragabwcmam.supabase.co'
const supabaseKey = 'sb_publishable_kRTeKKRuZV_rc41n0O1V6g_F_qzoKZO'

export const supabase = createClient(supabaseUrl, supabaseKey)

export default defineNuxtPlugin(() => { })