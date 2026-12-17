import { NextResponse } from 'next/server';
import { getSiteContent, updateSiteContent } from '@/lib/database';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json({ content });
}

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const body = await request.json();
    const content = await updateSiteContent(body || {});
    return NextResponse.json({ content });
  } catch (error) {
    console.error('[API] PUT /api/content error:', error);
    return NextResponse.json({ error: 'Failed to save website content.' }, { status: 500 });
  }
}
