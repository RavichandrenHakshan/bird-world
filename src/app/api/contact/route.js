import { NextResponse } from 'next/server';
import { getContactMessages, saveContactMessage } from '@/lib/database';
import { validateContactPayload } from '@/lib/utilities';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  const messages = await getContactMessages();
  return NextResponse.json({ messages });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const errors = validateContactPayload(body);
    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join(' '), errors }, { status: 400 });
    }
    const saved = await saveContactMessage(body);
    return NextResponse.json(
      {
        message: 'Thank you for contacting Bird World. Your message has been received.',
        inquiry: saved,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[API] POST /api/contact error:', error);
    return NextResponse.json(
      { error: 'Unable to submit inquiry at this time.' },
      { status: 500 }
    );
  }
}
