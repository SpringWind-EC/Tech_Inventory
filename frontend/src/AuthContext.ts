import { createContext, useContext } from 'react'

export type User = {
  id: number
  username: string
  email: string
  name: string
  role: string
}

type AuthContextType = {
  user: User | null
  isLoggedIn: boolean
  isLoading: boolean
  login: (
    username: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthContext.Provider')
  }

  return context
}
