import { NextResponse } from 'next/server';
import { getSessionCookieOptions } from '@/lib/auth';

export async function POST() {
  const response = NextResponse.json({ success: true });
  const opts = getSessionCookieOptions(0);
  response.cookies.set(opts.name, '', opts);
  return response;
}
