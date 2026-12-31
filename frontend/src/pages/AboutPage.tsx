import { Stack, Typography } from '@mui/material'

function AboutPage() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h1">
        About Page
      </Typography>
      <Typography variant="body1">
        This is the about page of the Tech Inventory application.
      </Typography>
    </Stack>
  )
}

export default AboutPage
