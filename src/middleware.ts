import createMiddleware from 'next-intl/middleware';
import { NextResponse, NextRequest } from 'next/server';
import Negotiator from 'negotiator';
import { cookies, headers } from 'next/headers';
import { jwtDecode } from 'jwt-decode';
import { routing } from './i18n/routing';

const unauthorizedRoutes = ['/earn', '/', '/cashout', 'airtm', '/paypal',
  '/bitcoin', '/ethereum', '/litecoin', '/dogecoin', '/amazon',
  '/visa', '/google-play', '/apple', '/netflix', '/spotify', '/zalando',
  '/steam', '/playstation', '/xbox', '/nintendo', '/blizzard', '/uber-eats',
  '/doordash', '/just-eat', '/minecraft', '/cs2', '/fortnite', '/roblox',
  '/league-of-legends', '/valorant', '/bank-transfer', '/stake', '/airtm',
];

const extractBasePath = (pathname: string) => {
  const pathParts = pathname.split('/');

  if (pathParts.length >= 2 && /^[a-z]{2}$/.test(pathParts[1])) {
    const newPath = `/${pathParts.slice(2).join('/')}`;
    return newPath.length > 1 ? newPath : '/';
  }

  return pathname;
};

const checkAuth = async (req: NextRequest) => {
  const currentPath = extractBasePath(req.nextUrl.pathname);
  console.log(`currentPath: ${currentPath}`);
  const isProtectedRoute = /\/dashboard/.test(currentPath);
  console.log(`isProtectedRoute: ${isProtectedRoute}`);
  const isUnauthorizedRoute = unauthorizedRoutes.includes(currentPath);
  console.log(`isUnauthorizedRoute: ${isUnauthorizedRoute}`);
  if (isProtectedRoute || isUnauthorizedRoute) {
    const cookie = (await cookies()).get('session')?.value;
    if (!cookie && isProtectedRoute) {
      console.log(`no cookie and isProtectedRoute: redirect to /`);
      return NextResponse.redirect(new URL('/', req.url));
    }
    if (cookie) {
      try {
        if (isUnauthorizedRoute) {
          const decodedToken: { exp: number } = jwtDecode(cookie);
          const now = Math.floor(Date.now() / 1000);
          if (decodedToken.exp < now) {
            console.log(`cookie old and isUnauthorizedRoute: no redirect and delete cookie`);
            const response = NextResponse.next();
            response.cookies.delete('session');
            return response;
          }
          console.log(`with cookie and isUnauthorizedRoute: redirect to dashboard/earn`);
          return NextResponse.redirect(new URL('/dashboard/earn', req.url));
        }
        if (isProtectedRoute) {
          const decodedToken: { exp: number } = jwtDecode(cookie);
          const now = Math.floor(Date.now() / 1000);
          if (decodedToken.exp < now) {
            console.log(`cookie old and isProtectedRoute: redirect to / and delete cookie`);
            const response = NextResponse.redirect(new URL('/', req.url));
            response.cookies.delete('session');
            return response;
          }
        }
      }
      catch (e) {
        console.error(e);
        const response = NextResponse.redirect(new URL('/', req.url));
        response.cookies.delete('session');
        return response;
      }
    }
  }

  return null;
};

const detectLocale = async () => {
  const cookieLocale = (await cookies()).get('NEXT_LOCALE')?.value;

  if (cookieLocale && routing.locales.includes(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = (await headers()).get('accept-language');

  if (acceptLanguage) {
    const languages = new Negotiator({
      headers: { 'accept-language': acceptLanguage },
    }).languages();
    const matched = languages.find(lang => routing.locales.includes(lang.slice(0, 2)));
    if (matched) return matched.slice(0, 2);
  }

  return routing.defaultLocale;
};

export default async function middleware(req: NextRequest) {
  // Redirect only when the edge says the client used HTTP; never infer from nextUrl (behind nginx that's always http).
  const forwardedProto = req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  if (forwardedProto === 'http' && process.env.NODE_ENV === 'production') {
    const base =
      process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/$/, '') ||
      (() => {
        const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
        return host ? `https://${host}` : '';
      })();
    if (base) {
      const path = `${req.nextUrl.pathname}${req.nextUrl.search}`;
      return NextResponse.redirect(new URL(path, `${base}/`).toString(), 301);
    }
  }

  const authResponse = await checkAuth(req);
  if (authResponse) return authResponse;

  const locale = await detectLocale();
  const pathname = req.nextUrl.pathname;
  if (!routing.locales.some(loc => pathname.startsWith(`/${loc}`))) {
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}${pathname}`;
    return NextResponse.redirect(url);
  }

  return createMiddleware(routing)(req);
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|api|images|.well-known|manifest.webmanifest).*)'],
};
