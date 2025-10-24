import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Admin Desa routes protection
  if (pathname.startsWith('/admin-desa-dashboard') || 
      pathname.startsWith('/input-data-usulan') || 
      pathname.startsWith('/format-pengisian-data')) {
    
    const token = request.cookies.get('adminDesaToken')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.redirect(new URL('/admin-desa-login', request.url))
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any
      
      if (decoded.userType !== 'admin-desa') {
        return NextResponse.redirect(new URL('/admin-desa-login', request.url))
      }

      // Add user info to headers
      const requestHeaders = new Headers(request.headers)
      requestHeaders.set('x-user-id', decoded.id)
      requestHeaders.set('x-user-type', decoded.userType)
      requestHeaders.set('x-desa-id', decoded.desaId)
      requestHeaders.set('x-kecamatan-id', decoded.kecamatanId)

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      })
    } catch (error) {
      return NextResponse.redirect(new URL('/admin-desa-login', request.url))
    }
  }

  // Admin Daerah routes protection
  if (pathname.startsWith('/usulan-desa') && 
      !pathname.startsWith('/usulan-desa/form/')) {
    
    const token = request.cookies.get('authToken')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.redirect(new URL('/', request.url))
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any
      
      if (decoded.userType !== 'admin-daerah') {
        return NextResponse.redirect(new URL('/', request.url))
      }
    } catch (error) {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin-desa-dashboard/:path*',
    '/input-data-usulan/:path*',
    '/format-pengisian-data/:path*',
    '/usulan-desa/:path*'
  ]
}