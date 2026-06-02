import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { supabaseAdmin } from '@/lib/supabase'
import { signToken, apiSuccess, apiError } from '@/lib/auth'
import { cookies } from 'next/headers'

export async function POST(req: NextRequest) {
  try {
    const { emailOrUsername, password } = await req.json()

    if (!emailOrUsername || !password) {
      return apiError('Email/username and password are required')
    }

    // Find user by email or username
    const isEmail = emailOrUsername.includes('@')
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('id, email, username, password_hash, is_verified, is_active, balance, bonus_balance, vip_tier, first_name')
      .eq(isEmail ? 'email' : 'username', emailOrUsername.toLowerCase())
      .single()

    if (error || !user) {
      return apiError('Invalid email/username or password', 401)
    }

    if (!user.is_active) {
      return apiError('Your account has been suspended. Please contact support.', 403)
    }

    // Check password
    const validPassword = await bcrypt.compare(password, user.password_hash)
    if (!validPassword) {
      return apiError('Invalid email/username or password', 401)
    }

    if (!user.is_verified) {
      return apiError('Please verify your email address before logging in. Check your inbox.', 403)
    }

    // Sign JWT
    const token = signToken({
      userId: user.id,
      email: user.email,
      username: user.username,
    })

    // Set cookie (httpOnly, secure in production)
    const cookieStore = await cookies()
    cookieStore.set('betpro_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    })

    return apiSuccess({
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.first_name,
        balance: user.balance,
        bonusBalance: user.bonus_balance,
        vipTier: user.vip_tier,
      },
    })

  } catch (err) {
    console.error('Login error:', err)
    return apiError('Internal server error', 500)
  }
}
