import { NextResponse } from 'next/server';
import { extractBearerToken, verifyToken } from 'lib/auth';
import { getSubscriptionPlan } from 'lib/data-access';

export async function GET(request) {
  const token = extractBearerToken(request);
  const user = verifyToken(token);

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json(await getSubscriptionPlan());
}
