import { supabaseAdmin } from '@/lib/supabase'
import { apiSuccess, apiError } from '@/lib/auth'

export async function GET() {
  try {
    const { data: promotions, error } = await supabaseAdmin
      .from('promotions')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: true })

    if (error) return apiError('Failed to load promotions', 500)
    return apiSuccess({ promotions })
  } catch (err) {
    return apiError('Internal server error', 500)
  }
}
