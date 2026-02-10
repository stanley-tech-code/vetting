
import { supabase } from './supabase';

export interface DailyStats {
  date: string;
  visits: number;
  clicks: number;
}

export async function getStats(): Promise<DailyStats[]> {
  try {
    // Fetch all records from 'analytics' table
    const { data, error } = await supabase
      .from('analytics')
      .select('*')
      .order('date', { ascending: true });

    if (error) {
      console.error("Error fetching stats from Supabase:", error);
      return [];
    }

    return data as DailyStats[];
  } catch (error) {
    console.error("Unexpected error fetching stats:", error);
    return [];
  }
}

export async function trackEvent(type: 'visit' | 'click') {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

  try {
    // 1. Try to get today's row
    const { data: existing, error: fetchError } = await supabase
      .from('analytics')
      .select('*')
      .eq('date', today)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 is "Row not found"
      console.error("Error checking today's stats:", fetchError);
      return;
    }

    if (existing) {
      // 2. Update existing row
      const updateData = type === 'visit'
        ? { visits: existing.visits + 1 }
        : { clicks: existing.clicks + 1 };

      const { error: updateError } = await supabase
        .from('analytics')
        .update(updateData)
        .eq('id', existing.id);

      if (updateError) console.error("Error updating stats:", updateError);

    } else {
      // 3. Insert new row
      const insertData = {
        date: today,
        visits: type === 'visit' ? 1 : 0,
        clicks: type === 'click' ? 1 : 0
      };

      const { error: insertError } = await supabase
        .from('analytics')
        .insert([insertData]);

      if (insertError) console.error("Error inserting new stats:", insertError);
    }

  } catch (error) {
    console.error("Unexpected error tracking event:", error);
  }
}
