import './LoadingSpinner.css'

import { Stack, CircularProgress, Typography } from '@mui/material'

// The "props" this component accepts.
type LoadingSpinnerProps = {
  message?: string
}

function LoadingSpinner({ message = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{ py: 3, alignItems: 'center' }}
      role="status"
    >
      <CircularProgress size={28} aria-hidden="true" />
      <Typography component="span">{message}</Typography>
    </Stack>
  )
}

export default LoadingSpinner
