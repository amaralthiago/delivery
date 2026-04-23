import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const token = req.cookies.get('token')?.value

  // 👇 chama o backend de verdade
  await fetch('http://localhost:3000/auth/logout', {
    method: 'POST',
    headers: {
      Cookie: `token=${token}`, // 👈 ESSENCIAL
    },
  })

  const response = NextResponse.json({ ok: true })

  response.cookies.set('token', '', {
    httpOnly: true,
    expires: new Date(0),
    path: '/',
  })

  return response
}