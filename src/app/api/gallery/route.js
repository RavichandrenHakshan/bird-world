import { NextResponse } from 'next/server';
import {
  addGalleryImage,
  deleteGalleryImage,
  getGalleryImages,
} from '@/lib/database';
import { getAdminSession } from '@/lib/auth';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || '';
  const images = await getGalleryImages(category);
  return NextResponse.json({ images });
}

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  try {
    const body = await request.json();
    if (!body?.title || !body?.image_url) {
      return NextResponse.json(
        { error: 'Title and photograph URL are required.' },
        { status: 400 }
      );
    }
    const image = await addGalleryImage(body);
    return NextResponse.json({ image }, { status: 201 });
  } catch (error) {
    console.error('[API] POST /api/gallery error:', error);
    return NextResponse.json({ error: 'Failed to add gallery photo.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Gallery item ID is required.' }, { status: 400 });

  await deleteGalleryImage(id);
  return NextResponse.json({ success: true });
}
