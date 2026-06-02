import { NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { apiSuccess, apiError } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json()

    if (!token) return apiError('Verification token is required')

    // Find token
    const { data: verifyToken, error } = await supabaseAdmin
      .from('email_verification_tokens')
      .select('id, user_id, expires_at, used')
      .eq('token', token)
      .single()

    if (error || !verifyToken) return apiError('Invalid or expired verification link', 400)
    if (verifyToken.used) return apiError('This verification link has already been used', 400)
    if (new Date(verifyToken.expires_at) < new Date()) return apiError('Verification link has expired. Please request a new one.', 400)

    // Mark user as verified
    await supabaseAdmin
      .from('users')
      .update({ is_verified: true })
      .eq('id', verifyToken.user_id)

    // Mark token as used
    await supabaseAdmin
      .from('email_verification_tokens')
      .update({ used: true })
      .eq('id', verifyToken.id)

    // Give welcome bonus
    await supabaseAdmin.from('transactions').insert({
      user_id: verifyToken.user_id,
      type: 'bonus',
      amount: 5.00,
      status: 'completed',
      notes: 'Welcome bonus — email verified',
    })

    await supabaseAdmin
      .from('users')
      .update({ bonus_balance: 5.00 })
      .eq('id', verifyToken.user_id)

    return apiSuccess({ message: 'Email verified! Your account is now active. Welcome to BetProHQ! 🎉' })

  } catch (err) {
    console.error('Verify email error:', err)
    return apiError('Internal server error', 500)
  }
}
