import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Button, TextField, Typography } from '@mui/material'
import { Checkbox, FormControlLabel } from '@mui/material'
import ButtonGroup from '@mui/material/ButtonGroup'
import { Alert } from '@mui/material'

import { register } from '../api/authApi'
import { getErrorMessage } from '../api/getErrorMessage'

import { useAuth } from '../provider/AuthContext'

import axios from 'axios'

function LoginPage() {
  const navigate = useNavigate()

  const [name, setName] = useState('')

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [email, setEmail] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [rememberMe, setRememberMe] = useState(false)

  const [isLoginMode, setIsLoginMode] = useState(true)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const hasSpecialChar = /[!@#$%^&*]/.test(password)
  const hasMinLength = password.length >= 6

  const passwordErrors: string[] = []

  const { login } = useAuth()

  if (!hasMinLength) passwordErrors.push('At least 6 characters')
  if (!hasUpperCase) passwordErrors.push('One uppercase letter')
  if (!hasLowerCase) passwordErrors.push('One lowercase letter')
  if (!hasNumber) passwordErrors.push('One number')
  if (!hasSpecialChar) passwordErrors.push('One special character (!@#$%^&*)')

  const showPasswordErrors =
    !isLoginMode && password.length > 0 && passwordErrors.length > 0

  const isValidEmail = email.includes('@') && email.includes('.')

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Handle form submission logic here

    setError('')
    setSuccess('')

    if (!isLoginMode) {
      if (!isValidEmail) {
        setError('Invalid email address')
        return
      }

      if (passwordErrors.length > 0) {
        setError('Please meet all password requirements')
        return
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match')
        return
      }
    }

    setLoading(true)

    try {
      if (isLoginMode) {
        await login(username, password, rememberMe)
        navigate('/')
      } else {
        await register({ username, password, email, name })

        setIsLoginMode(true)
        setPassword('')
        setConfirmPassword('')
        setSuccess('Registration successful! Please log in.')
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError('Invalid username or password')
      } else if (
        axios.isAxiosError(err) &&
        Array.isArray(err.response?.data?.errors)
      ) {
        setError(err.response.data.errors.join(', '))
      } else {
        setError(getErrorMessage(err))
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      component="form"
      sx={{ width: 350, mx: 'auto', mt: 10 }}
      onSubmit={handleSubmit}
    >
      <Typography variant="h4" align="center" sx={{ fontWeight: 'bold' }}>
        {isLoginMode ? 'Login' : 'Sign Up'}
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      {success && <Alert severity="success">{success}</Alert>}

      <ButtonGroup
        fullWidth
        disableElevation
        disabled={loading}
        aria-label="Authentication mode"
        sx={{ mt: 2, mb: 2 }}
      >
        <Button
          type="button"
          variant={isLoginMode ? 'contained' : 'outlined'}
          onClick={() => setIsLoginMode(true)}
          aria-pressed={isLoginMode}
        >
          Login
        </Button>

        <Button
          type="button"
          variant={!isLoginMode ? 'contained' : 'outlined'}
          onClick={() => setIsLoginMode(false)}
          aria-pressed={!isLoginMode}
        >
          Register
        </Button>
      </ButtonGroup>

      {!isLoginMode && (
        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={username.length > 0 && name.length == 0}
          helperText={
            username.length > 0 && name.length == 0 ? 'Please enter a name' : ''
          }
          margin="normal"
          fullWidth
          required
        />
      )}

      <TextField
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        margin="normal"
        fullWidth
        required
      />

      {!isLoginMode && (
        <TextField
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={email.length > 0 && !isValidEmail}
          helperText={
            email.length > 0 && !isValidEmail
              ? 'Please enter a valid email address'
              : ''
          }
          margin="normal"
          fullWidth
          required
        />
      )}

      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={showPasswordErrors}
        helperText={
          showPasswordErrors
            ? passwordErrors.map((error) => (
                <span key={error} style={{ display: 'block' }}>
                  • {error}
                </span>
              ))
            : ''
        }
        margin="normal"
        fullWidth
        required
      />

      {isLoginMode && (
        <FormControlLabel
          control={
            <Checkbox
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
          }
          label="Remember me"
        />
      )}

      {!isLoginMode && (
        <TextField
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={confirmPassword.length > 0 && confirmPassword !== password}
          helperText={
            confirmPassword.length > 0 && confirmPassword !== password
              ? 'Passwords do not match'
              : ''
          }
          margin="normal"
          fullWidth
          required
        />
      )}

      <Button type="submit" variant="contained" disabled={loading} fullWidth>
        {loading ? 'Please wait...' : isLoginMode ? 'Login' : 'Sign Up'}
      </Button>
    </Box>
  )
}

export default LoginPage
