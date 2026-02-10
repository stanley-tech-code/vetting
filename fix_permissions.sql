-- Run this in Supabase SQL Editor to fix the 401 Unauthorized error

-- Option 1: Disable RLS (Easiest for this use case)
ALTER TABLE analytics DISABLE ROW LEVEL SECURITY;

-- OR --

-- Option 2: Allow Anon Access (If you want to keep RLS on)
-- CREATE POLICY "Allow public read" ON analytics FOR SELECT USING (true);
-- CREATE POLICY "Allow public insert" ON analytics FOR INSERT WITH CHECK (true);
-- CREATE POLICY "Allow public update" ON analytics FOR UPDATE USING (true);
