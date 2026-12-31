import { useEffect, useState } from 'react'
import api from '../api/axiosInstance'
import { getErrorMessage } from '../api/getErrorMessage'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

import { Stack, Typography } from '@mui/material'

type currentUser = {
  username: string
  name: string
  role: string
}

function DashboardPage() {
  const [user, setUser] = useState<currentUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  function loadUser() {
    setLoading(true)
    setError(null)

    api
      .get<currentUser>('/auth/me')
      .then((response) => setUser(response.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadUser()
  }, [])

  return (
    <Stack>
      <Typography variant="h4" component="h1">
        Dashboard
      </Typography>
      {loading && <LoadingSpinner message="Loading your dashboard..." />}
      {error && <ErrorMessage message={error} onRetry={loadUser} />}
      {!loading && !error && user && <p>Welcome, {user.name}!</p>}
    </Stack>
  )
}

export default DashboardPage
