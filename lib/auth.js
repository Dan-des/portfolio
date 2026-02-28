import crypto from 'node:crypto';
import { ADMIN_USER, DEMO_PASSWORD, DEMO_USER } from './mock-data';

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';

function createSignature(payload) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
}

export function createToken(user) {
  const payload = Buffer.from(
    JSON.stringify({
      sub: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
      exp: Date.now() + 1000 * 60 * 60 * 24
    })
  ).toString('base64url');

  const sig = createSignature(payload);
  return `${payload}.${sig}`;
}

export function verifyToken(token) {
  if (!token) return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature || createSignature(payload) !== signature) return null;

  const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  if (decoded.exp < Date.now()) return null;
  return decoded;
}

export function authenticate(email, password) {
  if (email === DEMO_USER.email && password === DEMO_PASSWORD) return DEMO_USER;
  if (email === ADMIN_USER.email && password === DEMO_PASSWORD) return ADMIN_USER;
  return null;
}

export function extractBearerToken(request) {
  const authHeader = request.headers.get('authorization') || '';
  return authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
}
