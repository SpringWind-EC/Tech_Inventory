import api from './axiosInstance'
import { type User } from '../provider/AuthContext'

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

export async function login(
  username: string,
  password: string,
  rememberMe: boolean,
) {
  const csrf = await getCsrfToken()
  const data = new URLSearchParams()

  data.append('username', username)
  data.append('password', password)
  if (rememberMe) {
    data.append('remember-me', 'true')
  }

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

export async function logout() {
  const csrf = await getCsrfToken()

  await api.post('/auth/logout', null, {
    headers: {
      [csrf.headerName]: csrf.token,
    },
  })
}

export async function getCurrentUser() {
  const response = await api.get<User>('/auth/me')
  return response.data
}
