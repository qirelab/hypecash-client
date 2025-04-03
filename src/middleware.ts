import createMiddleware from 'next-intl/middleware';
import { NextResponse, NextRequest } from 'next/server';
import { cookies } from 'next/headers';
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
  const isProtectedRoute = /\/dashboard/.test(currentPath);
  const isUnauthorizedRoute = unauthorizedRoutes.includes(currentPath);
  if (isProtectedRoute || isUnauthorizedRoute) {
    const cookie = (await cookies()).get('session')?.value;
    if (!cookie && isProtectedRoute) {
      return NextResponse.redirect(new URL('/', req.url));
    }
    if (cookie) {
      if (isUnauthorizedRoute)
        return NextResponse.redirect(new URL('/dashboard/earn', req.url));
      if (isProtectedRoute) {
        try {
          const decodedToken: { exp: number } = jwtDecode(cookie);
          const now = Math.floor(Date.now() / 1000);
          if (decodedToken.exp < now) {
            const response = NextResponse.redirect(new URL('/', req.url));
            response.cookies.delete('session');
            return response;
          }
        }
        catch {
          const response = NextResponse.redirect(new URL('/', req.url));
          response.cookies.delete('session');
          return response;
        }
      }
    }
  }

  return null;
};

export default async function middleware(req: NextRequest) {
  const authResponse = await checkAuth(req);
  if (authResponse) return authResponse;

  return createMiddleware(routing)(req);
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|api|images|manifest.webmanifest).*)'],
};
