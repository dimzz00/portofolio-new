import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message = error.response.data?.message ?? 'An error occurred'
      return Promise.reject(new Error(message))
    }

    if (error.request) {
      return Promise.reject(new Error('Network error. Please check your connection.'))
    }

    return Promise.reject(error)
  },
)

export default api
