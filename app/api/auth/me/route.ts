import { NextRequest } from 'next/server'
import { getUserFromRequest, apiSuccess, apiError } from '@/lib/auth'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  try {
    const jwtUser = getUserFromRequest(req)
    if (!jwtUser) return apiError('Not authenticated', 401)

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('id, email, username, first_name, last_name, balance, bonus_balance, vip_tier, vip_points, is_verified, avatar_url, created_at')
      .eq('id', jwtUser.userId)
      .single()

    if (error || !user) return apiError('User not found', 404)

    return apiSuccess({ user })
  } catch (err) {
    console.error('Get user error:', err)
    return apiError('Internal server error', 500)
  }
}
