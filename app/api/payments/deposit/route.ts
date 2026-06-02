import { NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getUserFromRequest, apiSuccess, apiError } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const jwtUser = getUserFromRequest(req)
    if (!jwtUser) return apiError('You must be logged in to deposit', 401)

    const { amount, paymentMethod } = await req.json()

    if (!amount || isNaN(amount) || amount < 5) {
      return apiError('Minimum deposit is £5')
    }
    if (amount > 10000) {
      return apiError('Maximum single deposit is £10,000')
    }
    if (!paymentMethod) {
      return apiError('Please select a payment method')
    }

    // Get current user balance
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('id, balance, bonus_balance, is_verified')
      .eq('id', jwtUser.userId)
      .single()

    if (userError || !user) return apiError('User not found', 404)
    if (!user.is_verified) return apiError('Please verify your email before depositing')

    // Calculate welcome bonus (first deposit only)
    const { count: prevDeposits } = await supabaseAdmin
      .from('transactions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', jwtUser.userId)
      .eq('type', 'deposit')
      .eq('status', 'completed')

    let bonusAmount = 0
    const isFirstDeposit = (prevDeposits || 0) === 0

    if (isFirstDeposit && amount >= 10) {
      // Welcome bonus: deposit £10 get £30 bonus (up to £40 total play)
      bonusAmount = Math.min(amount * 3, 30)
    }

    const newBalance = Number(user.balance) + Number(amount)
    const newBonus = Number(user.bonus_balance) + bonusAmount

    // Update balance
    await supabaseAdmin
      .from('users')
      .update({ balance: newBalance, bonus_balance: newBonus })
      .eq('id', jwtUser.userId)

    // Record deposit transaction
    await supabaseAdmin.from('transactions').insert({
      user_id: jwtUser.userId,
      type: 'deposit',
      amount: Number(amount),
      status: 'completed',
      payment_method: paymentMethod,
      notes: isFirstDeposit ? 'First deposit — welcome bonus applied' : 'Deposit',
    })

    // Record bonus if applicable
    if (bonusAmount > 0) {
      await supabaseAdmin.from('transactions').insert({
        user_id: jwtUser.userId,
        type: 'bonus',
        amount: bonusAmount,
        status: 'completed',
        notes: `Welcome bonus — 300% match on £${amount} deposit`,
      })
    }

    return apiSuccess({
      newBalance,
      newBonusBalance: newBonus,
      bonusApplied: bonusAmount,
      isFirstDeposit,
      message: isFirstDeposit && bonusAmount > 0
        ? `Deposit successful! £${bonusAmount.toFixed(2)} welcome bonus applied! 🎉`
        : 'Deposit successful!',
    })

  } catch (err) {
    console.error('Deposit error:', err)
    return apiError('Internal server error', 500)
  }
}
