import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable must be set in production.');
}

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'chigilar_edu_secret_key_2026_super_secure'
);

const ROLE_ROUTE_GUARDS = [
  { prefix: '/dashboard/chairman', allowed: ['CHAIRMAN'] },
  { prefix: '/dashboard/admin', allowed: ['ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/principal', allowed: ['PRINCIPAL', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/hod', allowed: ['HOD', 'PRINCIPAL', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/teaching', allowed: ['TEACHING_STAFF', 'HOD', 'PRINCIPAL', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/staff', allowed: ['NON_TEACHING_STAFF', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/operations/admission', allowed: ['ADMISSION', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/admission', allowed: ['ADMISSION', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/operations/trust', allowed: ['TRUST', 'CHAIRMAN'] },
  { prefix: '/dashboard/trust', allowed: ['TRUST', 'CHAIRMAN'] },
  { prefix: '/dashboard/operations', allowed: ['ADMISSION', 'TRUST', 'NON_TEACHING_STAFF', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/employees', allowed: ['TEACHING_STAFF', 'NON_TEACHING_STAFF', 'HOD', 'PRINCIPAL', 'ADMIN', 'CHAIRMAN'] },
  { prefix: '/dashboard/student', allowed: ['STUDENT', 'TEACHING_STAFF', 'HOD', 'PRINCIPAL', 'ADMIN', 'CHAIRMAN'] }
];

export async function proxy(request) {
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith('/dashboard')) {
    const tokenCookie = request.cookies.get('token');
    if (!tokenCookie?.value) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      const { payload } = await jwtVerify(tokenCookie.value, SECRET_KEY);
      const userRole = String(payload.role || '').toUpperCase();

      const rule = ROLE_ROUTE_GUARDS.find((r) => pathname.startsWith(r.prefix));
      if (rule && !rule.allowed.includes(userRole)) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
    } catch {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};