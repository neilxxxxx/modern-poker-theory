import { createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);
const INVITE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateId(prefix) {
  return `${prefix}_${randomBytes(16).toString('hex')}`;
}

export function generateSessionId() {
  return randomBytes(32).toString('base64url');
}

export function generateInviteCode() {
  const chars = Array.from(randomBytes(8), byte => INVITE_ALPHABET[byte % INVITE_ALPHABET.length]);
  return `MPT-${chars.slice(0, 4).join('')}-${chars.slice(4, 8).join('')}`;
}

export function hashInviteCode(code, secret) {
  return createHmac('sha256', secret).update(code.trim().toUpperCase()).digest('hex');
}

export function hashSessionId(sessionId, secret) {
  return createHmac('sha256', secret).update(sessionId).digest('hex');
}

export async function hashPassword(password, secret) {
  const salt = randomBytes(16).toString('base64url');
  const derived = await scryptAsync(`${secret}:${password}`, salt, 64);
  return `scrypt$${salt}$${Buffer.from(derived).toString('base64url')}`;
}

export async function verifyPassword(password, stored, secret) {
  const [scheme, salt, expectedValue] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !expectedValue) return false;
  const actual = await scryptAsync(`${secret}:${password}`, salt, 64);
  const expected = Buffer.from(expectedValue, 'base64url');
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
