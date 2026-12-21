import { z } from 'zod';
import { FREE_EMAIL_DOMAINS } from './pro-email';

// Keep the stricter intake policy separate from newsletter and download rules.
const personalDomains = new Set([
  ...FREE_EMAIL_DOMAINS,
  'googlemail.com', 'ymail.com', 'rocketmail.com', 'me.com', 'mac.com',
  'msn.com', 'windowslive.com', 'pm.me', 'protonmail.ch', 'hotmail.co.uk',
  'outlook.sa', 'outlook.ae', 'yahoo.co.uk', 'yahoo.co.in', 'yahoo.co.jp',
  'zoho.com', 'zohomail.com', 'gmx.com', 'gmx.net', 'gmx.de', 'web.de',
  'fastmail.com', 'inbox.com', 'mail.ru', 'yandex.ru', 'ya.ru', 'qq.com',
  '163.com', '126.com', 'tuta.com', 'tutanota.com', 'hey.com', 'hushmail.com',
  'orange.fr', 'wanadoo.fr', 'laposte.net', 'free.fr', 'rediffmail.com',
  'privaterelay.appleid.com', 'duck.com', 'simplelogin.com', 'mozmail.com',
  'mailinator.com', 'yopmail.com', 'yopmail.fr', 'guerrillamail.com',
  'guerrillamail.net', 'sharklasers.com', '10minutemail.com', 'maildrop.cc',
  'temp-mail.org', 'tempmail.com', 'tempmail.net', 'getnada.com', 'dispostable.com',
  'trashmail.com', 'throwawaymail.com', 'example.com', 'example.org', 'example.net',
]);

function acceptsDomain(email: string) {
  const domain = email.split('@')[1]?.toLowerCase();
  if (!domain || domain.endsWith('.test') || domain.endsWith('.invalid')) return false;
  const parts = domain.split('.');
  while (parts.length > 1) {
    const suffix = parts.join('.');
    if (personalDomains.has(suffix) || /^(gmail|hotmail|outlook|live|yahoo|yandex|gmx)\.(?:co\.|com\.)?[a-z]{2}$/.test(suffix)) return false;
    parts.shift();
  }
  return true;
}

export const workEmailSchema = z.string().trim().max(254).pipe(z.email())
  .refine(email => email.indexOf('@') <= 64 && email.split('@')[1]?.split('.').every(label => label.length <= 63))
  .refine(acceptsDomain, 'Use your organization’s email address.');
