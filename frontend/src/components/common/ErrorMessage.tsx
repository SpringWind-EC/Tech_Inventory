import './ErrorMessage.css'

import { Alert, Button } from '@mui/material'

type ErrorMessageProps = {
  message: string
  onRetry?: () => void
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <Alert
      severity="error"
      action={
        onRetry ? <button onClick={onRetry}>Try Again</button> : undefined
      }
    >
      {message}
    </Alert>
  )
}

export default ErrorMessage
