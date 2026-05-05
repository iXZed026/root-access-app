import { NextRequest, NextResponse } from "next/server";


export function middleware(req: NextRequest) {

    const { pathname } = req.nextUrl
    const token = req.cookies.get("userId")?.value;

    const privatePaths: string[] = ["/profile", "/cart", "/dashboard"];
    const isPrivatePaths = privatePaths.some(path => pathname.startsWith(path))

    const authPaths: string[] = ['/login', '/register'];
    const isAuthPath = authPaths.some(path => pathname.startsWith(path));

    if (isPrivatePaths && !token) {
        return NextResponse.redirect(new URL('/register', req.url));
    }

    if (isAuthPath && token) {
        return NextResponse.redirect(new URL('/profile', req.url));
    }

    return NextResponse.next();

}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};