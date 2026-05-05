import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-jwt-key-for-dev';
const key = new TextEncoder().encode(JWT_SECRET);

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;

  const isAuthRoute = request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/register');
  const isApiRoute = request.nextUrl.pathname.startsWith('/api');
  const isApiAuthRoute = request.nextUrl.pathname.startsWith('/api/auth');

  if (isApiAuthRoute) {
    return NextResponse.next();
  }

  let payload = null;
  if (token) {
    try {
      const verified = await jwtVerify(token, key);
      payload = verified.payload;
    } catch (err) {
      // Invalid token
    }
  }

  // Protect API routes
  if (isApiRoute && !payload) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Protect page routes
  if (!isApiRoute && !isAuthRoute && !payload) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isAuthRoute && payload) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Pass user info to headers for API routes to use easily if needed
  const response = NextResponse.next();
  if (payload) {
    response.headers.set('x-user-id', payload.userId as string);
    response.headers.set('x-user-role', payload.role as string);
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
