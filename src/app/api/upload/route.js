import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const MAX_BYTES = 2.5 * 1024 * 1024; // 2.5 MB

/**
 * Serverless-compatible image upload endpoint (no local disk persistence).
 * Encodes validated images into portable Data URIs (ready to store in PostgreSQL)
 * or forwards to cloud object storage (e.g. Vercel Blob / Cloudinary) when configured.
 */
export async function POST(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'Please select an image file to upload.' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported format. Please upload JPEG, PNG, WebP, or AVIF images.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    if (arrayBuffer.byteLength > MAX_BYTES) {
      return NextResponse.json(
        { error: 'Image exceeds the 2.5 MB size limit. Please optimize before uploading.' },
        { status: 400 }
      );
    }

    // Optional Cloudinary unsigned upload if configured in environment
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_UPLOAD_PRESET) {
      const cloudForm = new FormData();
      cloudForm.append('file', new Blob([arrayBuffer], { type: file.type }), file.name);
      cloudForm.append('upload_preset', process.env.CLOUDINARY_UPLOAD_PRESET);
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: cloudForm }
      );
      if (res.ok) {
        const uploaded = await res.json();
        return NextResponse.json({
          url: uploaded.secure_url,
          provider: 'cloudinary',
          size: arrayBuffer.byteLength,
        });
      }
    }

    // Serverless-safe portable Data URI (stored directly in PostgreSQL / database)
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    const dataUri = `data:${file.type};base64,${base64}`;

    return NextResponse.json({
      url: dataUri,
      provider: 'database-uri',
      size: arrayBuffer.byteLength,
      name: file.name,
    });
  } catch (error) {
    console.error('[API] POST /api/upload error:', error);
    return NextResponse.json({ error: 'Image upload failed.' }, { status: 500 });
  }
}
