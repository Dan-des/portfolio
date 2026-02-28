import { NextResponse } from 'next/server';
import { extractBearerToken, verifyToken } from 'lib/auth';
import { getAdminSubscriptions } from 'lib/data-access';

export async function GET(request) {
  const token = extractBearerToken(request);
  const user = verifyToken(token);

  if (!user || user.role !== 'platform_admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json(await getAdminSubscriptions());
}
