import { NextResponse } from 'next/server';
import { deleteCategory, getCategories, upsertCategory } from '@/lib/database';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json({ categories });
}

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const body = await request.json();
    if (!body?.name || !String(body.name).trim()) {
      return NextResponse.json({ error: 'Category name is required.' }, { status: 400 });
    }
    const category = await upsertCategory(body);
    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    console.error('[API] POST /api/categories error:', error);
    return NextResponse.json({ error: 'Failed to save category.' }, { status: 500 });
  }
}

export async function PUT(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const body = await request.json();
    if (!body?.id || !body?.name) {
      return NextResponse.json({ error: 'Category ID and name are required.' }, { status: 400 });
    }
    const category = await upsertCategory(body);
    return NextResponse.json({ category });
  } catch (error) {
    console.error('[API] PUT /api/categories error:', error);
    return NextResponse.json({ error: 'Failed to update category.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Category ID is required.' }, { status: 400 });

  await deleteCategory(id);
  return NextResponse.json({ success: true });
}
