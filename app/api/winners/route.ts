import { supabaseAdmin } from '@/lib/supabase'
import { apiSuccess, apiError } from '@/lib/auth'

export async function GET() {
  try {
    const { data: winners, error } = await supabaseAdmin
      .from('winners')
      .select('id, username, game_name, game_type, amount, won_at')
      .order('won_at', { ascending: false })
      .limit(20)

    if (error) return apiError('Failed to load winners', 500)
    return apiSuccess({ winners })
  } catch (err) {
    console.error('Winners error:', err)
    return apiError('Internal server error', 500)
  }
}
