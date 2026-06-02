import { NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getUserFromRequest, apiSuccess, apiError } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const jwtUser = getUserFromRequest(req)
    if (!jwtUser) return apiError('You must be logged in to buy tickets', 401)

    const { roomId, quantity } = await req.json()
    if (!roomId || !quantity || quantity < 1) return apiError('Invalid room or quantity')

    // Get room details
    const { data: room, error: roomError } = await supabaseAdmin
      .from('bingo_rooms')
      .select('id, name, ticket_price, is_active')
      .eq('id', roomId)
      .single()

    if (roomError || !room) return apiError('Room not found', 404)
    if (!room.is_active) return apiError('This room is no longer active')

    const totalCost = room.ticket_price * quantity

    // Get user balance
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('id, balance, bonus_balance')
      .eq('id', jwtUser.userId)
      .single()

    if (userError || !user) return apiError('User not found', 404)

    const totalBalance = Number(user.balance) + Number(user.bonus_balance)
    if (totalBalance < totalCost) {
      return apiError(`Insufficient balance. You need £${totalCost.toFixed(2)} but have £${totalBalance.toFixed(2)}`)
    }

    // Deduct from balance (use real balance first, then bonus)
    let newBalance = Number(user.balance)
    let newBonus = Number(user.bonus_balance)

    if (newBalance >= totalCost) {
      newBalance -= totalCost
    } else {
      const remaining = totalCost - newBalance
      newBalance = 0
      newBonus -= remaining
    }

    // Update balance
    await supabaseAdmin
      .from('users')
      .update({ balance: newBalance, bonus_balance: Math.max(0, newBonus) })
      .eq('id', jwtUser.userId)

    // Record ticket purchase
    const { data: ticket } = await supabaseAdmin
      .from('bingo_tickets')
      .insert({
        user_id: jwtUser.userId,
        room_id: roomId,
        quantity,
        cost: totalCost,
      })
      .select()
      .single()

    // Record transaction
    await supabaseAdmin.from('transactions').insert({
      user_id: jwtUser.userId,
      type: 'bet',
      amount: totalCost,
      status: 'completed',
      notes: `${quantity} ticket(s) for ${room.name}`,
    })

    return apiSuccess({
      ticket,
      newBalance,
      newBonusBalance: Math.max(0, newBonus),
      message: `Successfully bought ${quantity} ticket(s) for ${room.name}!`,
    })

  } catch (err) {
    console.error('Buy tickets error:', err)
    return apiError('Internal server error', 500)
  }
}
