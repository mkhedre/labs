import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { auth } from '@/lib/firebase-admin';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    
    if (pathname.startsWith('/dashboard')) {
        const sessionCookie = request.cookies.get('session')?.value;
        if (!sessionCookie) {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        try {
            const decodedToken = await auth.verifySessionCookie(sessionCookie, true);
            if (decodedToken.role !== 'doctor') {
                return NextResponse.redirect(new URL('/unauthorized', request.url));
            }
            return NextResponse.next();
        } catch (error) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }
    
     if (pathname.startsWith('/my-results')) {
        const sessionCookie = request.cookies.get('session')?.value;
        if (!sessionCookie) {
            return NextResponse.redirect(new URL('/patient-login', request.url));
        }

        try {
            await auth.verifySessionCookie(sessionCookie, true);
            return NextResponse.next();
        } catch (error) {
            return NextResponse.redirect(new URL('/patient-login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/my-results'],
}
