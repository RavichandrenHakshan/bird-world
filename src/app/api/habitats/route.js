import { NextResponse } from 'next/server';
import { deleteHabitat, getHabitats, upsertHabitat } from '@/lib/database';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const habitats = await getHabitats();
  return NextResponse.json({ habitats });
}

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const body = await request.json();
    if (!body?.name || !String(body.name).trim()) {
      return NextResponse.json({ error: 'Habitat name is required.' }, { status: 400 });
    }
    const habitat = await upsertHabitat(body);
    return NextResponse.json({ habitat }, { status: 201 });
  } catch (error) {
    console.error('[API] POST /api/habitats error:', error);
    return NextResponse.json({ error: 'Failed to save habitat.' }, { status: 500 });
  }
}

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const body = await request.json();
    if (!body?.id || !body?.name) {
      return NextResponse.json({ error: 'Habitat ID and name are required.' }, { status: 400 });
    }
    const habitat = await upsertHabitat(body);
    return NextResponse.json({ habitat });
  } catch (error) {
    console.error('[API] PUT /api/habitats error:', error);
    return NextResponse.json({ error: 'Failed to update habitat.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Habitat ID is required.' }, { status: 400 });

  await deleteHabitat(id);
  return NextResponse.json({ success: true });
}
