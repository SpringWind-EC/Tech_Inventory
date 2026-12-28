import type { Register } from 'react-router-dom'
import api from './axiosInstance'

type CsrfToken = {
  token: string
  headerName: string
}

type RegisterRequest = {
  username: string
  password: string
  email: string
  name: string
}

async function getCsrfToken() {
  const response = await api.get<CsrfToken>('/auth/csrf')
  return response.data
}

export async function login(username: string, password: string) {
  const csrf = await getCsrfToken()
  const data = new URLSearchParams()

  data.append('username', username.toString())
  data.append('password', password.toString())

  await api.post('/auth/login', data, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      [csrf.headerName]: csrf.token,
    },
  })
}

export async function register(registerRequest: RegisterRequest) {
  const csrf = await getCsrfToken()

  const response = await api.post('/auth/register', registerRequest, {
    headers: {
      [csrf.headerName]: csrf.token,
    },
  })
  return response.data
}
