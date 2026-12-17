import { NextResponse } from 'next/server';
import { getFamilies } from '@/lib/database';

export async function GET() {
  const families = await getFamilies();
  return NextResponse.json({ families });
}
