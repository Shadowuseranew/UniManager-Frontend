import axios from 'axios'
import { toast } from 'sonner'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response) {
      const { status, data } = error.response
      const isLoginRequest = error.config?.url?.includes('/users/login/')
      const token = localStorage.getItem('access_token')

      if (status === 401 && !isLoginRequest) {
        if (token && token.startsWith('mock-')) {
          return Promise.reject(error)
        }
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('user')
        window.location.href = '/login'
        return Promise.reject(error)
      }

      if (status >= 500) {
        toast.error('Server xatoligi yuz berdi. Iltimos keyinroq urinib ko\'ring.')
      } else if (status >= 400 && !isLoginRequest) {
        const message =
          data?.detail ||
          data?.message ||
          (typeof data === 'string' ? data : 'So\'rovda xatolik yuz berdi.')
        toast.error(message)
      }
    } else if (error.request) {
      toast.error('Serverga ulanib bo\'lmadi. Internet aloqangizni tekshiring.')
    }

    return Promise.reject(error)
  }
)
