import { Container, Stack, Typography } from '@mui/material'

function NotFoundPage() {
  return (
    <Container component="main" maxWidth="lg" sx={{ py: 2 }}>
      <Stack spacing={2}>
        <Typography variant="h4" component="h1">
          404 - Page Not Found
        </Typography>
        <Typography variant="body1">
          The page you are looking for does not exist.
        </Typography>
      </Stack>
    </Container>
  )
}

export default NotFoundPage
