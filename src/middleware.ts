import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { defaultLocale } from '@/i18n/config';

const LEGACY_REGIONAL_REDIRECTS: Record<string, string> = {
  '/sa': '/ar-sa',
  '/ae': '/en-ae',
  '/uk': '/en',
  '/us': '/en',
  '/au': '/en',
  '/en/solutions': '/en/find-training',
  '/ar/solutions': '/ar/find-training',
  '/solutions': '/en/find-training',
};

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const isWww = host.startsWith('www.');
  const { pathname, search } = request.nextUrl;

  // 0. Explicit bypass for APIs, Payload admin, media, and uploads
  if (
    pathname === '/payload-admin' ||
    pathname.startsWith('/payload-admin/') ||
    pathname === '/payload-api' ||
    pathname.startsWith('/payload-api/') ||
    pathname.startsWith('/api/') ||
    pathname === '/media' ||
    pathname.startsWith('/media/') ||
    pathname === '/payload-media' ||
    pathname.startsWith('/payload-media/') ||
    pathname === '/uploads' ||
    pathname.startsWith('/uploads/')
  ) {
    return NextResponse.next();
  }

  // 1. Internal redirect for legacy /blog paths to /resources/blog
  if (
    pathname === '/blog' ||
    pathname === '/blog/' ||
    pathname === '/en/blog' ||
    pathname === '/ar/blog' ||
    pathname.startsWith('/en/blog/') ||
    pathname.startsWith('/ar/blog/') ||
    pathname.startsWith('/en-sa/blog') ||
    pathname.startsWith('/ar-sa/blog') ||
    pathname.startsWith('/en-ae/blog') ||
    pathname.startsWith('/ar-ae/blog')
  ) {
    const localeMatch = pathname.match(/^\/(en-sa|ar-sa|en-ae|ar-ae|en|ar)/);
    const targetLang = localeMatch ? localeMatch[1] : defaultLocale;
    const subPath = pathname
      .replace(/^\/(en-sa|ar-sa|en-ae|ar-ae|en|ar)\/blog/, '')
      .replace(/^\/blog/, '');
    const targetUrl = new URL(request.url);
    targetUrl.pathname = `/${targetLang}/resources/blog${subPath}`;
    return NextResponse.redirect(targetUrl, 301);
  }

const ALLOWED_HOSTS = ['pontlook.com', 'localhost', '127.0.0.1'];

function getSafeHost(rawHost: string): { host: string; protocol: string } {
  const cleanHost = rawHost.replace(/^www\./, '').replace(/:[0-9]+$/, '');
  const isAllowed = ALLOWED_HOSTS.includes(cleanHost) || cleanHost.endsWith('.vercel.app');
  const safeHost = isAllowed ? cleanHost : 'pontlook.com';
  const isLocal = safeHost.includes('localhost') || safeHost.includes('127.0.0.1');
  const protocol = isLocal ? 'http' : 'https';
  return { host: safeHost, protocol };
}

  // Determine if URL needs normalization (www removal, trailing slash stripping, or root locale addition)
  let targetHost = host;
  let targetPath = pathname;
  let shouldRedirect = false;

  // 2. Normalize www to non-www
  if (isWww) {
    targetHost = host.replace(/^www\./, '');
    shouldRedirect = true;
  }

  // 3. Normalize root path to default locale
  if (targetPath === '/') {
    targetPath = `/${defaultLocale}`;
    shouldRedirect = true;
  } else if (targetPath.length > 1 && targetPath.endsWith('/')) {
    // 4. Strip trailing slashes (e.g., /en/ -> /en, /ae/ -> /ae)
    targetPath = targetPath.replace(/\/+$/, '');
    shouldRedirect = true;
  }

  if (shouldRedirect) {
    if (isWww) {
      const { host: safeHost, protocol } = getSafeHost(targetHost);
      const destination = `${protocol}://${safeHost}${targetPath}${search}`;
      return NextResponse.redirect(new URL(destination), 301);
    }
    const targetUrl = new URL(request.url);
    targetUrl.pathname = targetPath;
    return NextResponse.redirect(targetUrl, 301);
  }

  // Payload Routes Bypass (Admin & API)
  if (
    targetPath === '/payload-admin' ||
    targetPath.startsWith('/payload-admin/') ||
    targetPath === '/payload-api' ||
    targetPath.startsWith('/payload-api/')
  ) {
    return NextResponse.next();
  }

  // 5. Retire /returns-faq in favour of /faq (301)
  const returnsFaqMatch = targetPath.match(/^\/(en-sa|ar-sa|en-ae|ar-ae|en|ar)\/returns-faq$/);
  if (returnsFaqMatch) {
    const locale = returnsFaqMatch[1];
    const baseLocale = locale.startsWith('ar') ? 'ar' : 'en';
    const redirectUrl = new URL(request.url);
    redirectUrl.pathname = `/${baseLocale}/faq`;
    return NextResponse.redirect(redirectUrl, 301);
  }
  if (targetPath === '/returns-faq') {
    const redirectUrl = new URL(request.url);
    redirectUrl.pathname = `/${defaultLocale}/faq`;
    return NextResponse.redirect(redirectUrl, 301);
  }

  // 6. Legacy Regional & Solutions clean redirects
  for (const [prefix, destination] of Object.entries(LEGACY_REGIONAL_REDIRECTS)) {
    if (targetPath === prefix || targetPath.startsWith(`${prefix}/`)) {
      const redirectUrl = new URL(request.url);
      redirectUrl.pathname = destination;
      return NextResponse.redirect(redirectUrl, 301);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api & payload routes
     * - media, payload-media, uploads routes
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, robots.txt, sitemap.xml, manifest, images and assets with extensions
     */
    '/((?!api|payload-api|payload-admin|media|payload-media|uploads|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|site.webmanifest|.*\\..*).*)',
    '/',
  ],
};