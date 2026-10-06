import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_ADMIN_PATHS = ['/admin/login', '/admin/forgot-password']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (!pathname.startsWith('/admin') || PUBLIC_ADMIN_PATHS.includes(pathname))
    return NextResponse.next()

  const userRole = request.cookies.get('userRole_admin')?.value
  const userEmail = request.cookies.get('userEmail_admin')?.value
  const userId = request.cookies.get('userId_admin')?.value

  if (!userRole || !userEmail || !userId || userRole !== 'admin') {
    const loginUrl = new URL('/', request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
