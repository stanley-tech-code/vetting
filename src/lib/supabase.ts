import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://jcmdpnmirnrecrmvagqj.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjbWRwbm1pcm5yZWNybXZhZ3FqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwNzkxODUsImV4cCI6MjA4NDY1NTE4NX0.QYg8rxlEzKmnebDwjZpgWLIUPSqEwXQr4rR5A7Ir0KI";

export const supabase = createClient(supabaseUrl, supabaseKey);
