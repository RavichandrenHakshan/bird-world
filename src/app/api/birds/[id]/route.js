import { NextResponse } from 'next/server';
import { deleteBird, getBirdBySlugOrId, updateBird } from '@/lib/database';
import { getAdminSession } from '@/lib/auth';

export async function GET(_request, context) {
  try {
    const { id } = await context.params;
    const bird = await getBirdBySlugOrId(id);
    if (!bird) {
      return NextResponse.json({ error: 'Bird species not found.' }, { status: 404 });
    }
    return NextResponse.json({ bird });
  } catch (error) {
    console.error('[API] GET /api/birds/[id] error:', error);
    return NextResponse.json({ error: 'Failed to fetch bird.' }, { status: 500 });
  }
}

export async function PUT(request, context) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }
    const { id } = await context.params;
    const body = await request.json();
    const updated = await updateBird(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Bird species not found.' }, { status: 404 });
    }
    return NextResponse.json({ bird: updated });
  } catch (error) {
    console.error('[API] PUT /api/birds/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update bird.' }, { status: 500 });
  }
}

export async function DELETE(_request, context) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }
    const { id } = await context.params;
    const deleted = await deleteBird(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Bird species not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[API] DELETE /api/birds/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete bird.' }, { status: 500 });
  }
}
