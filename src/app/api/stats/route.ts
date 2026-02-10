
import { NextResponse } from 'next/server';
import { getStats } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export const dynamic = 'force-dynamic'; // Ensure fresh data

export async function GET() {
  const stats = await getStats();
  return NextResponse.json(stats);
}
