import jwt from 'jsonwebtoken'
import { NextRequest } from 'next/server'

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-in-production"

export interface JWTPayload {
  userId: string
  email: string
  username: string
}

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch {
    return null
  }
}

// Get the logged-in user from request cookies
export function getUserFromRequest(req: NextRequest): JWTPayload | null {
  const token = req.cookies.get('betpro_token')?.value
  if (!token) return null
  return verifyToken(token)
}

// Standard API response helpers
export function apiSuccess(data: unknown, status = 200) {
  return Response.json({ success: true, data }, { status })
}

export function apiError(message: string, status = 400) {
  return Response.json({ success: false, error: message }, { status })
}
