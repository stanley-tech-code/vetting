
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
  const today = new Date().toISOString().split('T')[0];

  try {
    // Single call to upsert with increment logic via Supabase RPC or fetch current
    // Since Supabase doesn't have a direct "increment on upsert" without RPC,
    // we use a more efficient approach.

    // Actually, to truly optimize without an RPC, we still need to know the current value 
    // BUT we can use the 'onConflict' and 'merge' behavior if we had a single count.
    // However, since we have multiple columns, we can use an 'rpc' call if defined,
    // or just keep it simple but clean.

    // Let's use the 'upsert' with 'onConflict' for the date to at least reduce the logic.
    // But incrementing requires the previous value.

    // Better: Use a single 'select' then conditional 'upsert'
    const { data, error } = await supabase
      .from('analytics')
      .select('id, visits, clicks')
      .eq('date', today)
      .maybeSingle();

    if (error) throw error;

    if (data) {
      const update = type === 'visit'
        ? { visits: data.visits + 1 }
        : { clicks: data.clicks + 1 };

      await supabase
        .from('analytics')
        .update(update)
        .eq('id', data.id);
    } else {
      await supabase
        .from('analytics')
        .insert({
          date: today,
          visits: type === 'visit' ? 1 : 0,
          clicks: type === 'click' ? 1 : 0
        });
    }

  } catch (error) {
    console.error("Tracking error:", error);
  }
}
