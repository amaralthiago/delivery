import { NextResponse } from 'next/server'

const API_URL = 'http://localhost:3000'

export async function POST(request: Request) {
  const { email, password } = await request.json()
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const data = await res.json()

  if (!res.ok) {
    const message = Array.isArray(data.message) ? data.message[0] : data.message
    return NextResponse.json({ error: message }, { status: res.status })
  }

  const response = NextResponse.json(data)

  response.cookies.set('token', data.access_token, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 86400,
    path: '/',
  })

  return response
}