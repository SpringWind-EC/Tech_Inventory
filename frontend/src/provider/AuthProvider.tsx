import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext, type User } from './AuthContext'
import * as authApi from '../api/authApi'
import axios from 'axios'
import ErrorMessage from '../components/common/ErrorMessage'
import LoadingSpinner from '../components/common/LoadingSpinner'

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function checkAuth() {
      try {
        const currentUser = await authApi.getCurrentUser()
        setUser(currentUser)
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          setUser(null)
        } else {
          setError(true)
        }
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  async function login(
    username: string,
    password: string,
    rememberMe: boolean,
  ) {
    await authApi.login(username, password, rememberMe)

    const currentUser = await authApi.getCurrentUser()
    setUser(currentUser)
  }

  async function logout() {
    await authApi.logout()
    setUser(null)
  }

  if (isLoading) return <LoadingSpinner message="Checking your session..." />

  if (error) {
    return (
      <ErrorMessage
        message="Unable to check your session."
        onRetry={() => window.location.reload()}
      />
    )
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: user !== null,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
