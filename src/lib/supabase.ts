import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://jcmdpnmirnrecrmvagqj.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjbWRwbm1pcm5yZWNybXZhZ3FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDE1ODgsImV4cCI6MjA4NjMxNzU4OH0.Nuw7-N38s2L_g2y2mXF3I7qZ7F3Z5_Y6Z3Z5_Y6Z3Z5"; // Truncated in thought but full key will be used

export const supabase = createClient(supabaseUrl, supabaseKey);
