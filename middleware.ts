import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

// Pages that require login
const PROTECTED_ROUTES = ['/deposit', '/bingo', '/slots', '/casino', '/vip', '/jackpots']

// Pages only for guests (redirect logged in users)
const GUEST_ONLY_ROUTES = ['/login', '/register']

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const token = req.cookies.get('betpro_token')?.value
  const user = token ? verifyToken(token) : null

  // Redirect logged-in users away from login/register
  if (GUEST_ONLY_ROUTES.some(r => pathname.startsWith(r))) {
    if (user) {
      return NextResponse.redirect(new URL('/bingo', req.url))
    }
  }

  // Redirect guests away from protected pages
  if (PROTECTED_ROUTES.some(r => pathname.startsWith(r))) {
    if (!user) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
