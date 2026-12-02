import { NextRequest, NextResponse } from 'next/server'
import { corsHeaders, ALLOWED_ORIGINS } from '@/app/lib/cors'

// Next.js 16: middleware.ts ka naam proxy.ts ho gaya hai (purana naam build mein chalta nahi)
export default function proxy(req: NextRequest) {
  const origin = req.headers.get('origin')

  if (req.method === 'OPTIONS') {
    return new NextResponse(null, { status: 204, headers: corsHeaders(origin) })
  }

  const response = NextResponse.next()
  const headers = corsHeaders(origin)
  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value)
  })

  return response
}

export const config = {
  matcher: '/api/:path*',
}