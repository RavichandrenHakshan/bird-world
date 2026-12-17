import { NextResponse } from 'next/server';
import { createBird, getBirds } from '@/lib/database';
import { getAdminSession } from '@/lib/auth';
import { validateBirdPayload } from '@/lib/utilities';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const birds = await getBirds({
      q: searchParams.get('q') || '',
      category: searchParams.get('category') || '',
      habitat: searchParams.get('habitat') || '',
      family: searchParams.get('family') || '',
      status: searchParams.get('status') || '',
      country: searchParams.get('country') || '',
      sriLankaOnly: searchParams.get('sriLanka') === 'true',
      endemicOnly: searchParams.get('endemic') === 'true',
      featuredOnly: searchParams.get('featured') === 'true',
    });
    return NextResponse.json({ birds, count: birds.length });
  } catch (error) {
    console.error('[API] GET /api/birds error:', error);
    return NextResponse.json({ error: 'Failed to load birds.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized. Admin sign-in required.' }, { status: 401 });
    }

    const body = await request.json();
    const errors = validateBirdPayload(body);
    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join(' '), errors }, { status: 400 });
    }

    const bird = await createBird(body);
    return NextResponse.json({ bird }, { status: 201 });
  } catch (error) {
    console.error('[API] POST /api/birds error:', error);
    return NextResponse.json({ error: 'Failed to create bird record.' }, { status: 500 });
  }
}
