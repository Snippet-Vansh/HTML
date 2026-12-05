import { NextResponse } from 'next/server'

export function middleware(request) {
  if (request.nextUrl.pathname.startsWith('/Home')) {
    return NextResponse.json({ message: 'Hello from the home page' })
  }

  if (request.nextUrl.pathname.startsWith('/about')) {
    return NextResponse.json({ message: 'Hello from the about page' })
  }
}

export const config = {
  matcher: ['/Home/:path*', '/about/:path*'],
}