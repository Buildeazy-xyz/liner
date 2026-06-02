import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import { supabaseAdmin } from '@/lib/supabase'
import { apiSuccess, apiError } from '@/lib/auth'
import { sendVerificationEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, username, password, firstName, lastName, dob, address, city, postcode } = body

    // ── Validate ──
    if (!email || !username || !password) return apiError('Email, username and password are required')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return apiError('Please enter a valid email address')
    if (password.length < 8) return apiError('Password must be at least 8 characters')
    if (username.length < 3) return apiError('Username must be at least 3 characters')
    if (!/^[a-zA-Z0-9_]+$/.test(username)) return apiError('Username can only contain letters, numbers and underscores')

    // ── Check if Supabase is configured ──
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
      return apiError('Database not configured. Please set your Supabase keys in .env.local', 503)
    }

    // ── Check duplicates ──
    const { data: existingEmail } = await supabaseAdmin
      .from('users').select('id').eq('email', email.toLowerCase()).maybeSingle()
    if (existingEmail) return apiError('An account with this email already exists', 409)

    const { data: existingUsername } = await supabaseAdmin
      .from('users').select('id').eq('username', username.toLowerCase()).maybeSingle()
    if (existingUsername) return apiError('This username is already taken', 409)

    // ── Create user ──
    const password_hash = await bcrypt.hash(password, 12)

    const { data: user, error: createError } = await supabaseAdmin
      .from('users')
      .insert({
        email: email.toLowerCase(),
        username: username.toLowerCase(),
        password_hash,
        first_name: firstName || null,
        last_name: lastName || null,
        date_of_birth: dob || null,
        address: address || null,
        city: city || null,
        postcode: postcode || null,
      })
      .select('id, email, username')
      .single()

    if (createError) {
      console.error('Supabase create user error:', createError)
      return apiError(`Database error: ${createError.message}`, 500)
    }

    // ── Verification token ──
    const token = crypto.randomBytes(32).toString('hex')
    await supabaseAdmin.from('email_verification_tokens').insert({
      user_id: user.id,
      token,
    })

    // ── Send email (don't fail if email not configured) ──
    try {
      await sendVerificationEmail(email, username, token)
    } catch (emailErr) {
      console.warn('Email not sent (check EMAIL_* env vars):', emailErr)
    }

    return apiSuccess({
      message: 'Account created! Please check your email to verify your account.',
      userId: user.id,
      email: user.email,
      username: user.username,
    }, 201)

  } catch (err: unknown) {
    console.error('Register route error:', err)
    const message = err instanceof Error ? err.message : 'Unknown error'
    return apiError(`Server error: ${message}`, 500)
  }
}
