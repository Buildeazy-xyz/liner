import { supabaseAdmin } from '@/lib/supabase'
import { apiSuccess, apiError } from '@/lib/auth'

export async function GET() {
  try {
    const { data: jackpots, error } = await supabaseAdmin
      .from('jackpots')
      .select('id, name, current_amount, is_active, last_won_at')
      .eq('is_active', true)
      .order('current_amount', { ascending: false })

    if (error) return apiError('Failed to load jackpots', 500)
    return apiSuccess({ jackpots })
  } catch (err) {
    return apiError('Internal server error', 500)
  }
}
