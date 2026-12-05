import crypto from 'crypto';

const DEFAULT_TTL_SECONDS = 10 * 60;

function getSecret(): string {
  return process.env.GATED_MEDIA_SECRET || process.env.PAYLOAD_SECRET || 'pontlook-gated-media';
}

export function signGatedMediaToken(fileName: string, ttlSeconds = DEFAULT_TTL_SECONDS): string {
  const expiresAt = Math.floor(Date.now() / 1000) + ttlSeconds;
  const signature = crypto
    .createHmac('sha256', getSecret())
    .update(`${fileName}:${expiresAt}`)
    .digest('hex');
  return `${expiresAt}.${signature}`;
}

export function verifyGatedMediaToken(fileName: string, token: string | null): boolean {
  if (!token) return false;
  const [expiresPart, signature] = token.split('.');
  const expiresAt = Number(expiresPart);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) return false;
  const expected = crypto
    .createHmac('sha256', getSecret())
    .update(`${fileName}:${expiresAt}`)
    .digest('hex');
  const a = Buffer.from(signature || '', 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function appendGatedToken(fileUrl: string, fileName: string, ttlSeconds?: number): string {
  if (!fileUrl) return fileUrl;
  const sep = fileUrl.includes('?') ? '&' : '?';
  return `${fileUrl}${sep}gated=${signGatedMediaToken(fileName, ttlSeconds)}`;
}
