import { NextResponse } from 'next/server';
import { authenticate, createToken } from 'lib/auth';

export async function POST(request) {
  const body = await request.json();
  const user = authenticate(body.email, body.password);

  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const token = createToken(user);
  return NextResponse.json({ token, user });
}
