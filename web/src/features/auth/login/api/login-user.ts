import $axios from '@/shared/api/axios';
import { ApiResponse } from '@/shared/api/types/api-response.types';

export async function loginUser(
  username: string,
  password: string,
): Promise<ApiResponse> {
  const response = await $axios.post('/auth/login', { username, password });

  return response.data;
}
