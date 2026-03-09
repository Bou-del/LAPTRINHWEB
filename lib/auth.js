import { cookies } from 'next/headers';
import crypto from 'crypto';

const SESSION_COOKIE = 'musicgear_session';
const SECRET = process.env.SESSION_SECRET || 'musicgear-secret-key-2024';

// Simple signed token: base64(userId:role):hmac
export function createSessionToken(userId, role) {
  const payload = `${userId}:${role}`;
  const encoded = Buffer.from(payload).toString('base64');
  const hmac = crypto.createHmac('sha256', SECRET).update(encoded).digest('hex');
  return `${encoded}.${hmac}`;
}

export function verifySessionToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, hmac] = parts;
  const expectedHmac = crypto.createHmac('sha256', SECRET).update(encoded).digest('hex');
  if (hmac !== expectedHmac) return null;
  try {
    const payload = Buffer.from(encoded, 'base64').toString();
    const [userId, role] = payload.split(':');
    return { userId: parseInt(userId), role };
  } catch {
    return null;
  }
}

export async function getSessionFromRequest() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}
