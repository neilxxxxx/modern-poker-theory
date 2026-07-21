export const SESSION_COOKIE = 'mpt_session';

export function parseCookies(header = '') {
  return Object.fromEntries(
    header.split(';')
      .map(part => part.trim())
      .filter(Boolean)
      .flatMap(part => {
        const index = part.indexOf('=');
        if (index === -1) return [];
        try {
          return [[decodeURIComponent(part.slice(0, index)), decodeURIComponent(part.slice(index + 1))]];
        } catch {
          return [];
        }
      }),
  );
}

export function sessionCookie(sessionId, { secure, maxAgeSeconds }) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(sessionId)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie({ secure }) {
  const parts = [`${SESSION_COOKIE}=`, 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0'];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}
