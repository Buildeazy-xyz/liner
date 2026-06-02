import { NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { apiSuccess, apiError } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const ballType = searchParams.get('ball_type')

    let query = supabaseAdmin
      .from('bingo_rooms')
      .select(`
        id, name, ball_type, ticket_price, prize_pool,
        max_players, is_jackpot, starts_at, description, is_active
      `)
      .eq('is_active', true)
      .order('starts_at', { ascending: true })

    if (ballType) query = query.eq('ball_type', parseInt(ballType))

    const { data: rooms, error } = await query

    if (error) return apiError('Failed to load bingo rooms', 500)

    // Add live player count for each room from tickets
    const roomsWithPlayers = await Promise.all(
      (rooms || []).map(async (room) => {
        const { count } = await supabaseAdmin
          .from('bingo_tickets')
          .select('*', { count: 'exact', head: true })
          .eq('room_id', room.id)

        return { ...room, current_players: count || 0 }
      })
    )

    return apiSuccess({ rooms: roomsWithPlayers })
  } catch (err) {
    console.error('Bingo rooms error:', err)
    return apiError('Internal server error', 500)
  }
}
