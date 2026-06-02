import { cookies } from 'next/headers'
import { apiSuccess } from '@/lib/auth'

export async function POST() {
  const cookieStore = await cookies()
  cookieStore.delete('betpro_token')
  return apiSuccess({ message: 'Logged out successfully' })
}
