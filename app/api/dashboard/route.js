import { NextResponse } from 'next/server';
import { extractBearerToken, verifyToken } from 'lib/auth';
import { getDashboardData } from 'lib/data-access';

export async function GET(request) {
  const token = extractBearerToken(request);
  const user = verifyToken(token);

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const dashboard = await getDashboardData(user.tenantId);
  return NextResponse.json(dashboard);
}
