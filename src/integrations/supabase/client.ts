import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://jwjzgxrinndfhtvkaeev.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_3kIv0AJy5CepVJJ9MrjYtQ__mf6V5UX";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);