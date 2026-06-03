import api from '@/lib/api'
import type { ContactPayload, ApiResponse } from '@/types'

export async function sendContactMessage(payload: ContactPayload): Promise<ApiResponse<null>> {
  const { data } = await api.post<ApiResponse<null>>('/contact', payload)
  return data
}
